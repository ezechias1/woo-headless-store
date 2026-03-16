import Link from "next/link";
import { getFeaturedProducts, getCategories } from "@/lib/woo-client";
import ProductGrid from "@/components/products/ProductGrid";

export default async function Home() {
  const [featured, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  return (
    <>
      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Shop the <span className="text-indigo-400">WooCommerce</span> way
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl">
            A modern headless storefront powered by the WooCommerce REST API. Browse products, add to cart, and enjoy a seamless shopping experience.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/shop"
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              Browse Products
            </Link>
            <Link
              href="/about"
              className="border border-gray-600 text-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Shop by Category</h2>
        <p className="text-gray-500 mb-8">Find exactly what you&apos;re looking for</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow group"
            >
              <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{cat.count} products</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
            <p className="text-gray-500 mt-1">Hand-picked for you</p>
          </div>
          <Link
            href="/shop"
            className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors"
          >
            View All &rarr;
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>
    </>
  );
}
