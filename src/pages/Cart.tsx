/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, Trash2, Heart, ArrowRight, ShieldCheck, 
  Percent, ArrowLeft, BadgePercent, Gift, HelpCircle 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Cart: React.FC = () => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    toggleWishlist, 
    isWishlisted,
    coupon, 
    applyCoupon, 
    removeCoupon,
    couponDiscount 
  } = useShop();
  
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim()) {
      applyCoupon(promoCode);
      setPromoCode('');
    }
  };

  const handleMoveToWishlist = (productId: string, cartItemId: string) => {
    if (!isWishlisted(productId)) {
      toggleWishlist(productId);
    }
    removeFromCart(cartItemId);
  };

  // Billing Math
  const tax = Math.round(subtotal * 0.03); // 3% GST on jewelry in India
  const grandTotal = subtotal - couponDiscount + tax;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans animate-fade-in" id="cart-page-root">
      
      {/* Title */}
      <div className="border-b border-soft-beige pb-4 mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal flex items-center gap-2">
          <ShoppingBag className="w-7 h-7 text-gold-mid" /> Your Shopping Bag
        </h2>
        <p className="text-xs text-gray-400 mt-1 font-light">
          Review your selection and configure coupon codes before securing checkout. ({cartCount} pieces selected)
        </p>
      </div>

      {cart.length === 0 ? (
        /* Empty State */
        <div className="py-20 text-center space-y-6 max-w-md mx-auto">
          <div className="w-24 h-24 bg-white border border-soft-beige rounded-full flex items-center justify-center text-gold-mid mx-auto shadow-sm">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold text-charcoal">Your Shopping Bag Is Empty</h3>
            <p className="text-xs text-gray-500">Add some of our majestic kundan, gold, or diamond creations to make your moments forever memorable.</p>
          </div>
          <Link 
            to="/catalogue"
            className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-4 px-8 rounded-xl inline-block transition shadow"
          >
            Explore Jewellery Collection
          </Link>
        </div>
      ) : (
        /* Table / Summary Columns */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Columns: Items list */}
          <div className="lg:col-span-2 space-y-4">
            
            {cart.map((item) => (
              <div 
                key={item.id}
                className="bg-white border border-soft-beige hover:border-gold-mid rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 transition duration-300"
              >
                {/* Image */}
                <div className="w-full sm:w-28 aspect-square rounded-xl bg-ivory overflow-hidden border border-soft-beige flex-shrink-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>

                {/* Details info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <div>
                        <span className="text-[10px] text-gold-dark font-sans font-bold tracking-widest uppercase block mb-0.5">{item.product.category}</span>
                        <Link to={`/product/${item.product.id}`} className="font-serif font-bold text-sm sm:text-base text-charcoal hover:text-gold-mid transition">{item.product.name}</Link>
                        <p className="text-[11px] text-gray-400 mt-1">Code: {item.product.specifications.productCode}</p>
                      </div>

                      {/* Pricing block */}
                      <div className="text-right">
                        <span className="text-sm sm:text-base font-sans font-bold text-charcoal">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                        {item.product.originalPrice && (
                          <p className="text-[11px] text-gray-400 line-through">
                            ₹{(item.product.originalPrice * item.quantity).toLocaleString('en-IN')}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Specifications badges selected */}
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-500 mt-2 font-medium bg-ivory/40 p-2 rounded-lg border border-soft-beige/40 inline-flex">
                      <span>Gold: <strong className="text-charcoal font-semibold">{item.selectedPurity}</strong></span>
                      <span>Color: <strong className="text-charcoal font-semibold">{item.selectedColor}</strong></span>
                      {item.selectedSize !== 'N/A' && (
                        <span>Size: <strong className="text-charcoal font-semibold">{item.selectedSize}</strong></span>
                      )}
                    </div>
                  </div>

                  {/* Table Actions (Quantity, Wishlist, Delete) */}
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-soft-beige/60 mt-4 text-xs font-sans">
                    
                    {/* Qty update */}
                    <div className="flex items-center border border-soft-beige rounded-xl bg-white overflow-hidden shadow-inner">
                      <button 
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="px-3.5 py-1.5 text-gray-400 hover:bg-ivory hover:text-charcoal font-bold transition"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-bold text-charcoal">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="px-3.5 py-1.5 text-gray-400 hover:bg-ivory hover:text-charcoal font-bold transition"
                      >
                        +
                      </button>
                    </div>

                    {/* Action links */}
                    <div className="flex items-center gap-4 text-gray-400">
                      <button 
                        onClick={() => handleMoveToWishlist(item.product.id, item.id)}
                        className="hover:text-maroon flex items-center gap-1 font-semibold transition"
                      >
                        <Heart className="w-3.5 h-3.5" /> Move to Wishlist
                      </button>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="hover:text-maroon flex items-center gap-1 font-semibold transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            ))}

            {/* Back action */}
            <div className="pt-2">
              <Link to="/catalogue" className="inline-flex items-center gap-1 text-xs text-gold-dark font-bold hover:underline">
                <ArrowLeft className="w-4 h-4" /> Continue Shopping
              </Link>
            </div>

          </div>

          {/* Right Column: Bill summary calculations & Coupons */}
          <div className="space-y-6">
            
            {/* Promo Code Block */}
            <div className="bg-white border border-soft-beige rounded-3xl p-5 shadow-sm">
              <h4 className="font-serif font-bold text-sm text-charcoal flex items-center gap-1.5 mb-3">
                <BadgePercent className="w-4.5 h-4.5 text-gold-mid" /> Apply Coupon Offer
              </h4>
              
              {coupon ? (
                <div className="bg-emerald-50 border border-emerald-150 rounded-2xl p-3 flex justify-between items-center text-xs animate-fade-in">
                  <div className="flex items-center gap-1.5">
                    <Percent className="w-4 h-4 text-emerald-600" />
                    <div>
                      <p className="font-bold text-emerald-900">“{coupon}” Applied</p>
                      <p className="text-[10px] text-emerald-700">10% special discount applied.</p>
                    </div>
                  </div>
                  <button 
                    onClick={removeCoupon}
                    className="text-[10px] font-bold uppercase text-rose-700 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCouponSubmit} className="flex gap-2">
                  <input 
                    type="text" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter Coupon (e.g. AUREVAA10)" 
                    className="bg-ivory border border-soft-beige rounded-xl py-2 px-3 text-xs text-charcoal focus:outline-none focus:border-gold-mid flex-1 font-sans uppercase font-medium placeholder-gray-400"
                  />
                  <button 
                    type="submit"
                    className="bg-charcoal hover:bg-black text-ivory font-bold text-xs px-4 py-2 rounded-xl transition"
                  >
                    Apply
                  </button>
                </form>
              )}

              <p className="text-[10px] text-gray-400 mt-2 font-light">Use coupon <strong className="text-gold-dark font-semibold">AUREVAA10</strong> during prototype demonstration to unlock 10% discount.</p>
            </div>

            {/* Bill Summary Block */}
            <div className="bg-white border border-soft-beige rounded-3xl p-5 shadow-sm space-y-4">
              <h4 className="font-serif font-bold text-base text-charcoal border-b border-soft-beige pb-3">Order Summary</h4>
              
              <div className="space-y-2.5 text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>Bag Subtotal ({cartCount} pieces):</span>
                  <span className="font-semibold text-charcoal">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Coupon Discount (AUREVAA10):</span>
                    <span>- ₹{couponDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Fully Insured Shipping:</span>
                  <span className="font-bold text-emerald-600">FREE</span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Tax (3% GST):</span>
                  <span className="font-semibold text-charcoal">₹{tax.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Total Row */}
              <div className="border-t border-soft-beige pt-4 flex justify-between items-baseline">
                <span className="text-sm font-bold text-charcoal">Estimated Total:</span>
                <span className="text-xl font-sans font-bold text-maroon">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>

              {couponDiscount > 0 && (
                <p className="text-[10px] text-emerald-700 font-bold bg-emerald-50 text-center p-1.5 rounded-lg animate-fade-in">
                  ✓ Congratulations! You saved ₹{couponDiscount.toLocaleString('en-IN')} with AUREVAA10
                </p>
              )}

              {/* Secure guarantee text */}
              <div className="bg-ivory border border-gold-mid/10 rounded-xl p-3 space-y-1.5 text-[11px] text-gray-500">
                <div className="flex items-center gap-1.5 text-gold-dark font-bold">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <span>SECURE LUXURY TRANSACTION</span>
                </div>
                <p className="font-light leading-relaxed">
                  Your payment configurations are highly encrypted. Orders are shipped in tamper-evident royal velvet boxes accompanied by government assay certifications.
                </p>
              </div>

              {/* Checkout Trigger */}
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-maroon hover:bg-maroon-dark text-ivory font-bold text-xs tracking-widest uppercase py-4 rounded-xl transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                PROCEED TO SECURE CHECKOUT <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};
