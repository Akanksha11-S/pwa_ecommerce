import type { Metadata } from 'next'
import { getAllProducts } from '@/lib/api'
import ProductGrid from '@/components/Product/ProductGrid'

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse our full collection of premium products. Electronics, accessories, lifestyle and fitness gear. Free shipping over ₹999.',
}

export default async function ProductsPage() {
  const products = await getAllProducts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <p className="text-gray-500 mt-2">{products.length} products</p>
      </div>
      <ProductGrid products={products} />
    </div>
  )
}
