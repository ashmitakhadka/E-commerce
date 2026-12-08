<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register_and_receive_token(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'role' => 'admin',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'message',
                'user' => ['id', 'name', 'email', 'role'],
                'token',
            ])
            ->assertJsonPath('user.role', 'user');

        $this->assertDatabaseHas('users', [
            'email' => 'jane@example.com',
            'role' => 'user',
        ]);
    }

    public function test_user_can_login_with_valid_credentials(): void
    {
        $user = User::factory()->create([
            'email' => 'john@example.com',
            'password' => 'secret123',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'john@example.com',
            'password' => 'secret123',
        ]);

        $response->assertStatus(200)
            ->assertJsonStructure(['message', 'user', 'token'])
            ->assertJsonPath('user.id', $user->id);
    }

    public function test_login_fails_with_invalid_credentials(): void
    {
        User::factory()->create([
            'email' => 'john@example.com',
            'password' => 'secret123',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'john@example.com',
            'password' => 'wrong-password',
        ]);

        $response->assertStatus(401)
            ->assertJsonPath('message', 'Invalid email or password');
    }

    public function test_authenticated_user_can_fetch_and_update_profile_and_logout(): void
    {
        $user = User::factory()->create([
            'name' => 'Old Name',
            'email' => 'old@example.com',
        ]);

        $token = $user->createToken('test_token')->plainTextToken;

        $this->withToken($token)
            ->getJson('/api/user')
            ->assertStatus(200)
            ->assertJsonPath('user.email', 'old@example.com');

        $this->withToken($token)
            ->patchJson('/api/profile', [
                'name' => 'New Name',
                'email' => 'new@example.com',
            ])
            ->assertStatus(200)
            ->assertJsonPath('user.name', 'New Name')
            ->assertJsonPath('user.email', 'new@example.com');

        $this->withToken($token)
            ->postJson('/api/logout')
            ->assertStatus(200);

        $this->assertDatabaseCount('personal_access_tokens', 0);
    }

    public function test_only_admin_can_create_category(): void
    {
        $regularUser = User::factory()->create(['role' => 'user']);
        $adminUser = User::factory()->create(['role' => 'admin']);

        $this->postJson('/api/categories', ['name' => 'Tablets'])
            ->assertStatus(401);

        Sanctum::actingAs($regularUser);
        $this->postJson('/api/categories', ['name' => 'Tablets'])
            ->assertStatus(403);

        Sanctum::actingAs($adminUser);
        $this->postJson('/api/categories', ['name' => 'Tablets'])
            ->assertStatus(200)
            ->assertJsonPath('name', 'Tablets');

        $this->assertDatabaseHas('categories', ['name' => 'Tablets']);
    }

    public function test_only_admin_can_create_product(): void
    {
        $category = Category::create(['name' => 'Accessories']);
        $regularUser = User::factory()->create(['role' => 'user']);
        $adminUser = User::factory()->create(['role' => 'admin']);

        $payload = [
            'category_id' => $category->id,
            'name' => 'USB-C Hub',
            'description' => '7-in-1 adapter',
            'stock' => 10,
            'price' => 49.99,
        ];

        Sanctum::actingAs($regularUser);
        $this->postJson('/api/products', $payload)->assertStatus(403);

        Sanctum::actingAs($adminUser);
        $this->postJson('/api/products', $payload)
            ->assertStatus(200)
            ->assertJsonPath('name', 'USB-C Hub');
    }
}
