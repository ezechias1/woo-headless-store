import { Product, Category } from "./types";
import { products as mockProducts, categories as mockCategories } from "./mock-data";

/**
 * WooCommerce REST API Client
 *
 * Currently uses mock data. To connect to a real WooCommerce store:
 * 1. Set NEXT_PUBLIC_WOO_URL, WOO_CONSUMER_KEY, WOO_CONSUMER_SECRET in .env.local
 * 2. Uncomment the fetch-based implementations below
 */

const WOO_URL = process.env.NEXT_PUBLIC_WOO_URL;
// const WOO_KEY = process.env.WOO_CONSUMER_KEY;
// const WOO_SECRET = process.env.WOO_CONSUMER_SECRET;

const USE_MOCK = !WOO_URL;

// async function wooFetch<T>(endpoint: string): Promise<T> {
//   const res = await fetch(`${WOO_URL}/wp-json/wc/v3/${endpoint}`, {
//     headers: {
//       Authorization: "Basic " + btoa(`${WOO_KEY}:${WOO_SECRET}`),
//     },
//     next: { revalidate: 60 },
//   });
//   if (!res.ok) throw new Error(`WooCommerce API error: ${res.status}`);
//   return res.json();
// }

export async function getProducts(category?: string): Promise<Product[]> {
  if (USE_MOCK) {
    if (category) {
      return mockProducts.filter((p) =>
        p.categories.some((c) => c.slug === category)
      );
    }
    return mockProducts;
  }
  // return wooFetch<Product[]>(`products?per_page=100${category ? `&category=${category}` : ""}`);
  return mockProducts;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  if (USE_MOCK) {
    return mockProducts.find((p) => p.slug === slug);
  }
  // const products = await wooFetch<Product[]>(`products?slug=${slug}`);
  // return products[0];
  return mockProducts.find((p) => p.slug === slug);
}

export async function getCategories(): Promise<Category[]> {
  if (USE_MOCK) {
    return mockCategories;
  }
  // return wooFetch<Category[]>("products/categories?per_page=100");
  return mockCategories;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  if (USE_MOCK) {
    return mockProducts.filter((_, i) => [0, 4, 8, 12].includes(i));
  }
  // return wooFetch<Product[]>("products?featured=true&per_page=4");
  return mockProducts.slice(0, 4);
}

export async function getRelatedProducts(
  product: Product
): Promise<Product[]> {
  const categorySlug = product.categories[0]?.slug;
  const all = await getProducts(categorySlug);
  return all.filter((p) => p.id !== product.id).slice(0, 4);
}
