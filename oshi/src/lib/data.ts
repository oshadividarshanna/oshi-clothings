import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';
import product5 from '@/assets/product-5.jpg';
import product6 from '@/assets/product-6.jpg';
import collectionDresses from '@/assets/collection-dresses.jpg';
import collectionTops from '@/assets/collection-tops.jpg';
import collectionAccessories from '@/assets/collection-accessories.jpg';

import { Product, Category } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Silk Blush Blouse',
    price: 89,
    originalPrice: 120,
    image: product1,
    images: [product1],
    category: 'tops',
    colors: ['Pink', 'White', 'Black'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Elegant silk blouse in a soft blush pink. Perfect for both office and evening wear.',
    rating: 4.8,
    reviews: 124,
    isNew: true,
    stock: 15,
  },
  {
    id: '2',
    name: 'Summer Breeze Dress',
    price: 145,
    image: product2,
    images: [product2],
    category: 'dresses',
    colors: ['White', 'Cream', 'Light Blue'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Flowing summer dress with delicate ruffles. Light and airy for warm days.',
    rating: 4.9,
    reviews: 89,
    isBestSeller: true,
    stock: 8,
  },
  {
    id: '3',
    name: 'Classic Noir Blazer',
    price: 195,
    originalPrice: 250,
    image: product3,
    images: [product3],
    category: 'outerwear',
    colors: ['Black', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Timeless black blazer with modern tailoring. A wardrobe essential.',
    rating: 4.7,
    reviews: 156,
    isBestSeller: true,
    stock: 12,
  },
  {
    id: '4',
    name: 'Parisian Trench Coat',
    price: 285,
    image: product4,
    images: [product4],
    category: 'outerwear',
    colors: ['Beige', 'Black', 'Camel'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Elegant trench coat inspired by Parisian style. Double-breasted with belt.',
    rating: 4.9,
    reviews: 203,
    isNew: true,
    stock: 6,
  },
  {
    id: '5',
    name: 'Floral Garden Skirt',
    price: 78,
    originalPrice: 95,
    image: product5,
    images: [product5],
    category: 'bottoms',
    colors: ['Floral Print'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Beautiful floral midi skirt with flowing silhouette. Perfect for spring.',
    rating: 4.6,
    reviews: 67,
    stock: 20,
  },
  {
    id: '6',
    name: 'Cashmere Rose Sweater',
    price: 165,
    image: product6,
    images: [product6],
    category: 'tops',
    colors: ['Dusty Rose', 'Cream', 'Gray'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Luxuriously soft cashmere sweater in a beautiful dusty rose shade.',
    rating: 4.8,
    reviews: 98,
    isBestSeller: true,
    stock: 10,
  },
];

export const categories: Category[] = [
  {
    id: 'dresses',
    name: 'Dresses',
    image: collectionDresses,
    productCount: 42,
  },
  {
    id: 'tops',
    name: 'Tops & Blouses',
    image: collectionTops,
    productCount: 68,
  },
  {
    id: 'accessories',
    name: 'Accessories',
    image: collectionAccessories,
    productCount: 35,
  },
];
