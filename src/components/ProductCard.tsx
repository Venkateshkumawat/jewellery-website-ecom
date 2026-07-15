/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onCompare?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView, onCompare }) => {
  const { toggleWishlist, isWishlisted, addToCart } = useShop();

  const isFav = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Quick add default options
    const purity = product.options.goldPurity[0];
    const color = product.options.goldColor[0];
    const size = product.options.ringSize ? product.options.ringSize[1] || '8' : 'N/A';
    
    addToCart(product, purity, color, size, 1);
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onCompare) onCompare(product);
  };

  return (
    <div 
      className="group relative bg-white border border-soft-beige hover:border-gold-mid hover:shadow-2xl rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between h-full"
      id={`product-card-${product.id}`}
    >
      {/* Absolute Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.isNew && (
          <span className="bg-maroon text-ivory text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-md font-sans">
            New Arrival
          </span>
        )}
        {product.discount && product.discount > 0 && (
          <span className="bg-gold-mid text-charcoal text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-md font-sans">
            {product.discount}% Off
          </span>
        )}
        {product.availability === 'Low Stock' && (
          <span className="bg-amber-600 text-white text-[9px] uppercase font-semibold px-2 py-0.5 rounded font-sans">
            Only a few left
          </span>
        )}
      </div>

      {/* Wishlist Heart Icon */}
      <button 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full shadow-md flex items-center justify-center transition-all duration-300 cursor-pointer ${isFav ? 'bg-maroon text-ivory' : 'bg-white/95 text-charcoal hover:bg-ivory hover:text-maroon'}`}
        aria-label="Add to Wishlist"
      >
        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
      </button>

      {/* Product Image Stage */}
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-ivory aspect-square">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        
        {/* Quick View Button on Image Hover */}
        <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white hover:bg-gold-light text-charcoal p-3 rounded-full shadow-xl transition transform translate-y-4 group-hover:translate-y-0 duration-300 flex items-center gap-1.5 text-xs font-semibold"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
          
          {onCompare && (
            <button 
              onClick={handleCompareClick}
              className="bg-white hover:bg-gold-light text-charcoal text-xs font-sans font-semibold py-2 px-3.5 rounded-full shadow-xl transition transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
              title="Add to Compare"
            >
              Compare
            </button>
          )}
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div className="mb-2">
          {/* Category */}
          <span className="text-[10px] text-gold-dark font-sans font-bold tracking-widest uppercase mb-1 block">
            {product.category}
          </span>
          {/* Name */}
          <Link 
            to={`/product/${product.id}`} 
            className="font-serif text-sm sm:text-base font-bold text-charcoal hover:text-gold-mid transition duration-200 line-clamp-1 block"
          >
            {product.name}
          </Link>
          
          {/* Ratings & Reviews */}
          <div className="flex items-center gap-1 mt-1">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-sans text-charcoal font-semibold">{product.rating}</span>
            <span className="text-[11px] font-sans text-gray-400">({product.reviewsCount} reviews)</span>
          </div>
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="pt-2 border-t border-soft-beige flex items-center justify-between gap-2 mt-auto">
          <div>
            <p className="text-sm sm:text-base font-sans font-bold text-charcoal">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            {product.originalPrice && (
              <p className="text-[11px] sm:text-xs font-sans text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </p>
            )}
          </div>

          <button 
            onClick={handleQuickAdd}
            className="bg-maroon hover:bg-maroon-dark text-ivory p-2 sm:p-2.5 rounded-xl transition duration-300 shadow hover:shadow-md flex items-center gap-1 hover:scale-105 active:scale-95 cursor-pointer"
            title="Quick Add to Bag"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-xs font-sans font-semibold hidden lg:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
