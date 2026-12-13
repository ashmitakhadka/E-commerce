<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CategoryProductTest extends TestCase
{
    use RefreshDatabase;

    public function test_category_crud_includes_image_and_products_relation(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        Sanctum::actingAs($admin);

        $createResponse = $this->postJson('/api/categories', [
            'name' => 'Wearables',
            'description' => 'Smartwatches and fitness bands',
            'image' => 'https://example.com/wearables.jpg',
        ]);

        $createResponse->assertStatus(201)
            ->assertJsonPath('name', 'Wearables')
            ->assertJsonPath('image', 'https://example.com/wearables.jpg');

        $categoryId = $createResponse->json('id');

        $product = Product::create([
            'category_id' => $categoryId,
            'name' => 'Smartwatch Pro',
            'description' => 'Fitness tracking watch',
            'stock' => 10,
            'price' => 199.99,
        ]);

        $this->getJson("/api/categories/{$categoryId}")
            ->assertStatus(200)
            ->assertJsonPath('products.0.id', $product->id);

        $this->patchJson("/api/categories/{$categoryId}", [
            'name' => 'Smart Wearables',
            'description' => 'Updated description',
            'image' => 'https://example.com/smart-wearables.jpg',
        ])
            ->assertStatus(200)
            ->assertJsonPath('name', 'Smart Wearables')
            ->assertJsonPath('image', 'https://example.com/smart-wearables.jpg');

        $this->deleteJson("/api/categories/{$categoryId}")
            ->assertStatus(409);

        $product->delete();

        $this->deleteJson("/api/categories/{$categoryId}")
            ->assertStatus(200);
    }

    public function test_product_show_loads_category_and_protects_ordered_product_deletion(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        $customer = User::factory()->create(['role' => 'user']);
        $category = Category::create(['name' => 'Audio']);

        Sanctum::actingAs($admin);

        $createResponse = $this->postJson('/api/products', [
            'category_id' => $category->id,
            'name' => 'Studio Headphones',
            'description' => 'Wired studio monitor headphones',
            'stock' => 15,
            'price' => 149.50,
            'image' => 'https://example.com/headphones.jpg',
        ]);

        $createResponse->assertStatus(201)
            ->assertJsonPath('category.name', 'Audio');

        $productId = $createResponse->json('id');

        $this->getJson("/api/products/{$productId}")
            ->assertStatus(200)
            ->assertJsonPath('category.name', 'Audio');

        $this->patchJson("/api/products/{$productId}", [
            'category_id' => $category->id,
            'name' => 'Studio Headphones V2',
            'description' => 'Updated monitor headphones',
            'stock' => 20,
            'price' => 159.50,
            'image' => 'https://example.com/headphones-v2.jpg',
        ])
            ->assertStatus(200)
            ->assertJsonPath('product.name', 'Studio Headphones V2');

        $order = Order::create([
            'user_id' => $customer->id,
            'full_name' => 'Customer',
            'phone' => '9800000000',
            'address' => '123 Road',
            'city' => 'Kathmandu',
            'total_amount' => 159.50,
            'status' => 'pending',
        ]);
        $order->items()->create([
            'product_id' => $productId,
            'quantity' => 1,
            'price' => 159.50,
        ]);

        $this->deleteJson("/api/products/{$productId}")
            ->assertStatus(409);
    }

    public function test_best_sellers_ranks_products_by_quantity_sold(): void
    {
        $category = Category::create(['name' => 'Laptops']);
        $customer = User::factory()->create();

        $lowSeller = Product::create([
            'category_id' => $category->id,
            'name' => 'Laptop A',
            'stock' => 10,
            'price' => 500,
        ]);
        $topSeller = Product::create([
            'category_id' => $category->id,
            'name' => 'Laptop B',
            'stock' => 10,
            'price' => 800,
        ]);

        $order = Order::create([
            'user_id' => $customer->id,
            'full_name' => 'Buyer',
            'phone' => '9800000000',
            'address' => '123 Street',
            'city' => 'Kathmandu',
            'total_amount' => 2900,
            'status' => 'pending',
        ]);
        $order->items()->create([
            'product_id' => $lowSeller->id,
            'quantity' => 1,
            'price' => 500,
        ]);
        $order->items()->create([
            'product_id' => $topSeller->id,
            'quantity' => 3,
            'price' => 800,
        ]);

        $this->getJson('/api/best-sellers')
            ->assertStatus(200)
            ->assertJsonPath('0.id', $topSeller->id)
            ->assertJsonPath('1.id', $lowSeller->id);
    }

    public function test_database_seeder_is_idempotent_and_seeds_category_images_and_admin(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('categories', 4);
        $this->assertDatabaseCount('products', 20);
        $this->assertDatabaseHas('users', [
            'email' => 'admin@techmart.com',
            'role' => 'admin',
        ]);

        foreach (Category::all() as $category) {
            $this->assertNotEmpty($category->image);
        }
    }
}
