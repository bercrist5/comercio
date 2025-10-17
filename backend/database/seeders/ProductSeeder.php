<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeders.
     */
    public function run(): void
    {
        // Definir arrays de palabras para generar nombres y descripciones realistas
        $adjectives = [
            'Premium', 'Deluxe', 'Pro', 'Ultra', 'Smart', 'Eco', 'Wireless', 'Portable', 'Compact',
            'Advanced', 'Professional', 'Heavy Duty', 'Lightweight', 'High Performance', 'Digital'
        ];

        $nouns = [
            'Laptop', 'Phone', 'Headphones', 'Speaker', 'Camera', 'Watch', 'Tablet', 'Keyboard',
            'Mouse', 'Monitor', 'Printer', 'Router', 'Drone', 'Projector', 'Charger', 'Battery',
            'Adapter', 'Cable', 'Case', 'Stand', 'Holder', 'Dock', 'Hub', 'Controller', 'Microphone'
        ];

        $categories = [
            'Electronics', 'Home & Kitchen', 'Sports', 'Fashion', 'Beauty', 'Toys', 'Automotive',
            'Books', 'Music', 'Movies', 'Garden', 'Pet Supplies', 'Office', 'Health', 'Tools'
        ];

        $descriptions = [
            'High-quality product with excellent performance and durability.',
            'Perfect for everyday use and designed for comfort and efficiency.',
            'Innovative design with cutting-edge technology for the modern user.',
            'Lightweight and portable, ideal for travel and on-the-go use.',
            'Eco-friendly materials and energy-efficient operation.',
            'Sleek and stylish, this product will complement any environment.',
            'Built to last with premium materials and rigorous quality control.',
            'User-friendly interface and intuitive controls for seamless experience.',
            'Compatible with most devices and operating systems.',
            'Comes with a 1-year warranty and 24/7 customer support.'
        ];

        // Generar 500 productos
        for ($i = 1; $i <= 500; $i++) {
            $adjective = $adjectives[array_rand($adjectives)];
            $noun = $nouns[array_rand($nouns)];
            $category = $categories[array_rand($categories)];
            $description = $descriptions[array_rand($descriptions)];

            $name = "$adjective $noun";
            $price = rand(1000, 50000) / 100; // Entre $10.00 y $500.00
            $stock = rand(0, 100);
            $is_active = rand(0, 10) > 1; // 90% de probabilidad de estar activo

            // Generar slug único
            $baseSlug = Str::slug($name);
            $slug = $baseSlug;
            $counter = 1;

            // Asegurar unicidad del slug
            while (Product::where('slug', $slug)->exists()) {
                $slug = $baseSlug . '-' . $counter;
                $counter++;
            }

            Product::create([
                'name' => $name,
                'slug' => $slug,
                'description' => $description . ' Category: ' . $category . '.',
                'price' => $price,
                'stock' => $stock,
                'is_active' => $is_active,
                'created_at' => now()->subDays(rand(0, 365)),
                'updated_at' => now()->subDays(rand(0, 30)),
            ]);
        }

        $this->command->info('✅ 500 productos generados exitosamente.');
    }
}