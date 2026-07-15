/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ChevronRight, ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';

interface WishlistProps {
  onQuickView: (product: Product) => void;
  onCompare: (product: Product) => void;
}

export const Wishlist: React.FC<WishlistProps> = ({ onQuickView, onCompare }) => {
  const { wishlist, products, toggleWishlist } = useShop();
  
  const savedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" id="wishlist-page-view">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6 font-light">
        <Link to="/" className="hover:text-gold-mid">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-charcoal font-medium">My Wishlist</span>
      </nav>

      {/* Title */}
      <div className="border-b border-soft-beige pb-4 mb-8 flex justify-between items-end">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal flex items-center gap-2">
            <Heart className="w-7 h-7 text-maroon fill-current" /> My Curated Wishlist
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-light">Your saved treasures of gold and diamonds from the Aurevaa catalog.</p>
        </div>
        <span className="text-xs font-bold text-maroon bg-maroon/5 px-3 py-1 rounded-full">{savedProducts.length} items saved</span>
      </div>

      {savedProducts.length === 0 ? (
        /* Empty State */
        <div className="py-20 text-center space-y-6 max-w-md mx-auto">
          <div className="w-24 h-24 bg-white border border-soft-beige rounded-full flex items-center justify-center text-maroon mx-auto shadow-sm">
            <Heart className="w-12 h-12" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold text-charcoal">Your Wishlist Is Empty</h3>
            <p className="text-xs text-gray-500">Explore our catalogs to bookmark gold kundan, solitaire diamonds, and modern daily wear jewelry.</p>
          </div>
          <Link 
            to="/catalogue"
            className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-4 px-8 rounded-xl inline-block transition shadow"
          >
            Explore Masterpieces
          </Link>
        </div>
      ) : (
        /* Product Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {savedProducts.map((p) => (
            <div key={p.id} className="relative group">
              <ProductCard 
                product={p}
                onQuickView={onQuickView}
                onCompare={onCompare}
              />
              <button 
                onClick={() => toggleWishlist(p.id)}
                className="absolute top-4.5 right-4.5 w-8 h-8 bg-white/95 rounded-full flex items-center justify-center text-rose-600 shadow-md border border-gray-100 hover:scale-105 transition"
                title="Remove saved"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Back link */}
      {savedProducts.length > 0 && (
        <div className="mt-10 border-t border-soft-beige pt-6">
          <Link to="/catalogue" className="inline-flex items-center gap-1 text-xs text-gold-dark font-bold hover:underline">
            <ArrowLeft className="w-4 h-4" /> Go Back to Browse Collection
          </Link>
        </div>
      )}

    </div>
  );
};
