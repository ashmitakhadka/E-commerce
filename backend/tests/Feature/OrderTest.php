<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class OrderTest extends TestCase
{
    use RefreshDatabase;

    private function createProduct(array $overrides = []): Product
    {
        $category = Category::firstOrCreate(
            ['name' => 'Electronics'],
            ['description' => 'Tech devices'],
        );

        return Product::create(array_merge([
            'category_id' => $category->id,
            'name' => 'Wireless Headphones',
            'description' => 'Noise cancelling headphones',
            'stock' => 10,
            'price' => 199.99,
        ], $overrides));
    }

    public function test_guest_cannot_access_orders(): void
    {
        $this->getJson('/api/orders')->assertStatus(401);
        $this->postJson('/api/orders', [])->assertStatus(401);
    }

    public function test_authenticated_user_can_place_order_and_decrement_stock(): void
    {
        $user = User::factory()->create();
        $product = $this->createProduct(['stock' => 5, 'price' => 150.00]);

        Sanctum::actingAs($user);

        $response = $this->postJson('/api/orders', [
            'full_name' => 'Jane Doe',
            'phone' => '9800000000',
            'address' => '123 Main Street',
            'city' => 'Kathmandu',
            'notes' => 'Call on arrival',
            'items' => [
                ['product_id' => $product->id, 'quantity' => 2],
            ],
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('message', 'Order placed successfully')
            ->assertJsonPath('order.total_amount', '300.00')
            ->assertJsonPath('order.status', 'pending')
            ->assertJsonCount(1, 'order.items');

        $this->assertDatabaseHas('products', [
            'id' => $product->id,
            'stock' => 3,
        ]);

        $this->assertDatabaseHas('order_items', [
            'product_id' => $product->id,
            'quantity' => 2,
            'price' => 150.00,
        ]);
    }

    public function test_order_fails_when_requested_quantity_exceeds_stock(): void
    {
        $user = User::factory()->create();
        $product = $this->createProduct(['stock' => 2, 'price' => 100.00]);

        Sanctum::actingAs($user);

        $response = $this->postJson('/api/orders', [
            'full_name' => 'Jane Doe',
            'phone' => '9800000000',
            'address' => '123 Main Street',
            'city' => 'Kathmandu',
            'items' => [
                ['product_id' => $product->id, 'quantity' => 5],
            ],
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['items.0.quantity']);

        $this->assertDatabaseHas('products', [
            'id' => $product->id,
            'stock' => 2,
        ]);
        $this->assertDatabaseCount('orders', 0);
    }

    public function test_user_can_list_and_view_only_their_own_orders(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();
        $product = $this->createProduct();

        $order = Order::create([
            'user_id' => $owner->id,
            'full_name' => 'Owner User',
            'phone' => '9800000001',
            'address' => '456 Oak Ave',
            'city' => 'Pokhara',
            'total_amount' => 199.99,
            'status' => 'pending',
        ]);
        $order->items()->create([
            'product_id' => $product->id,
            'quantity' => 1,
            'price' => 199.99,
        ]);

        Sanctum::actingAs($owner);
        $this->getJson('/api/orders')
            ->assertStatus(200)
            ->assertJsonCount(1, 'orders')
            ->assertJsonPath('orders.0.id', $order->id);

        $this->getJson("/api/orders/{$order->id}")
            ->assertStatus(200)
            ->assertJsonPath('order.id', $order->id);

        Sanctum::actingAs($otherUser);
        $this->getJson('/api/orders')
            ->assertStatus(200)
            ->assertJsonCount(0, 'orders');

        $this->getJson("/api/orders/{$order->id}")
            ->assertStatus(404);
    }

    public function test_only_admin_can_update_order_status(): void
    {
        $user = User::factory()->create(['role' => 'user']);
        $admin = User::factory()->create(['role' => 'admin']);

        $order = Order::create([
            'user_id' => $user->id,
            'full_name' => 'Regular User',
            'phone' => '9800000002',
            'address' => '789 Pine Rd',
            'city' => 'Lalitpur',
            'total_amount' => 99.00,
            'status' => 'pending',
        ]);

        Sanctum::actingAs($user);
        $this->patchJson("/api/orders/{$order->id}/status", ['status' => 'shipped'])
            ->assertStatus(403);

        Sanctum::actingAs($admin);
        $this->patchJson("/api/orders/{$order->id}/status", ['status' => 'shipped'])
            ->assertStatus(200)
            ->assertJsonPath('order.status', 'shipped');
    }
}
