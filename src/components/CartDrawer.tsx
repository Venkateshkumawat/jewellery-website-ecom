/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, updateCartQuantity, removeFromCart } = useShop();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleViewBag = () => {
    onClose();
    navigate('/cart');
  };

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity"
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-fade-in border-l border-soft-beige">
          
          {/* Header */}
          <div className="p-5 border-b border-soft-beige flex items-center justify-between bg-ivory">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-gold-mid" />
              <h3 className="font-serif text-lg font-bold text-charcoal">Your Shopping Bag</h3>
              <span className="bg-maroon text-ivory text-[10px] font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            </div>
            <button 
              onClick={onClose}
              className="p-1 hover:bg-gold-light rounded-full text-charcoal hover:text-maroon transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-center p-6 space-y-4">
                <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center text-gold-mid">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-charcoal">Your Bag is Empty</h4>
                  <p className="text-xs text-gray-500 max-w-xs mt-1">Discover something beautiful to fill it with. All purchases include free insured delivery.</p>
                </div>
                <button 
                  onClick={() => { onClose(); navigate('/catalogue'); }}
                  className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3 px-6 rounded-xl transition"
                >
                  Explore Jewellery
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id}
                  className="flex gap-3.5 pb-4 border-b border-soft-beige last:border-0"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-xl bg-ivory overflow-hidden border border-soft-beige flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="text-xs font-serif font-bold text-charcoal line-clamp-2">
                        {item.product.name}
                      </h4>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 text-gray-400 hover:text-maroon rounded transition flex-shrink-0"
                        title="Remove product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Meta specifications */}
                    <p className="text-[10px] text-gray-500 mt-1 flex flex-wrap gap-x-2">
                      <span>Purity: <strong className="text-charcoal font-medium">{item.selectedPurity}</strong></span>
                      <span>Color: <strong className="text-charcoal font-medium">{item.selectedColor}</strong></span>
                      {item.selectedSize !== 'N/A' && (
                        <span>Size: <strong className="text-charcoal font-medium">{item.selectedSize}</strong></span>
                      )}
                    </p>

                    <div className="flex justify-between items-center mt-3">
                      {/* Qty selectors */}
                      <div className="flex items-center border border-soft-beige rounded-lg bg-white">
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs text-gray-500 hover:bg-ivory"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-bold text-charcoal">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-gray-500 hover:bg-ivory"
                        >
                          +
                        </button>
                      </div>

                      {/* Pricing */}
                      <span className="text-xs font-bold font-sans text-charcoal">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Billing Details */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-soft-beige bg-ivory space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-charcoal">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Insured Shipping & Tax:</span>
                  <span className="font-semibold text-emerald-600">FREE</span>
                </div>
                <div className="border-t border-soft-beige pt-2 mt-1 flex justify-between text-sm font-bold text-charcoal">
                  <span>Estimated Total:</span>
                  <span className="text-base text-maroon">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Delivery info */}
              <div className="bg-white border border-gold-mid/20 rounded-xl p-3 flex items-center gap-2.5 text-[11px] text-gray-500">
                <ShieldCheck className="w-5 h-5 text-gold-mid flex-shrink-0" />
                <p>Fully insured transit. Sealed royal box packaging with authenticity certifications.</p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button 
                  onClick={handleViewBag}
                  className="bg-white hover:bg-gold-light border border-gold-mid text-gold-dark font-bold text-xs uppercase tracking-widest py-3 rounded-xl transition text-center"
                >
                  View Bag
                </button>
                <button 
                  onClick={handleCheckout}
                  className="bg-maroon hover:bg-maroon-dark text-ivory font-bold text-xs uppercase tracking-widest py-3 rounded-xl transition text-center flex items-center justify-center gap-1.5 shadow"
                >
                  Checkout <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
