'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/hooks/useCart'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Add some products to get started.</p>
        <Link href="/products" className="btn-primary">
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <Link href={`/products/${product.slug}`} className="font-semibold text-gray-900 hover:text-orange-500 line-clamp-1">
                  {product.name}
                </Link>
                <p className="text-sm text-gray-400">{product.brand}</p>
                <p className="font-bold text-gray-900 mt-1">₹{product.price.toLocaleString('en-IN')}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400"
                >
                  −
                </button>
                <span className="w-6 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(product.id)}
                className="text-gray-300 hover:text-red-400 transition-colors"
                aria-label="Remove"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 h-fit">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className={totalPrice >= 999 ? 'text-green-600' : ''}>
                {totalPrice >= 999 ? 'Free' : '₹99'}
              </span>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 mb-6">
            <div className="flex justify-between font-bold text-gray-900 text-lg">
              <span>Total</span>
              <span>₹{(totalPrice >= 999 ? totalPrice : totalPrice + 99).toLocaleString('en-IN')}</span>
            </div>
          </div>
          <button className="w-full btn-primary">
            Proceed to Checkout
          </button>
          <Link href="/products" className="block text-center text-sm text-orange-500 hover:text-orange-600 mt-4">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
