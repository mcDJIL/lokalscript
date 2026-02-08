'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  seller: string;
  rating: number;
  sold: number;
  location: string;
  featured?: boolean;
}

const categories = [
  { id: 'all', name: 'Semua Produk', icon: '🎨' },
  { id: 'batik', name: 'Batik', icon: '👘' },
  { id: 'songket', name: 'Songket', icon: '🧵' },
  { id: 'kerajinan', name: 'Kerajinan', icon: '🏺' },
  { id: 'perak', name: 'Perhiasan', icon: '💍' },
  { id: 'anyaman', name: 'Anyaman', icon: '🧺' },
  { id: 'aksesoris', name: 'Aksesoris Aksara', icon: '📿' }
];

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Batik Tulis Aksara Jawa Premium',
    slug: 'batik-tulis-aksara-jawa',
    price: 750000,
    originalPrice: 1000000,
    image: '/assets/img/product.png',
    category: 'batik',
    seller: 'Batik Nusantara',
    rating: 4.8,
    sold: 156,
    location: 'Yogyakarta',
    featured: true
  },
  {
    id: 2,
    name: 'Kalung Aksara Bali Sterling Silver',
    slug: 'kalung-aksara-bali',
    price: 450000,
    image: '/assets/img/product.png',
    category: 'perak',
    seller: 'Bali Silver Art',
    rating: 4.9,
    sold: 89,
    location: 'Bali'
  },
  {
    id: 3,
    name: 'Tas Anyaman Motif Aksara Batak',
    slug: 'tas-anyaman-batak',
    price: 350000,
    originalPrice: 450000,
    image: '/assets/img/product.png',
    category: 'anyaman',
    seller: 'Craft Batak',
    rating: 4.7,
    sold: 234,
    location: 'Medan',
    featured: true
  },
  {
    id: 4,
    name: 'Songket Palembang Aksara Klasik',
    slug: 'songket-palembang',
    price: 1200000,
    image: '/assets/img/product.png',
    category: 'songket',
    seller: 'Songket Heritage',
    rating: 5.0,
    sold: 45,
    location: 'Palembang'
  },
  {
    id: 5,
    name: 'Gelang Aksara Sunda Handmade',
    slug: 'gelang-aksara-sunda',
    price: 125000,
    image: '/assets/img/product.png',
    category: 'aksesoris',
    seller: 'Sunda Craft',
    rating: 4.6,
    sold: 312,
    location: 'Bandung'
  },
  {
    id: 6,
    name: 'Miniatur Wayang Ukir Aksara',
    slug: 'miniatur-wayang-aksara',
    price: 280000,
    image: '/assets/img/product.png',
    category: 'kerajinan',
    seller: 'Wayang Art',
    rating: 4.8,
    sold: 67,
    location: 'Solo'
  }
];

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'newest'>('popular');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'popular':
        return b.sold - a.sold;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900">Marketplace Produk Budaya</h1>
                <p className="text-gray-600 mt-1">Belanja produk budaya autentik dari seluruh Nusantara</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative sm:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari produk budaya..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-full focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              />
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Kategori</h2>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            >
              <option value="popular">Terpopuler</option>
              <option value="price-low">Harga Terendah</option>
              <option value="price-high">Harga Tertinggi</option>
              <option value="newest">Terbaru</option>
            </select>
          </div>

          <div className="flex overflow-x-auto gap-3 pb-4 scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full whitespace-nowrap font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-xl">{category.icon}</span>
                <span>{category.name}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {sortedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                >
                  <Link href={`/produk-budaya/${product.slug}`} className="block group">
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden h-full">
                      {/* Image */}
                      <div className="relative aspect-square overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        {product.featured && (
                          <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full">
                            ⭐ Featured
                          </div>
                        )}
                        {product.originalPrice && (
                          <div className="absolute top-4 right-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                            SALE!
                          </div>
                        )}
                        <div className="absolute bottom-4 right-4 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-full flex items-center gap-1">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#FFB800"/>
                          </svg>
                          <span className="text-sm font-bold text-gray-900">{product.rating}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-bold text-gray-900 line-clamp-2 flex-1 text-lg group-hover:text-orange-600 transition-colors">
                            {product.name}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded">
                            {categories.find(c => c.id === product.category)?.name}
                          </span>
                          <span className="text-xs text-gray-500">{product.sold} terjual</span>
                        </div>

                        <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                          <span>{product.seller}</span>
                        </div>

                        <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                          <span>{product.location}</span>
                        </div>

                        <div className="border-t pt-4">
                          {product.originalPrice && (
                            <div className="text-sm text-gray-400 line-through mb-1">
                              Rp {product.originalPrice.toLocaleString('id-ID')}
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <div className="text-2xl font-extrabold text-orange-600">
                              Rp {product.price.toLocaleString('id-ID')}
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
                            >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                              </svg>
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {sortedProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Produk Tidak Ditemukan</h3>
              <p className="text-gray-600">Coba kata kunci atau kategori lain</p>
            </motion.div>
          )}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-12 text-white text-center"
        >
          <h2 className="text-3xl font-extrabold mb-4">Punya Produk Budaya?</h2>
          <p className="text-lg mb-8 text-orange-50">Bergabunglah dengan ribuan UMKM budaya di marketplace kami!</p>
          <Link
            href="/bergabung"
            className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-colors shadow-lg"
          >
            Daftar Sebagai Penjual
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
