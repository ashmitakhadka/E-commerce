<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function products(): JsonResponse
    {
        return response()->json(Product::with('category')->get());
    }

    public function storeProducts(Request $request): JsonResponse
    {
        $validated = $this->validateProduct($request);
        $product = Product::create($validated);

        return response()->json($product->load('category'), 201);
    }

    public function getProduct(int $id): JsonResponse
    {
        $product = Product::with('category')->findOrFail($id);

        return response()->json($product);
    }

    public function updateProduct(Request $request, int $id): JsonResponse
    {
        $validated = $this->validateProduct($request);

        $product = Product::findOrFail($id);
        $product->update($validated);

        return response()->json([
            'message' => 'Updated Successfully',
            'product' => $product->load('category'),
        ]);
    }

    public function deleteProduct(int $id): JsonResponse
    {
        $product = Product::findOrFail($id);

        if ($product->orderItems()->exists()) {
            return response()->json([
                'message' => 'Cannot delete product referenced by existing orders.',
            ], 409);
        }

        $product->delete();

        return response()->json([
            'message' => 'Deleted Successfully',
            'product' => $product,
        ]);
    }

    public function getBestSellers(): JsonResponse
    {
        $products = Product::with('category')
            ->withSum('orderItems as total_sold', 'quantity')
            ->orderByDesc('total_sold')
            ->orderBy('id')
            ->take(4)
            ->get();

        return response()->json($products);
    }

    /**
     * Validate product creation and update payloads uniformly.
     *
     * @return array<string, mixed>
     */
    private function validateProduct(Request $request): array
    {
        return $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'stock' => ['required', 'integer', 'min:0'],
            'price' => ['required', 'numeric', 'min:0', 'regex:/^\d+(\.\d{1,2})?$/'],
            'image' => ['nullable', 'string', 'max:2048'],
        ]);
    }
}
