import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">
              WOO<span className="text-indigo-400">STORE</span>
            </h3>
            <p className="text-sm">
              A headless WooCommerce storefront built with Next.js, TypeScript, and Tailwind CSS.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop?category=clothing" className="hover:text-white transition-colors">Clothing</Link></li>
              <li><Link href="/shop?category=electronics" className="hover:text-white transition-colors">Electronics</Link></li>
              <li><Link href="/shop?category=home-garden" className="hover:text-white transition-colors">Home & Garden</Link></li>
              <li><Link href="/shop?category=accessories" className="hover:text-white transition-colors">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/shop" className="hover:text-white transition-colors">All Products</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          Powered by WooCommerce REST API &middot; Built with Next.js
        </div>
      </div>
    </footer>
  );
}
