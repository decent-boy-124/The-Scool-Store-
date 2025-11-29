import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'School Bags', slug: 'bags', subcategories: ['Backpacks', 'Trolley Bags', 'Messenger Bags'] },
  { id: '2', name: 'Stationery', slug: 'stationery', subcategories: ['Pens & Pencils', 'Notebooks', 'Art Supplies'] },
  { id: '3', name: 'Lunch Boxes', slug: 'lunch', subcategories: ['Bento Boxes', 'Water Bottles', 'Cutlery Sets'] },
  { id: '4', name: 'Toys & Games', slug: 'toys', subcategories: ['Educational', 'Puzzles', 'Action Figures'] },
  { id: '5', name: 'Kids Clothing', slug: 'clothing', subcategories: ['Uniforms', 'Casual Wear', 'Outerwear'] },
  { id: '6', name: 'Shoes & Socks', slug: 'shoes', subcategories: ['Sneakers', 'School Shoes', 'Sandals'] },
];

const IMAGES = {
  bag: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=800',
  stationery: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&q=80&w=800',
  toy: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800',
  lunch: 'https://images.unsplash.com/photo-1604467794349-0b74285de7e7?auto=format&fit=crop&q=80&w=800',
  clothes: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&q=80&w=800',
  shoes: 'https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?auto=format&fit=crop&q=80&w=800'
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cosmic Explorer Backpack',
    price: 45.99,
    originalPrice: 65.00,
    category: 'School Bags',
    image: IMAGES.bag,
    rating: 5,
    reviews: 128,
    isSale: true,
    isNew: true
  },
  {
    id: '2',
    name: 'Rainbow Gel Pen Set (24pk)',
    price: 12.50,
    category: 'Stationery',
    image: IMAGES.stationery,
    rating: 4.5,
    reviews: 89,
    isNew: true
  },
  {
    id: '3',
    name: 'Dino-Mite Lunch Box',
    price: 18.00,
    category: 'Lunch Boxes',
    image: IMAGES.lunch,
    rating: 4.8,
    reviews: 210
  },
  {
    id: '4',
    name: 'Smart Math Puzzle Cube',
    price: 9.99,
    category: 'Toys & Games',
    image: IMAGES.toy,
    rating: 4.2,
    reviews: 45,
    isSale: true
  },
  {
    id: '5',
    name: 'Sparkle Unicorn Sneakers',
    price: 34.00,
    originalPrice: 45.00,
    category: 'Shoes & Socks',
    image: IMAGES.shoes,
    rating: 4.9,
    reviews: 302,
    isSale: true
  },
  {
    id: '6',
    name: 'Artist Canvas Smock',
    price: 15.00,
    category: 'Kids Clothing',
    image: IMAGES.clothes,
    rating: 4.0,
    reviews: 22
  },
  {
    id: '7',
    name: 'Space Cadet Trolley Bag',
    price: 89.99,
    category: 'School Bags',
    image: IMAGES.bag,
    rating: 5,
    reviews: 15
  },
  {
    id: '8',
    name: 'Kawaii Cat Pencil Case',
    price: 8.50,
    category: 'Stationery',
    image: IMAGES.stationery,
    rating: 4.7,
    reviews: 156,
    isNew: true
  },
   {
    id: '9',
    name: 'Eco Bamboo Water Bottle',
    price: 14.99,
    category: 'Lunch Boxes',
    image: IMAGES.lunch,
    rating: 4.6,
    reviews: 88
  },
  {
    id: '10',
    name: 'Mega Building Blocks',
    price: 29.99,
    originalPrice: 39.99,
    category: 'Toys & Games',
    image: IMAGES.toy,
    rating: 4.8,
    reviews: 410,
    isSale: true
  },
  {
    id: '11',
    name: 'Summer Fun T-Shirt',
    price: 12.00,
    category: 'Kids Clothing',
    image: IMAGES.clothes,
    rating: 4.3,
    reviews: 56
  },
  {
    id: '12',
    name: 'Lightning Bolt Rain Boots',
    price: 25.00,
    category: 'Shoes & Socks',
    image: IMAGES.shoes,
    rating: 4.5,
    reviews: 92
  }
];
