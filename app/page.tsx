import Link from 'next/link'
import { getFeaturedProducts, getAllCategories } from '@/lib/api'
import ProductGrid from '@/components/Product/ProductGrid'
import StructuredData from '@/components/Metadata/StructuredData'
import { generateOrganizationSchema } from '@/lib/schema'

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getAllCategories(),
  ])

  return (
    <>
      <StructuredData schema={generateOrganizationSchema()} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Premium Products,<br />
            <span className="text-orange-400">Delivered Fast</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-xl mx-auto">
            Curated selection of electronics, accessories, lifestyle and fitness gear. Free shipping over ₹999.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/products" className="btn-primary">
              Shop Now
            </Link>
            <Link href="/category/electronics" className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-gray-900">
              Browse Electronics
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group relative aspect-video rounded-xl overflow-hidden bg-gray-100"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10" />
              <div className="absolute bottom-4 left-4 z-20 text-white">
                <p className="font-semibold text-sm">{cat.name}</p>
                <p className="text-xs text-gray-300">{cat.productCount} items</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium text-orange-500 hover:text-orange-600">
            View all →
          </Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      {/* Banner */}
      <section className="bg-orange-50 border-y border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Free Shipping on Orders Over ₹999</h2>
          <p className="text-gray-500 mb-6">Fast delivery across India. 30-day easy returns.</p>
          <Link href="/products" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </section>
    </>
  )
}
