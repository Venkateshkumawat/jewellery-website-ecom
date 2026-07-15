/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'aur-rng-001',
    name: 'Celestial Diamond Halo Ring',
    category: 'Rings',
    price: 48999,
    originalPrice: 54999,
    discount: 11,
    rating: 4.8,
    reviewsCount: 126,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1543294001-f7cbfe92237e?w=800&auto=format&fit=crop&q=80'
    ],
    isNew: true,
    isFeatured: true,
    description: 'An ethereal halo of hand-set, brilliant-cut diamonds encircles a stunning celestial center stone, meticulously crafted to catch the light from every angle. Perfect for modern engagements and everlasting promises.',
    specifications: {
      metal: '18K Gold',
      goldWeight: '4.8 grams',
      diamondWeight: '0.42 carat',
      diamondColor: 'EF',
      diamondClarity: 'VS',
      productCode: 'AUR-RNG-1048',
      certification: 'BIS Hallmarked and IGI Certified'
    },
    options: {
      goldPurity: ['14K', '18K', '22K'],
      goldColor: ['Yellow Gold', 'Rose Gold', 'White Gold'],
      ringSize: ['6', '7', '8', '9', '10', '11', '12']
    },
    material: 'Diamond',
    gemstone: 'Diamond',
    occasion: 'Engagement',
    gender: 'Women',
    availability: 'In Stock'
  },
  {
    id: 'aur-nec-002',
    name: 'Maharani Heritage Necklace',
    category: 'Necklaces',
    price: 189999,
    originalPrice: 210000,
    discount: 9,
    rating: 4.9,
    reviewsCount: 84,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&auto=format&fit=crop&q=80'
    ],
    isFeatured: true,
    isBestSeller: true,
    description: 'Inspired by the royal courts of ancient India, this heritage masterpiece showcases intricate gold filigree, drop pearls, and stunning emerald accents, celebrating timeless Indian craftsmanship.',
    specifications: {
      metal: '22K Gold',
      goldWeight: '28.5 grams',
      diamondWeight: 'N/A',
      productCode: 'AUR-NEC-2099',
      certification: 'BIS Hallmarked'
    },
    options: {
      goldPurity: ['22K'],
      goldColor: ['Yellow Gold']
    },
    material: 'Gold',
    gemstone: 'Emerald',
    occasion: 'Wedding',
    gender: 'Women',
    availability: 'In Stock'
  },
  {
    id: 'aur-brc-003',
    name: 'Eternal Rose Gold Bracelet',
    category: 'Bracelets',
    price: 64500,
    originalPrice: 75000,
    discount: 14,
    rating: 4.7,
    reviewsCount: 56,
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80'
    ],
    isFeatured: true,
    description: 'A delicate band of highly polished 18K rose gold accented with brilliant channel-set round diamonds. Effortlessly transitions from everyday professional elegance to starry evening galas.',
    specifications: {
      metal: '18K Rose Gold',
      goldWeight: '8.2 grams',
      diamondWeight: '0.25 carat',
      diamondColor: 'GH',
      diamondClarity: 'VVS',
      productCode: 'AUR-BRC-3051',
      certification: 'BIS Hallmarked and SGL Certified'
    },
    options: {
      goldPurity: ['14K', '18K'],
      goldColor: ['Rose Gold', 'White Gold']
    },
    material: 'Rose Gold',
    gemstone: 'Diamond',
    occasion: 'Anniversary',
    gender: 'Women',
    availability: 'In Stock'
  },
  {
    id: 'aur-ear-004',
    name: 'Royal Emerald Drop Earrings',
    category: 'Earrings',
    price: 89999,
    originalPrice: 99999,
    discount: 10,
    rating: 4.8,
    reviewsCount: 42,
    images: [
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588444839799-eb00f490465c?w=800&auto=format&fit=crop&q=80'
    ],
    isNew: true,
    description: 'Striking pear-cut rich green emeralds suspended from intricate diamond-encrusted floral studs in premium gold. A head-turning design built for festive occasions and regal celebrations.',
    specifications: {
      metal: '18K Gold',
      goldWeight: '6.4 grams',
      diamondWeight: '0.35 carat',
      diamondColor: 'EF',
      diamondClarity: 'VS',
      productCode: 'AUR-EAR-4012',
      certification: 'BIS Hallmarked and IGI Certified'
    },
    options: {
      goldPurity: ['18K', '22K'],
      goldColor: ['Yellow Gold', 'White Gold']
    },
    material: 'Gold',
    gemstone: 'Emerald',
    occasion: 'Festive',
    gender: 'Women',
    availability: 'Low Stock'
  },
  {
    id: 'aur-pnd-005',
    name: 'Noor Diamond Pendant',
    category: 'Pendants',
    price: 39999,
    originalPrice: 45000,
    discount: 11,
    rating: 4.6,
    reviewsCount: 68,
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&auto=format&fit=crop&q=80'
    ],
    isFeatured: true,
    description: 'An elegant floral-inspired diamond pendant that whispers sophistication. Delicate and shimmering, Noor is designed as an everyday talisman of grace, success, and beauty.',
    specifications: {
      metal: '18K Gold',
      goldWeight: '3.1 grams',
      diamondWeight: '0.18 carat',
      diamondColor: 'GH',
      diamondClarity: 'VS',
      productCode: 'AUR-PND-5081',
      certification: 'BIS Hallmarked and IGI Certified'
    },
    options: {
      goldPurity: ['14K', '18K'],
      goldColor: ['Yellow Gold', 'Rose Gold', 'White Gold']
    },
    material: 'Diamond',
    gemstone: 'Diamond',
    occasion: 'Daily Wear',
    gender: 'Women',
    availability: 'In Stock'
  },
  {
    id: 'aur-bng-006',
    name: 'Meher Traditional Gold Bangles',
    category: 'Bangles',
    price: 124999,
    originalPrice: 140000,
    discount: 10,
    rating: 4.9,
    reviewsCount: 31,
    images: [
      'https://images.unsplash.com/photo-1611085583191-a3b1a30a8a3a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&auto=format&fit=crop&q=80'
    ],
    isBestSeller: true,
    description: 'A pair of magnificent handcrafted heavy gold bangles intricately decorated with floral kundan patterns and tiny ruby settings. Represents the peak of traditional heritage wedding jewelry.',
    specifications: {
      metal: '22K Gold',
      goldWeight: '22.8 grams',
      diamondWeight: 'N/A',
      productCode: 'AUR-BNG-6019',
      certification: 'BIS 916 Hallmarked'
    },
    options: {
      goldPurity: ['22K'],
      goldColor: ['Yellow Gold']
    },
    material: 'Gold',
    gemstone: 'Ruby',
    occasion: 'Wedding',
    gender: 'Women',
    availability: 'In Stock'
  },
  {
    id: 'aur-rng-007',
    name: 'Amara Platinum Solitaire Ring',
    category: 'Rings',
    price: 74999,
    originalPrice: 85000,
    discount: 11,
    rating: 4.9,
    reviewsCount: 92,
    images: [
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop&q=80'
    ],
    isFeatured: true,
    description: 'A stunning brilliant-cut round solitaire diamond secured in a majestic six-prong setting on a pure platinum band. Simple, striking, and absolutely eternal in its message.',
    specifications: {
      metal: '950 Platinum',
      goldWeight: '5.2 grams',
      diamondWeight: '0.50 carat',
      diamondColor: 'EF',
      diamondClarity: 'IF',
      productCode: 'AUR-RNG-7041',
      certification: 'GIA Certified Solitaire'
    },
    options: {
      goldPurity: ['18K', '22K'], // Fallback options, but default is platinum
      goldColor: ['White Gold', 'Yellow Gold'],
      ringSize: ['6', '7', '8', '9', '10', '11', '12']
    },
    material: 'Platinum',
    gemstone: 'Diamond',
    occasion: 'Engagement',
    gender: 'Women',
    availability: 'In Stock'
  },
  {
    id: 'aur-nec-008',
    name: 'Ziya Modern Pearl Necklace',
    category: 'Necklaces',
    price: 54500,
    originalPrice: 62000,
    discount: 12,
    rating: 4.7,
    reviewsCount: 47,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop&q=80'
    ],
    isNew: true,
    description: 'Lustrous, carefully selected cultured freshwater pearls hand-strung along an adjustable gold clasp chain. Gives a fresh, modern aesthetic to a classic luxury staple.',
    specifications: {
      metal: '18K Yellow Gold Clasp',
      goldWeight: '1.5 grams',
      diamondWeight: 'N/A',
      productCode: 'AUR-NEC-8025',
      certification: 'SGL Certified Cultured Pearls'
    },
    options: {
      goldPurity: ['18K', '22K'],
      goldColor: ['Yellow Gold', 'White Gold']
    },
    material: 'Silver',
    gemstone: 'Pearl',
    occasion: 'Gifting',
    gender: 'Women',
    availability: 'In Stock'
  },
  // Expanded Products to cover more Categories & Material types:
  {
    id: 'aur-ear-009',
    name: 'Tejasvi Kundan Drop Jhumkas',
    category: 'Earrings',
    price: 115000,
    originalPrice: 125000,
    discount: 8,
    rating: 4.9,
    reviewsCount: 29,
    images: [
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Splendid traditional Indian wedding Jhumkas crafted in pure gold with fine Kundan setting, featuring pearl drops and delicate crimson enamel accents. Truly breathtaking heritage bridalwear.',
    specifications: {
      metal: '22K Gold',
      goldWeight: '18.4 grams',
      diamondWeight: 'N/A',
      productCode: 'AUR-EAR-9022',
      certification: 'BIS 916 Hallmarked'
    },
    options: {
      goldPurity: ['22K'],
      goldColor: ['Yellow Gold']
    },
    material: 'Gold',
    gemstone: 'Pearl',
    occasion: 'Wedding',
    gender: 'Women',
    availability: 'In Stock'
  },
  {
    id: 'aur-chn-010',
    name: 'Gitanjali Majestic Gold Chain',
    category: 'Chains',
    price: 34900,
    originalPrice: 39500,
    discount: 11,
    rating: 4.5,
    reviewsCount: 38,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'A finely woven, sturdy snake-link chain crafted in pure yellow gold, polished to a mirror finish. Sleek, comfortable, and perfect as a standalone neck accessory or paired with a heavy pendant.',
    specifications: {
      metal: '22K Gold',
      goldWeight: '5.8 grams',
      diamondWeight: 'N/A',
      productCode: 'AUR-CHN-1011',
      certification: 'BIS Hallmarked'
    },
    options: {
      goldPurity: ['18K', '22K'],
      goldColor: ['Yellow Gold']
    },
    material: 'Gold',
    gemstone: 'None',
    occasion: 'Daily Wear',
    gender: 'Unisex',
    availability: 'In Stock'
  },
  {
    id: 'aur-ank-011',
    name: 'Kundan Floral Anklets',
    category: 'Anklets',
    price: 18500,
    originalPrice: 21000,
    discount: 11,
    rating: 4.8,
    reviewsCount: 19,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Charming silver-plated traditional anklets embellished with kundan-style floral settings and fine chiming metal beads. Adds an elegant rhythmic ring and gorgeous traditional grace to your steps.',
    specifications: {
      metal: '925 Sterling Silver',
      goldWeight: 'N/A',
      diamondWeight: 'N/A',
      productCode: 'AUR-ANK-1102',
      certification: '925 Silver Certified'
    },
    options: {
      goldPurity: ['14K'],
      goldColor: ['White Gold']
    },
    material: 'Silver',
    gemstone: 'None',
    occasion: 'Festive',
    gender: 'Women',
    availability: 'In Stock'
  },
  {
    id: 'aur-brd-012',
    name: 'Devika Grand Royal Bridal Set',
    category: 'Bridal Jewellery',
    price: 299999,
    originalPrice: 330000,
    discount: 9,
    rating: 5.0,
    reviewsCount: 12,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'An extraordinary heritage bridal masterpiece comprising a grand Kundan choker, matching chandelier jhumkas, and a regal Maang Tikka. Encrusted with real polki diamonds and premium rich green emerald droplets.',
    specifications: {
      metal: '22K Gold',
      goldWeight: '46.2 grams',
      diamondWeight: '1.20 carat Polki',
      productCode: 'AUR-BRD-1200',
      certification: 'BIS Hallmarked Heritage Guild'
    },
    options: {
      goldPurity: ['22K'],
      goldColor: ['Yellow Gold']
    },
    material: 'Gold',
    gemstone: 'Emerald',
    occasion: 'Wedding',
    gender: 'Women',
    availability: 'In Stock'
  }
];

