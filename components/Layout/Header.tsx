'use client'

import Link from 'next/link'
import { useCart } from '@/hooks/useCart'

export default function Header() {
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-gray-900 tracking-tight">
            Shop<span className="text-orange-500">Name</span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              All Products
            </Link>
            <Link href="/category/electronics" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Electronics
            </Link>
            <Link href="/category/lifestyle" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Lifestyle
            </Link>
            <Link href="/category/fitness" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Fitness
            </Link>
          </nav>

          {/* Cart */}
          <Link href="/cart" className="relative flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
            Cart
          </Link>
        </div>
      </div>
    </header>
  )
}
