import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/hooks/useCart'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'ShopName — Premium Products Online',
    template: '%s | ShopName',
  },
  description: 'Discover premium products at ShopName. Free shipping over ₹999. Shop electronics, accessories, lifestyle and more.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  keywords: ['online shopping', 'premium products', 'free shipping', 'India'],
  authors: [{ name: 'ShopName Team' }],
  openGraph: {
    type: 'website',
    siteName: 'ShopName',
    locale: 'en_IN',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: 'ShopName' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@shopname',
    creator: '@shopname',
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