export const REVIEWS = [
  {
    id: 'rev-01',
    name: 'Ananya Sharma',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    productName: 'Celestial Diamond Halo Ring',
    feedback: 'An absolute masterpiece! The diamonds sparkle with supreme brilliance under any light. The ring size was accurate, and the packaging was incredibly royal. Truly premium.',
    verified: true
  },
  {
    id: 'rev-02',
    name: 'Pooja Iyer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    productName: 'Maharani Heritage Necklace',
    feedback: 'Bought this majestic set for my wedding. The level of filigree craftsmanship is unbelievable. Our family was stunned by the pure heavy feel of the 22K gold. Exceptional!',
    verified: true
  },
  {
    id: 'rev-03',
    name: 'Vikram Mehta',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    rating: 4,
    productName: 'Amara Platinum Solitaire Ring',
    feedback: 'The solitaire is flawless and has extreme clarity. Proposed to my fiancée with this, and she was speechless. Lifetime Exchange and transparent certification give immense peace of mind.',
    verified: true
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
    tag: '@aurevaajewels',
    likes: '1.2k'
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
    tag: '@aurevaajewels',
    likes: '2.4k'
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop&q=80',
    tag: '@aurevaajewels',
    likes: '958'
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=600&auto=format&fit=crop&q=80',
    tag: '@aurevaajewels',
    likes: '1.8k'
  },
  {
    id: 'ig-5',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80',
    tag: '@aurevaajewels',
    likes: '3.1k'
  },
  {
    id: 'ig-6',
    image: 'https://images.unsplash.com/photo-1611085583191-a3b1a30a8a3a?w=600&auto=format&fit=crop&q=80',
    tag: '@aurevaajewels',
    likes: '1.5k'
  }
];

