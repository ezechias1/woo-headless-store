export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">About WooStore</h1>

      <div className="prose prose-lg text-gray-600 space-y-6">
        <p>
          WooStore is a modern headless e-commerce storefront that connects to any WooCommerce store
          via the REST API. It demonstrates how WordPress and WooCommerce can power a fast,
          modern shopping experience using Next.js and TypeScript.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10">How It Works</h2>
        <p>
          Traditional WooCommerce stores render pages on the server using PHP. This headless
          approach separates the frontend from the backend — WooCommerce handles products, inventory,
          and orders, while Next.js delivers a lightning-fast user interface.
        </p>

        <div className="bg-gray-100 rounded-xl p-6 mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Architecture</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-indigo-600">WooCommerce</p>
              <p className="text-sm text-gray-500 mt-1">Products, inventory, orders via REST API</p>
            </div>
            <div className="flex items-center justify-center text-gray-400 text-2xl">
              &harr;
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="font-semibold text-indigo-600">Next.js Frontend</p>
              <p className="text-sm text-gray-500 mt-1">Fast, modern UI with TypeScript &amp; Tailwind</p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mt-10">Tech Stack</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Next.js 15</strong> — App Router with server and client components</li>
          <li><strong>TypeScript</strong> — Full type safety across the application</li>
          <li><strong>Tailwind CSS</strong> — Utility-first styling</li>
          <li><strong>Framer Motion</strong> — Smooth animations</li>
          <li><strong>WooCommerce REST API</strong> — Product data and e-commerce backend</li>
        </ul>
      </div>
    </div>
  );
}
