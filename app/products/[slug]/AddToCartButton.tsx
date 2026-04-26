'use client'

import { useState } from 'react'
import { Product } from '@/types/product'
import { useCart } from '@/hooks/useCart'

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  if (!product.inStock) {
    return (
      <button disabled className="w-full btn-secondary opacity-50 cursor-not-allowed">
        Out of Stock
      </button>
    )
  }

  return (
    <button onClick={handleAdd} className="w-full btn-primary text-lg">
      {added ? '✓ Added to Cart!' : 'Add to Cart'}
    </button>
  )
}
