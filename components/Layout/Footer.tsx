import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Shop<span className="text-orange-500">Name</span>
            </h3>
            <p className="text-sm text-gray-500">Premium products delivered to your door. Free shipping on orders over ₹999.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/products" className="hover:text-gray-900">All Products</Link></li>
              <li><Link href="/category/electronics" className="hover:text-gray-900">Electronics</Link></li>
              <li><Link href="/category/lifestyle" className="hover:text-gray-900">Lifestyle</Link></li>
              <li><Link href="/category/fitness" className="hover:text-gray-900">Fitness</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Info</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-gray-900">About Us</Link></li>
              <li><Link href="#" className="hover:text-gray-900">Contact</Link></li>
              <li><Link href="#" className="hover:text-gray-900">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-gray-900">Returns</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} ShopName. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
