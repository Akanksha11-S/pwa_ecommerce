export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  currency: string
  image: string
  images: string[]
  brand: string
  sku: string
  category: string
  rating: number
  reviewCount: number
  inStock: boolean
  tags: string[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productCount: number
}
