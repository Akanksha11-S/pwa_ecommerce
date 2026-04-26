import type { Metadata } from 'next'
import { Product, Category } from '@/types/product'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'ShopName'

export function generateProductMetadata(product: Product): Metadata {
  const title = `${product.name} — Buy Online`
  const description = product.description.slice(0, 155) + '…'
  const url = `${SITE_URL}/products/${product.slug}`

  return {
    title,
    description,
    keywords: [product.brand, product.category, ...product.tags],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: SITE_NAME,
      images: [{ url: product.image, width: 800, height: 800, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [product.image],
    },
    robots: product.inStock
      ? { index: true, follow: true }
      : { index: false, follow: false },
  }
}

export function generateCategoryMetadata(category: Category): Metadata {
  const title = `${category.name} — Shop Online`
  const description = `Browse our ${category.name.toLowerCase()} collection. ${category.description}. Free shipping available.`
  const url = `${SITE_URL}/category/${category.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: SITE_NAME,
      images: [{ url: category.image, width: 400, height: 300, alt: category.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [category.image],
    },
  }
}
