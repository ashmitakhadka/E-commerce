<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Laptops',
                'description' => 'Laptops for work, study, and entertainment',
                'image' => 'https://images.unsplash.com/photo-1569770218135-bea267ed7e84?q=80&w=880&auto=format&fit=crop',
            ],
            [
                'name' => 'Smartphones',
                'description' => 'Modern smartphones for everyday use, communication, and entertainment',
                'image' => 'https://images.unsplash.com/photo-1727132527153-683df2c70cd6?q=80&w=1071&auto=format&fit=crop',
            ],
            [
                'name' => 'Audio',
                'description' => 'Headphones, earbuds, and speakers for music and entertainment',
                'image' => 'https://images.unsplash.com/photo-1621208587196-0b2a7d2aeb03?q=80&w=1170&auto=format&fit=crop',
            ],
            [
                'name' => 'Gaming',
                'description' => 'Gaming peripherals and accessories for an immersive gaming experience',
                'image' => 'https://images.unsplash.com/photo-1620332326645-483a1c17550a?q=80&w=1332&auto=format&fit=crop',
            ],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['name' => $category['name']],
                [
                    'description' => $category['description'],
                    'image' => $category['image'],
                ],
            );
        }
    }
}
