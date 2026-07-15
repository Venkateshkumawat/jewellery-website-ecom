/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, ShippingAddress, ShippingMethod, Order, UserSession } from '../types';
import { PRODUCTS, SHIPPING_METHODS } from '../data';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[]; // product IDs
  recentlyViewed: string[]; // product IDs
  user: UserSession | null;
  orders: Order[];
  coupon: string | null;
  couponDiscount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addToCart: (product: Product, purity: string, color: string, size: string, qty?: number) => void;
  updateCartQuantity: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addToRecentlyViewed: (productId: string) => void;
  signUp: (fullName: string, email: string, mobile: string, pass: string) => boolean;
  signIn: (emailOrMobile: string, pass: string) => boolean;
  logout: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  placeOrder: (address: ShippingAddress, method: ShippingMethod, payment: string) => Order | null;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [user, setUser] = useState<UserSession | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Load initial data from localStorage
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('aur_cart');
      if (storedCart) setCart(JSON.parse(storedCart));

      const storedWishlist = localStorage.getItem('aur_wishlist');
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));

      const storedRecent = localStorage.getItem('aur_recent');
      if (storedRecent) setRecentlyViewed(JSON.parse(storedRecent));

      const storedUser = localStorage.getItem('aur_user');
      if (storedUser) setUser(JSON.parse(storedUser));

      const storedOrders = localStorage.getItem('aur_orders');
      if (storedOrders) setOrders(JSON.parse(storedOrders));

      const storedCoupon = localStorage.getItem('aur_coupon');
      if (storedCoupon) setCoupon(storedCoupon);
    } catch (e) {
      console.error('Error loading data from local storage', e);
    }
  }, []);

  // Sync state to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('aur_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aur_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aur_recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('aur_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('aur_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('aur_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem('aur_coupon', coupon);
    } else {
      localStorage.removeItem('aur_coupon');
    }
  }, [coupon]);

  // Toast functions
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const addToCart = (product: Product, purity: string, color: string, size: string, qty: number = 1) => {
    const cartItemId = `${product.id}-${purity.replace(/\s+/g, '')}-${color.replace(/\s+/g, '')}-${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        showToast(`Updated quantity of ${product.name} in your shopping bag.`, 'success');
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + qty } : item
        );
      } else {
        showToast(`${product.name} added to your shopping bag.`, 'success');
        return [
          ...prev,
          {
            id: cartItemId,
            product,
            selectedPurity: purity,
            selectedColor: color,
            selectedSize: size,
            quantity: qty,
          },
        ];
      }
    });
  };

  const updateCartQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const removeFromCart = (id: string) => {
    const item = cart.find((c) => c.id === id);
    if (item) {
      showToast(`${item.product.name} removed from your shopping bag.`, 'info');
    }
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Wishlist operations
  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const isExist = prev.includes(productId);
      if (isExist) {
        if (product) showToast(`${product.name} removed from your Wishlist.`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        if (product) showToast(`${product.name} added to your Wishlist!`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  // Recently Viewed
  const addToRecentlyViewed = (productId: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 5); // store up to 5
    });
  };

  // Coupon handling
  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'AUREVAA10') {
      setCoupon(cleanCode);
      showToast('Coupon "AUREVAA10" applied successfully! 10% discount applied.', 'success');
      return true;
    }
    showToast('Invalid Coupon Code.', 'error');
    return false;
  };

  const removeCoupon = () => {
    setCoupon(null);
    showToast('Coupon removed.', 'info');
  };

  // Auth mocking
  const signUp = (fullName: string, email: string, mobile: string, pass: string) => {
    // Basic verification and mock login
    const session: UserSession = {
      fullName,
      email,
      mobileNumber: mobile,
      isLoggedIn: true,
    };
    setUser(session);
    showToast(`Welcome to AUREVAA JEWELS, ${fullName}!`, 'success');
    return true;
  };

  const signIn = (emailOrMobile: string, pass: string) => {
    // Simple verification (accept any non-empty credential for prototype)
    const name = emailOrMobile.includes('@') ? emailOrMobile.split('@')[0] : 'Valued Customer';
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
    const session: UserSession = {
      fullName: formattedName,
      email: emailOrMobile.includes('@') ? emailOrMobile : 'customer@aurevaa.com',
      mobileNumber: !emailOrMobile.includes('@') ? emailOrMobile : '9876543210',
      isLoggedIn: true,
    };
    setUser(session);
    showToast(`Welcome back, ${formattedName}!`, 'success');
    return true;
  };

  const logout = () => {
    setUser(null);
    showToast('Signed out successfully.', 'info');
  };

  // Calculate Coupon discount based on cart subtotal
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const couponDiscount = coupon === 'AUREVAA10' ? Math.round(subtotal * 0.10) : 0;

  // Checkout / Order placement
  const placeOrder = (address: ShippingAddress, method: ShippingMethod, payment: string) => {
    if (cart.length === 0) {
      showToast('Your shopping bag is empty!', 'error');
      return null;
    }

    const orderId = `AUR20260715${Math.floor(100 + Math.random() * 900)}`;
    const today = new Date();
    const formattedToday = today.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const delDate = new Date();
    delDate.setDate(delDate.getDate() + (method.id === 'exp' ? 3 : method.id === 'gift' ? 2 : 6));
    const formattedDeliveryDate = delDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const taxAmount = Math.round(subtotal * 0.03); // 3% GST on gold/diamond jewelry in India

    const order: Order = {
      id: orderId,
      date: formattedToday,
      estimatedDeliveryDate: formattedDeliveryDate,
      status: 'Confirmed',
      paymentStatus: 'Paid',
      paymentMethod: payment,
      shippingAddress: address,
      shippingMethod: method,
      items: [...cart],
      subtotal,
      discount: couponDiscount,
      shippingFee: method.price,
      tax: taxAmount,
      grandTotal: subtotal - couponDiscount + method.price + taxAmount,
    };

    setOrders((prev) => [order, ...prev]);
    setCart([]); // Clear cart after order is successfully placed
    setCoupon(null); // Clear coupon
    return order;
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        recentlyViewed,
        user,
        orders,
        coupon,
        couponDiscount,
        searchQuery,
        setSearchQuery,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        toggleWishlist,
        isWishlisted,
        addToRecentlyViewed,
        signUp,
        signIn,
        logout,
        applyCoupon,
        removeCoupon,
        placeOrder,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
