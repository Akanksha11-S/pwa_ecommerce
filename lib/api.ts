import { Product, Category } from '@/types/product'

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Cancelling Headphones',
    slug: 'wireless-noise-cancelling-headphones',
    description:
      'Premium wireless headphones with active noise cancellation, 30-hour battery life, and studio-quality sound. Perfect for work from home, travel, and music lovers.',
    price: 2999,
    currency: 'INR',
    image: 'https://picsum.photos/seed/headphones/800/800',
    images: [
      'https://picsum.photos/seed/headphones/800/800',
      'https://picsum.photos/seed/headphones2/800/800',
    ],
    brand: 'SoundCore',
    sku: 'SC-WH-001',
    category: 'electronics',
    rating: 4.7,
    reviewCount: 1284,
    inStock: true,
    tags: ['audio', 'wireless', 'headphones'],
  },
  {
    id: '2',
    name: 'Minimalist Leather Wallet',
    slug: 'minimalist-leather-wallet',
    description:
      'Slim genuine leather wallet with RFID blocking, 6 card slots, and a cash pocket. Handcrafted with premium full-grain leather.',
    price: 999,
    currency: 'INR',
    image: 'https://picsum.photos/seed/wallet/800/800',
    images: ['https://picsum.photos/seed/wallet/800/800'],
    brand: 'CraftHaus',
    sku: 'CH-WL-002',
    category: 'accessories',
    rating: 4.5,
    reviewCount: 832,
    inStock: true,
    tags: ['leather', 'wallet', 'accessories'],
  },
  {
    id: '3',
    name: 'Stainless Steel Water Bottle',
    slug: 'stainless-steel-water-bottle',
    description:
      'Double-wall insulated 750ml bottle. Keeps drinks cold for 24 hours and hot for 12 hours. BPA-free and leak-proof.',
    price: 699,
    currency: 'INR',
    image: 'https://picsum.photos/seed/bottle/800/800',
    images: ['https://picsum.photos/seed/bottle/800/800'],
    brand: 'HydroLife',
    sku: 'HL-BTL-003',
    category: 'lifestyle',
    rating: 4.8,
    reviewCount: 2150,
    inStock: true,
    tags: ['bottle', 'hydration', 'eco'],
  },
  {
    id: '4',
    name: 'Mechanical Keyboard TKL',
    slug: 'mechanical-keyboard-tkl',
    description:
      'Tenkeyless mechanical keyboard with Cherry MX Brown switches, RGB backlighting, and aluminium frame. Built for programmers and gamers.',
    price: 4499,
    currency: 'INR',
    image: 'https://picsum.photos/seed/keyboard/800/800',
    images: ['https://picsum.photos/seed/keyboard/800/800'],
    brand: 'KeyForge',
    sku: 'KF-KB-004',
    category: 'electronics',
    rating: 4.6,
    reviewCount: 567,
    inStock: true,
    tags: ['keyboard', 'mechanical', 'gaming'],
  },
  {
    id: '5',
    name: 'Yoga Mat Premium',
    slug: 'yoga-mat-premium',
    description:
      '6mm thick non-slip yoga mat made from eco-friendly TPE material. Includes carrying strap. Suitable for all types of yoga and exercise.',
    price: 1299,
    currency: 'INR',
    image: 'https://picsum.photos/seed/yogamat/800/800',
    images: ['https://picsum.photos/seed/yogamat/800/800'],
    brand: 'FlexFit',
    sku: 'FF-YM-005',
    category: 'fitness',
    rating: 4.4,
    reviewCount: 943,
    inStock: false,
    tags: ['yoga', 'fitness', 'mat'],
  },
  {
    id: '6',
    name: 'Ceramic Pour-Over Coffee Set',
    slug: 'ceramic-pour-over-coffee-set',
    description:
      'Handcrafted ceramic pour-over dripper with matching server. Makes 2 cups of perfectly extracted coffee. Dishwasher safe.',
    price: 1799,
    currency: 'INR',
    image: 'https://picsum.photos/seed/coffee/800/800',
    images: ['https://picsum.photos/seed/coffee/800/800'],
    brand: 'BrewCraft',
    sku: 'BC-CF-006',
    category: 'lifestyle',
    rating: 4.9,
    reviewCount: 421,
    inStock: true,
    tags: ['coffee', 'ceramic', 'kitchen'],
  },
]

export const MOCK_CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics', slug: 'electronics', description: 'Gadgets and tech gear', image: 'https://picsum.photos/seed/electronics/400/300', productCount: 2 },
  { id: '2', name: 'Accessories', slug: 'accessories', description: 'Everyday carry essentials', image: 'https://picsum.photos/seed/accessories/400/300', productCount: 1 },
  { id: '3', name: 'Lifestyle', slug: 'lifestyle', description: 'Home and living', image: 'https://picsum.photos/seed/lifestyle/400/300', productCount: 2 },
  { id: '4', name: 'Fitness', slug: 'fitness', description: 'Health and wellness', image: 'https://picsum.photos/seed/fitness/400/300', productCount: 1 },
]

// Simulated async API calls
export async function getAllProducts(): Promise<Product[]> {
  return MOCK_PRODUCTS
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return MOCK_PRODUCTS.find((p) => p.slug === slug)
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  return MOCK_PRODUCTS.filter((p) => p.category === category)
}

export async function getAllCategories(): Promise<Category[]> {
  return MOCK_CATEGORIES
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  return MOCK_CATEGORIES.find((c) => c.slug === slug)
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return MOCK_PRODUCTS.filter((p) => p.inStock).slice(0, 4)
}
