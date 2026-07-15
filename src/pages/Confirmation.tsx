/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Download, ArrowRight, Truck, Award, ShieldAlert } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Confirmation: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { orders, showToast } = useShop();

  const orderId = searchParams.get('orderId');
  const activeOrder = orders.find(o => o.id === orderId) || orders[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDownloadInvoice = () => {
    showToast(`Invoice for order ${activeOrder?.id || 'AUR20260715001'} downloaded successfully as PDF.`, 'success');
  };

  if (!activeOrder) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4 font-sans">
        <ShieldAlert className="w-16 h-16 text-rose-500 mx-auto" />
        <h3 className="font-serif text-2xl font-bold text-charcoal">Order Session Not Found</h3>
        <p className="text-sm text-gray-500">We could not locate an active transaction session. Try exploring our catalogue first.</p>
        <Link to="/catalogue" className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold py-3.5 px-6 rounded-xl inline-block transition">Browse Ornaments</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 font-sans text-center animate-fade-in" id="confirmation-view">
      
      {/* Animated Success Icon */}
      <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md border border-emerald-100">
        <CheckCircle2 className="w-12 h-12 stroke-current animate-pulse" />
      </div>

      {/* Hero Headline */}
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block mb-2">Pristine Purchase Success</span>
      <h2 className="font-serif text-3xl font-bold text-charcoal mb-3">Your Jewellery Is on Its Way</h2>
      <p className="text-sm text-gray-500 max-w-lg mx-auto font-light mb-8">
        Thank you for choosing <strong className="text-charcoal font-semibold">AUREVAA JEWELS</strong>. Your order has been successfully confirmed and is currently being packaged in sealed tamper-evident royal drawers.
      </p>

      {/* Bill summary details box */}
      <div className="bg-white border border-soft-beige rounded-3xl p-6 md:p-8 text-left shadow-sm space-y-6 mb-10">
        <h3 className="font-serif font-bold text-lg text-charcoal border-b border-soft-beige pb-3">Transaction Summary</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-500">
          <div>
            <p>Order Number: <strong className="text-charcoal font-semibold">{activeOrder.id}</strong></p>
            <p className="mt-1">Order Date: <strong className="text-charcoal font-semibold">{activeOrder.date}</strong></p>
            <p className="mt-1">Estimated Delivery: <strong className="text-emerald-700 font-bold">{activeOrder.estimatedDeliveryDate}</strong></p>
          </div>
          <div>
            <p>Payment Method: <strong className="text-charcoal font-semibold">{activeOrder.paymentMethod}</strong></p>
            <p className="mt-1">Payment Status: <strong className="text-emerald-600 font-semibold uppercase">✓ Completed & Cleared</strong></p>
            <p className="mt-1">Shipment Transit: <strong className="text-charcoal font-semibold">Fully Insured Air Freight</strong></p>
          </div>
        </div>

        {/* Address summary block */}
        <div className="border-t border-soft-beige pt-4 text-xs">
          <p className="font-bold text-charcoal mb-1">Shipping Destination:</p>
          <p className="text-gray-500 font-light leading-relaxed">
            {activeOrder.shippingAddress.fullName} — {activeOrder.shippingAddress.mobileNumber}<br />
            {activeOrder.shippingAddress.addressLine1}, {activeOrder.shippingAddress.addressLine2 && `${activeOrder.shippingAddress.addressLine2}, `}
            {activeOrder.shippingAddress.city}, {activeOrder.shippingAddress.state} — {activeOrder.shippingAddress.pinCode}<br />
            Type: {activeOrder.shippingAddress.addressType} {activeOrder.shippingAddress.landmark && `(Landmark: ${activeOrder.shippingAddress.landmark})`}
          </p>
        </div>

        {/* Product details summary list */}
        <div className="border-t border-soft-beige pt-4 space-y-3 text-xs">
          <p className="font-bold text-charcoal mb-2">Purchased Creations:</p>
          {activeOrder.items.map((item) => (
            <div key={item.id} className="flex justify-between items-center text-gray-600">
              <div className="flex items-center gap-3">
                <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-10 object-cover rounded-lg border border-soft-beige" />
                <div>
                  <p className="font-serif font-bold text-charcoal">{item.product.name}</p>
                  <p className="text-[10px] text-gray-400 font-sans mt-0.5">Gold: {item.selectedPurity} | Color: {item.selectedColor} | Qty: {item.quantity}</p>
                </div>
              </div>
              <span className="font-bold text-charcoal">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>

        {/* Total math pricing summary */}
        <div className="border-t border-soft-beige pt-4 flex flex-col items-end text-xs space-y-1.5 text-gray-500">
          <div>Subtotal: <strong className="text-charcoal font-semibold">₹{activeOrder.subtotal.toLocaleString('en-IN')}</strong></div>
          {activeOrder.discount > 0 && <div className="text-emerald-700">Applied Discount savings: <strong className="font-bold">- ₹{activeOrder.discount.toLocaleString('en-IN')}</strong></div>}
          <div>Shipping & Transit Insurance: <strong className="text-emerald-600 font-bold">FREE</strong></div>
          <div>Government 3% GST: <strong className="text-charcoal font-semibold">₹{activeOrder.tax.toLocaleString('en-IN')}</strong></div>
          <div className="border-t border-soft-beige pt-2 mt-1 text-sm font-bold text-charcoal">
            Total Grand Charged: <span className="text-base text-maroon">₹{activeOrder.grandTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

      </div>

      {/* Confirmation delivery notice info alerts */}
      <div className="bg-ivory border border-gold-mid/20 rounded-2xl p-4 flex items-center gap-3.5 text-xs text-gray-500 max-w-xl mx-auto mb-10 text-left">
        <Truck className="w-8 h-8 text-gold-mid flex-shrink-0" />
        <p className="leading-relaxed">
          An order confirmation with a tracking link and a downloadable tax invoice copy has been dispatched to <strong className="text-charcoal font-semibold">{activeOrder.shippingAddress.emailAddress}</strong> and via SMS to <strong className="text-charcoal font-semibold">{activeOrder.shippingAddress.mobileNumber}</strong>.
        </p>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
        <Link 
          to="/account"
          className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3.5 px-8 rounded-xl transition shadow hover:-translate-y-0.5 inline-flex items-center gap-1.5"
        >
          Track Your Order <ArrowRight className="w-4 h-4" />
        </Link>
        
        <button 
          onClick={handleDownloadInvoice}
          className="bg-white hover:bg-gold-light border border-gold-mid text-gold-dark text-xs uppercase font-bold tracking-widest py-3.5 px-8 rounded-xl transition inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Download className="w-4 h-4" /> Download Invoice
        </button>

        <Link 
          to="/catalogue"
          className="text-xs text-gray-500 hover:text-charcoal hover:underline font-bold"
        >
          Continue Shopping
        </Link>
      </div>

    </div>
  );
};