export const OCCASIONS = [
  { name: 'Wedding', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&auto=format&fit=crop&q=80', count: 4 },
  { name: 'Engagement', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&auto=format&fit=crop&q=80', count: 2 },
  { name: 'Anniversary', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&auto=format&fit=crop&q=80', count: 1 },
  { name: 'Festive Celebration', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&auto=format&fit=crop&q=80', count: 3 },
  { name: 'Birthday Gifts', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format&fit=crop&q=80', count: 2 },
  { name: 'Everyday Luxury', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&auto=format&fit=crop&q=80', count: 1 }
];

export const CATEGORIES_LIST = [
  { name: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&auto=format&fit=crop&q=80' },
  { name: 'Earrings', image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=400&auto=format&fit=crop&q=80' },
  { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&auto=format&fit=crop&q=80' },
  { name: 'Pendants', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&auto=format&fit=crop&q=80' },
  { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&auto=format&fit=crop&q=80' },
  { name: 'Bangles', image: 'https://images.unsplash.com/photo-1611085583191-a3b1a30a8a3a?w=400&auto=format&fit=crop&q=80' }
];

export const SHIPPING_METHODS = [
  { id: 'std', name: 'Standard Insured Delivery', price: 0, description: 'Free — Delivery within 5–7 business days' },
  { id: 'exp', name: 'Express Insured Delivery', price: 499, description: '₹499 — Delivery within 2–3 business days' },
  { id: 'gift', name: 'Premium Gift Delivery', price: 799, description: '₹799 — Luxury gift packaging with priority delivery' }
];
