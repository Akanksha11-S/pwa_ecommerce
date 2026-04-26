import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategoryBySlug, getProductsByCategory, getAllCategories } from '@/lib/api'
import { generateCategoryMetadata } from '@/lib/metadata'
import { generateBreadcrumbSchema, generateCategorySchema } from '@/lib/schema'
import ProductGrid from '@/components/Product/ProductGrid'
import StructuredData from '@/components/Metadata/StructuredData'

interface Props {
  params: { category: string }
}

export async function generateMetadata({ params }: Props) {
  const category = await getCategoryBySlug(params.category)
  if (!category) return {}
  return generateCategoryMetadata(category)
}

export async function generateStaticParams() {
  const categories = await getAllCategories()
  return categories.map((c) => ({ category: c.slug }))
}

export default async function CategoryPage({ params }: Props) {
  const [category, products] = await Promise.all([
    getCategoryBySlug(params.category),
    getProductsByCategory(params.category),
  ])

  if (!category) notFound()

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: category.name, url: `/category/${category.slug}` },
  ])

  return (
    <>
      <StructuredData schema={breadcrumbSchema} />
      <StructuredData schema={generateCategorySchema(category)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-gray-600">Home</Link>
          <span>/</span>
          <span className="text-gray-700">{category.name}</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{category.name}</h1>
          <p className="text-gray-500 mt-2">{category.description} — {products.length} products</p>
        </div>

        <ProductGrid products={products} />
      </div>
    </>
  )
}
