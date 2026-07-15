/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductSpecifications {
  metal: string;
  goldWeight: string;
  diamondWeight?: string;
  diamondColor?: string;
  diamondClarity?: string;
  productCode: string;
  certification: string;
}

export interface ProductOptions {
  goldPurity: string[];
  goldColor: string[];
  ringSize?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: 'Rings' | 'Earrings' | 'Necklaces' | 'Pendants' | 'Bracelets' | 'Bangles' | 'Chains' | 'Anklets' | 'Bridal Jewellery';
  price: number;
  originalPrice?: number;
  discount?: number; // percentage
  rating: number;
  reviewsCount: number;
  images: string[]; // array of image URLs
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  description: string;
  specifications: ProductSpecifications;
  options: ProductOptions;
  material: 'Gold' | 'Diamond' | 'Rose Gold' | 'Platinum' | 'Silver' | 'Gemstone';
  gemstone: 'Diamond' | 'Emerald' | 'Ruby' | 'Sapphire' | 'Pearl' | 'None';
  occasion: 'Wedding' | 'Engagement' | 'Anniversary' | 'Festive' | 'Daily Wear' | 'Gifting';
  gender: 'Women' | 'Men' | 'Unisex' | 'Kids';
  availability: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface CartItem {
  id: string; // unique cart item id (product.id + purity + color + size)
  product: Product;
  selectedPurity: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  mobileNumber: string;
  emailAddress: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pinCode: string;
  landmark?: string;
  addressType: 'Home' | 'Work' | 'Other';
}

export interface ShippingMethod {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface Order {
  id: string;
  date: string;
  estimatedDeliveryDate: string;
  status: 'Confirmed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  paymentStatus: 'Paid' | 'Pending';
  paymentMethod: string;
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethod;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  grandTotal: number;
}

export interface UserSession {
  fullName: string;
  email: string;
  mobileNumber: string;
  isLoggedIn: boolean;
}
