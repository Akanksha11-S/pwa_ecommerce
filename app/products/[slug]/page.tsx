import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProductBySlug, getAllProducts } from '@/lib/api'
import { generateProductMetadata } from '@/lib/metadata'
import { generateProductSchema, generateBreadcrumbSchema } from '@/lib/schema'
import StructuredData from '@/components/Metadata/StructuredData'
import AddToCartButton from './AddToCartButton'

interface Props {
  params: { slug: string }
}

// Dynamic metadata per product
export async function generateMetadata({ params }: Props) {
  const product = await getProductBySlug(params.slug)
  if (!product) return {}
  return generateProductMetadata(product)
}

// Pre-generate routes at build time
export async function generateStaticParams() {
  const products = await getAllProducts()
  return products.map((p) => ({ slug: p.slug }))
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug(params.slug)
  if (!product) notFound()

  const productSchema = generateProductSchema(product)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: product.name, url: `/products/${product.slug}` },
  ])

  return (
    <>
      <StructuredData schema={productSchema} />
      <StructuredData schema={breadcrumbSchema} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-gray-600">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-gray-600">Products</Link>
          <span>/</span>
          <span className="text-gray-700">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Details */}
          <div>
            <p className="text-sm font-medium text-orange-500 uppercase tracking-wide mb-2">
              {product.brand}
            </p>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-400">{'★'.repeat(Math.round(product.rating))}</span>
              <span className="text-sm text-gray-500">
                {product.rating} ({product.reviewCount.toLocaleString()} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="text-4xl font-bold text-gray-900 mb-6">
              ₹{product.price.toLocaleString('en-IN')}
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {product.tags.map((tag) => (
                <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full capitalize">
                  {tag}
                </span>
              ))}
            </div>

            {/* Stock */}
            <p className={`text-sm font-medium mb-6 ${product.inStock ? 'text-green-600' : 'text-red-500'}`}>
              {product.inStock ? '✓ In Stock — Ready to ship' : '✗ Out of Stock'}
            </p>

            {/* Add to Cart */}
            <AddToCartButton product={product} />

            {/* SKU */}
            <p className="text-xs text-gray-400 mt-6">SKU: {product.sku}</p>
          </div>
        </div>
      </div>
    </>
  )
}
