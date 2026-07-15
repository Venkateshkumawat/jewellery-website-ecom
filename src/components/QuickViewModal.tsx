/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Star, Heart, ShoppingBag, Check, ShieldCheck, Ruler } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenSizeGuide?: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ 
  product, 
  isOpen, 
  onClose,
  onOpenSizeGuide
}) => {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();

  if (!product || !isOpen) return null;

  const [selectedPurity, setSelectedPurity] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs'>('details');

  // Initialize selected values when product opens
  useEffect(() => {
    if (product) {
      setSelectedPurity(product.options.goldPurity[0]);
      setSelectedColor(product.options.goldColor[0]);
      setSelectedSize(product.options.ringSize ? product.options.ringSize[1] || '8' : 'N/A');
      setQuantity(1);
      setActiveTab('details');
    }
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product, selectedPurity, selectedColor, selectedSize, quantity);
    onClose();
  };

  const handleBuyNow = () => {
    addToCart(product, selectedPurity, selectedColor, selectedSize, quantity);
    onClose();
    // Redirect to cart is handled smoothly by opening cart drawer
  };

  const isFav = isWishlisted(product.id);

  return (
    <div className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl border border-soft-beige">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white hover:bg-gold-light border border-soft-beige text-charcoal hover:text-maroon rounded-full flex items-center justify-center transition duration-200 shadow"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
          
          {/* Left Side: Images */}
          <div className="space-y-4">
            <div className="bg-ivory rounded-2xl overflow-hidden aspect-square border border-soft-beige">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((img, idx) => (
                <div key={idx} className="bg-ivory rounded-xl overflow-hidden aspect-square border border-soft-beige">
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            {/* Trust highlights */}
            <div className="bg-ivory border border-gold-mid/20 rounded-xl p-3 flex justify-around items-center text-center gap-2">
              <div className="text-[10px] font-sans font-bold text-gray-600">
                <p className="text-gold-dark">✓ 100% SECURE</p>
                <p className="font-light">Insured Shipping</p>
              </div>
              <div className="h-6 w-[1px] bg-gold-mid/30"></div>
              <div className="text-[10px] font-sans font-bold text-gray-600">
                <p className="text-gold-dark">✓ 7-DAY RETURN</p>
                <p className="font-light">Easy refund & swap</p>
              </div>
              <div className="h-6 w-[1px] bg-gold-mid/30"></div>
              <div className="text-[10px] font-sans font-bold text-gray-600">
                <p className="text-gold-dark">✓ CERTIFIED</p>
                <p className="font-light">BIS Hallmarked</p>
              </div>
            </div>
          </div>

          {/* Right Side: Configuration */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category */}
              <span className="text-xs text-gold-dark font-sans font-bold tracking-widest uppercase block mb-1">
                {product.category}
              </span>
              
              {/* Product Name */}
              <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
                {product.name}
              </h2>

              {/* Ratings */}
              <div className="flex items-center gap-1 mb-4">
                <div className="flex text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-current text-amber-500" />
                  ))}
                </div>
                <span className="text-sm font-sans font-semibold text-charcoal">{product.rating}</span>
                <span className="text-xs font-sans text-gray-400">({product.reviewsCount} verified reviews)</span>
              </div>

              {/* Price Block */}
              <div className="bg-ivory border border-soft-beige rounded-2xl p-4 mb-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-sans font-bold text-charcoal">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm font-sans text-gray-400 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  {product.discount && (
                    <span className="text-sm font-sans text-maroon font-bold bg-maroon/10 px-2.5 py-0.5 rounded-full">
                      {product.discount}% OFF
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">Inclusive of all taxes. Free fully insured home delivery.</p>
              </div>

              {/* Interactive Tabs */}
              <div className="flex border-b border-soft-beige mb-4 text-sm font-sans font-medium">
                <button 
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 pr-4 text-xs tracking-wider uppercase border-b-2 transition ${activeTab === 'details' ? 'border-gold-mid text-gold-dark font-bold' : 'border-transparent text-gray-400 hover:text-charcoal'}`}
                >
                  Product Details
                </button>
                <button 
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2 pr-4 text-xs tracking-wider uppercase border-b-2 transition ${activeTab === 'specs' ? 'border-gold-mid text-gold-dark font-bold' : 'border-transparent text-gray-400 hover:text-charcoal'}`}
                >
                  Specifications
                </button>
              </div>

              {activeTab === 'details' ? (
                <p className="text-sm text-gray-600 leading-relaxed font-light mb-6">
                  {product.description}
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-sans text-gray-600 mb-6 bg-ivory/50 p-4 rounded-xl border border-soft-beige/50">
                  <div><span className="font-semibold text-charcoal">Metal:</span> {product.specifications.metal}</div>
                  <div><span className="font-semibold text-charcoal">Gold Weight:</span> {product.specifications.goldWeight}</div>
                  {product.specifications.diamondWeight !== 'N/A' && (
                    <>
                      <div><span className="font-semibold text-charcoal">Diamond Wt:</span> {product.specifications.diamondWeight}</div>
                      <div><span className="font-semibold text-charcoal">Color & Clarity:</span> {product.specifications.diamondColor} / {product.specifications.diamondClarity}</div>
                    </>
                  )}
                  <div><span className="font-semibold text-charcoal">Product Code:</span> {product.specifications.productCode}</div>
                  <div className="col-span-2"><span className="font-semibold text-charcoal">Certificate:</span> {product.specifications.certification}</div>
                </div>
              )}

              {/* Customizer Options */}
              <div className="space-y-4 mb-6">
                
                {/* Gold Purity */}
                <div>
                  <label className="text-xs uppercase font-bold text-gray-500 tracking-wider block mb-2">
                    Gold Purity: <span className="text-charcoal">{selectedPurity}</span>
                  </label>
                  <div className="flex gap-2">
                    {product.options.goldPurity.map((pur) => (
                      <button 
                        key={pur}
                        onClick={() => setSelectedPurity(pur)}
                        className={`border rounded-lg px-3.5 py-1.5 text-xs font-sans transition-all duration-200 ${selectedPurity === pur ? 'border-maroon bg-maroon text-ivory' : 'border-soft-beige hover:border-gold-mid bg-white text-charcoal'}`}
                      >
                        {pur}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gold Colour */}
                <div>
                  <label className="text-xs uppercase font-bold text-gray-500 tracking-wider block mb-2">
                    Gold Color: <span className="text-charcoal">{selectedColor}</span>
                  </label>
                  <div className="flex gap-2.5">
                    {product.options.goldColor.map((col) => (
                      <button 
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`border rounded-xl px-4 py-2 text-xs font-sans flex items-center gap-1.5 transition-all duration-200 ${selectedColor === col ? 'border-gold-mid bg-gold-light/40 text-gold-dark font-semibold shadow-sm' : 'border-soft-beige hover:border-gold-mid bg-white text-charcoal'}`}
                      >
                        <span className={`w-3.5 h-3.5 rounded-full border border-gray-300 ${col === 'Yellow Gold' ? 'bg-amber-400' : col === 'Rose Gold' ? 'bg-rose-300' : 'bg-gray-100'}`}></span>
                        {col}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ring Size */}
                {product.options.ringSize && (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs uppercase font-bold text-gray-500 tracking-wider">
                        Select Ring Size: <span className="text-charcoal">{selectedSize}</span>
                      </label>
                      {onOpenSizeGuide && (
                        <button 
                          onClick={onOpenSizeGuide}
                          className="text-xs text-gold-dark hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Ruler className="w-3.5 h-3.5" /> Size Finder
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {product.options.ringSize.map((sz) => (
                        <button 
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`w-9 h-9 border rounded-lg flex items-center justify-center text-xs font-sans font-semibold transition ${selectedSize === sz ? 'border-maroon bg-maroon text-ivory shadow-md' : 'border-soft-beige hover:border-gold-mid bg-white text-charcoal'}`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div>
                  <label className="text-xs uppercase font-bold text-gray-500 tracking-wider block mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center gap-1 border border-soft-beige rounded-xl w-32 bg-white overflow-hidden shadow-sm">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 py-1.5 text-center text-gray-500 hover:bg-ivory hover:text-charcoal transition font-bold"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center text-sm font-sans font-bold text-charcoal">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 py-1.5 text-center text-gray-500 hover:bg-ivory hover:text-charcoal transition font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-soft-beige">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-maroon hover:bg-maroon-dark text-ivory font-semibold text-xs tracking-widest uppercase py-3.5 px-6 rounded-xl transition duration-300 shadow hover:shadow-lg flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>
              
              <button 
                onClick={handleBuyNow}
                className="flex-1 bg-white border border-gold-mid hover:bg-gold-light text-gold-dark font-semibold text-xs tracking-widest uppercase py-3.5 px-6 rounded-xl transition duration-300 flex items-center justify-center gap-2"
              >
                Buy Now
              </button>

              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`w-12 h-12 border rounded-xl flex items-center justify-center transition ${isFav ? 'border-maroon bg-maroon text-ivory' : 'border-soft-beige hover:border-gold-mid text-charcoal'}`}
                title="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
