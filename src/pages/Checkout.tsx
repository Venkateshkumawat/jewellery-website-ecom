/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, ArrowRight, ArrowLeft, Check, MapPin, 
  Truck, CreditCard, Lock, Sparkles, Loader2, Info
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ShippingAddress, ShippingMethod } from '../types';
import { SHIPPING_METHODS } from '../data';

export const Checkout: React.FC = () => {
  const { cart, user, signUp, signIn, placeOrder, couponDiscount } = useShop();
  const navigate = useNavigate();

  // Redirect to cart if empty
  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  if (cart.length === 0) return null;

  // Active steps: 1 (Auth), 2 (Address), 3 (Shipping), 4 (Payment)
  const [currentStep, setCurrentStep] = useState(user ? 2 : 1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Billing calculation
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Step 1: Login/Sign-up State
  const [isSignUp, setIsSignUp] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authPass, setAuthPass] = useState('');

  // Step 2: Address state
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: user?.fullName || '',
    mobileNumber: user?.mobileNumber || '',
    emailAddress: user?.email || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pinCode: '',
    landmark: '',
    addressType: 'Home'
  });

  // Step 3: Shipping state
  const [selectedMethod, setSelectedMethod] = useState<ShippingMethod>(SHIPPING_METHODS[0]);

  // Step 4: Payment state
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [isUpiVerified, setIsUpiVerified] = useState(false);

  // Auto populate email/name if logged in
  useEffect(() => {
    if (user) {
      setAddress(prev => ({
        ...prev,
        fullName: user.fullName,
        mobileNumber: user.mobileNumber,
        emailAddress: user.email
      }));
      if (currentStep === 1) setCurrentStep(2);
    }
  }, [user, currentStep]);

  // Handle Authentication submit
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      if (authName && authEmail && authPhone && authPass) {
        signUp(authName, authEmail, authPhone, authPass);
        setCurrentStep(2);
      }
    } else {
      if (authEmail && authPass) {
        signIn(authEmail, authPass);
        setCurrentStep(2);
      }
    }
  };

  const handleGuestCheckout = () => {
    // Mock temporary guest session
    signUp('Guest Shopper', 'guest@aurevaa.com', '9999999999', 'guestPass');
    setCurrentStep(2);
  };

  // Address submit
  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (address.fullName && address.mobileNumber && address.addressLine1 && address.city && address.state && address.pinCode) {
      setCurrentStep(3);
    }
  };

  // Shipping submit
  const handleShippingSubmit = () => {
    setCurrentStep(4);
  };

  // Payment submit
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate inputs based on payment option
    if (paymentMethod === 'card') {
      if (!cardHolder || !cardNumber || !cardExpiry || !cardCvv) return;
    } else if (paymentMethod === 'upi') {
      if (!upiId) return;
    }

    // Trigger mock loading processing state
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const order = placeOrder(address, selectedMethod, paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'upi' ? `UPI (${upiId})` : 'Cash on Delivery');
      if (order) {
        navigate(`/confirmation?orderId=${order.id}`);
      }
    }, 2800);
  };

  // Dynamic calculations
  const tax = Math.round(subtotal * 0.03);
  const totalAmount = subtotal - couponDiscount + selectedMethod.price + tax;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" id="checkout-root">
      
      {/* Checkout Progress Stepper */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider relative">
          
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-soft-beige -translate-y-1/2 z-0"></div>
          
          {[
            { step: 1, label: 'Sign In' },
            { step: 2, label: 'Delivery' },
            { step: 3, label: 'Shipping' },
            { step: 4, label: 'Payment' }
          ].map((item) => (
            <div key={item.step} className="flex flex-col items-center gap-2 relative z-10">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                currentStep > item.step 
                  ? 'bg-emerald-600 text-white shadow' 
                  : currentStep === item.step 
                  ? 'bg-maroon text-ivory ring-4 ring-gold-light/60 scale-110 shadow-md' 
                  : 'bg-white border-2 border-soft-beige text-gray-400'
              }`}>
                {currentStep > item.step ? <Check className="w-4 h-4" /> : item.step}
              </div>
              <span className={`text-[10px] font-bold ${currentStep === item.step ? 'text-charcoal' : 'text-gray-400'}`}>
                {item.label}
              </span>
            </div>
          ))}

        </div>
      </div>

      {/* Main Layout Splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Form Wizards */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Step 1: Authentication */}
          {currentStep === 1 && (
            <div className="bg-white border border-soft-beige rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="font-serif text-xl font-bold text-charcoal mb-4">Secure Shopping Sign In</h3>
              
              <div className="flex bg-ivory rounded-xl p-1 mb-6">
                <button 
                  onClick={() => setIsSignUp(false)}
                  className={`flex-1 py-2 text-xs uppercase font-bold tracking-wider rounded-lg transition ${!isSignUp ? 'bg-white text-charcoal shadow-sm' : 'text-gray-400'}`}
                >
                  Sign In
                </button>
                <button 
                  onClick={() => setIsSignUp(true)}
                  className={`flex-1 py-2 text-xs uppercase font-bold tracking-wider rounded-lg transition ${isSignUp ? 'bg-white text-charcoal shadow-sm' : 'text-gray-400'}`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {isSignUp && (
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder="Ananya Sharma"
                      className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                    />
                  </div>
                )}

                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                  />
                </div>

                {isSignUp && (
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Mobile Number</label>
                    <input 
                      type="tel" 
                      required
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                      placeholder="9876543210"
                      className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                    />
                  </div>
                )}

                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Password</label>
                  <input 
                    type="password" 
                    required
                    value={authPass}
                    onChange={(e) => setAuthPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                  />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <button 
                    type="submit"
                    className="flex-1 bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3.5 rounded-xl transition shadow"
                  >
                    {isSignUp ? 'Create Account & Continue' : 'Sign In & Continue'}
                  </button>
                  <button 
                    type="button"
                    onClick={handleGuestCheckout}
                    className="flex-1 bg-white border border-soft-beige hover:border-gold-mid text-charcoal text-xs uppercase font-bold tracking-widest py-3.5 rounded-xl transition"
                  >
                    Checkout as Guest
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Delivery Address Form */}
          {currentStep === 2 && (
            <div className="bg-white border border-soft-beige rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-xl font-bold text-charcoal flex items-center gap-2">
                  <MapPin className="w-5.5 h-5.5 text-gold-mid" /> Ship-to Address
                </h3>
                <span className="text-xs text-gray-400">Step 2 of 4</span>
              </div>

              <form onSubmit={handleAddressSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      placeholder="Ananya Sharma"
                      className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Mobile Number</label>
                    <input 
                      type="tel" 
                      required
                      value={address.mobileNumber}
                      onChange={(e) => setAddress({ ...address, mobileNumber: e.target.value })}
                      placeholder="9876543210"
                      className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={address.emailAddress}
                    onChange={(e) => setAddress({ ...address, emailAddress: e.target.value })}
                    placeholder="ananya@example.com"
                    className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Address Line 1</label>
                  <input 
                    type="text" 
                    required
                    value={address.addressLine1}
                    onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })}
                    placeholder="Flat No, Wing, Building Name"
                    className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Address Line 2 (Optional)</label>
                  <input 
                    type="text" 
                    value={address.addressLine2}
                    onChange={(e) => setAddress({ ...address, addressLine2: e.target.value })}
                    placeholder="Street name, Area, Colony"
                    className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">City</label>
                    <input 
                      type="text" 
                      required
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      placeholder="Mumbai"
                      className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                    />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">State</label>
                    <input 
                      type="text" 
                      required
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                      placeholder="Maharashtra"
                      className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                    />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">PIN Code</label>
                    <input 
                      type="text" 
                      required
                      maxLength={6}
                      value={address.pinCode}
                      onChange={(e) => setAddress({ ...address, pinCode: e.target.value.replace(/\D/g, '') })}
                      placeholder="400001"
                      className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                    />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Address Type</label>
                    <select 
                      value={address.addressType}
                      onChange={(e) => setAddress({ ...address, addressType: e.target.value as any })}
                      className="w-full bg-ivory border border-soft-beige rounded-xl p-2.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans cursor-pointer"
                    >
                      <option value="Home">Home</option>
                      <option value="Work">Work</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Landmark (Optional)</label>
                  <input 
                    type="text" 
                    value={address.landmark}
                    onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
                    placeholder="Near Gateway of India"
                    className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                  />
                </div>

                <div className="pt-4 flex justify-between gap-4">
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(1)}
                    className="flex items-center gap-1 text-xs text-gray-500 font-bold hover:underline"
                  >
                    <ArrowLeft className="w-4 h-4" /> Go Back
                  </button>
                  <button 
                    type="submit"
                    className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3 px-6 rounded-xl transition shadow"
                  >
                    Continue to Shipping
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 3: Shipping Methods Selection */}
          {currentStep === 3 && (
            <div className="bg-white border border-soft-beige rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-xl font-bold text-charcoal flex items-center gap-2">
                  <Truck className="w-5.5 h-5.5 text-gold-mid" /> Shipping Method
                </h3>
                <span className="text-xs text-gray-400">Step 3 of 4</span>
              </div>

              <div className="space-y-3.5 mb-6">
                {SHIPPING_METHODS.map((method) => (
                  <label 
                    key={method.id}
                    className={`border rounded-2xl p-4 flex items-center justify-between cursor-pointer transition ${selectedMethod.id === method.id ? 'border-maroon bg-ivory/50 ring-2 ring-gold-light/40 shadow-sm' : 'border-soft-beige hover:border-gold-mid bg-white'}`}
                  >
                    <div className="flex items-start gap-3">
                      <input 
                        type="radio" 
                        name="shipping-method"
                        checked={selectedMethod.id === method.id}
                        onChange={() => setSelectedMethod(method)}
                        className="accent-maroon w-4.5 h-4.5 mt-0.5" 
                      />
                      <div>
                        <p className="text-sm font-bold text-charcoal font-sans">{method.name}</p>
                        <p className="text-xs text-gray-500 font-light mt-0.5">{method.description}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-maroon">
                      {method.price === 0 ? 'FREE' : `+ ₹${method.price}`}
                    </span>
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-between gap-4">
                <button 
                  type="button" 
                  onClick={() => setCurrentStep(2)}
                  className="flex items-center gap-1 text-xs text-gray-500 font-bold hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" /> Go Back
                </button>
                <button 
                  type="button"
                  onClick={handleShippingSubmit}
                  className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3 px-6 rounded-xl transition shadow"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Payment Inputs */}
          {currentStep === 4 && (
            <div className="bg-white border border-soft-beige rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-xl font-bold text-charcoal flex items-center gap-2">
                  <CreditCard className="w-5.5 h-5.5 text-gold-mid" /> Secure Payment
                </h3>
                <span className="text-xs text-gray-400">Step 4 of 4</span>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                
                {/* Payment Option Tabs */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  {[
                    { id: 'card', label: 'Credit/Debit Card' },
                    { id: 'upi', label: 'UPI / GPay' },
                    { id: 'cod', label: 'Cash On Delivery' }
                  ].map(opt => (
                    <button 
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`border rounded-xl p-3 text-center font-bold font-sans transition-all duration-200 ${paymentMethod === opt.id ? 'border-maroon bg-maroon text-ivory shadow' : 'border-soft-beige hover:border-gold-mid bg-white text-gray-500'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Tab: Card details */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4 animate-fade-in">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Cardholder Name</label>
                      <input 
                        type="text" 
                        required
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        placeholder="Ananya Sharma"
                        className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Card Number</label>
                      <input 
                        type="text" 
                        required
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                        placeholder="4321 5678 9012 3456"
                        className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Expiry Date</label>
                        <input 
                          type="text" 
                          required
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value.replace(/\D/g, '').replace(/(.{2})/, '$1/'))}
                          placeholder="MM/YY"
                          className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">CVV Code</label>
                        <input 
                          type="password" 
                          required
                          maxLength={3}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          placeholder="•••"
                          className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab: UPI */}
                {paymentMethod === 'upi' && (
                  <div className="space-y-4 animate-fade-in">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Enter UPI VPA ID</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          required
                          value={upiId}
                          onChange={(e) => { setUpiId(e.target.value); setIsUpiVerified(false); }}
                          placeholder="ananya@okaxis"
                          className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans flex-1"
                        />
                        <button 
                          type="button"
                          onClick={() => upiId.includes('@') ? setIsUpiVerified(true) : null}
                          className="bg-charcoal hover:bg-black text-ivory text-xs font-bold px-4 rounded-xl transition"
                        >
                          Verify ID
                        </button>
                      </div>
                      {isUpiVerified && (
                        <p className="text-xs text-emerald-700 font-semibold mt-1">✓ Verified successfully. Name: ANANYA SHARMA</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Tab: COD */}
                {paymentMethod === 'cod' && (
                  <div className="bg-ivory border border-soft-beige rounded-2xl p-4 text-xs text-gray-500 space-y-2 animate-fade-in">
                    <p className="font-bold text-charcoal">✓ Cash On Delivery Policy</p>
                    <p className="font-light">Our representatives will verify the order via telephone prior to dispatch. Doorstep verification with photo-identity may be requested for heavy jewellery boxes above ₹50,000.</p>
                  </div>
                )}

                {/* Encryption disclaimer */}
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-3 flex items-center gap-2 text-[11px] text-emerald-900">
                  <Lock className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <p className="font-medium">128-bit Bank-level Encryption. Your payment data is never stored on our servers.</p>
                </div>

                {/* Action buttons */}
                <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(3)}
                    className="flex items-center gap-1 text-xs text-gray-500 font-bold hover:underline"
                  >
                    <ArrowLeft className="w-4 h-4" /> Go Back
                  </button>

                  <button 
                    type="submit"
                    disabled={isProcessing}
                    className="w-full sm:w-auto bg-maroon hover:bg-maroon-dark text-ivory font-bold text-xs tracking-widest uppercase py-4 px-8 rounded-xl transition shadow flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-gold-mid" /> Processing secure payment...
                      </>
                    ) : (
                      `PAY SECURELY ₹${totalAmount.toLocaleString('en-IN')}`
                    )}
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>

        {/* Right Column: Order Summary side view */}
        <div className="bg-white border border-soft-beige rounded-3xl p-5 shadow-sm h-fit space-y-4">
          <h4 className="font-serif font-bold text-base text-charcoal border-b border-soft-beige pb-3">Your Order Summary</h4>
          
          {/* Products summary checklist */}
          <div className="space-y-3.5 max-h-60 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-2.5 text-xs">
                <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-10 object-cover rounded-lg border border-soft-beige flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-serif font-bold text-charcoal truncate">{item.product.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Qty: {item.quantity} | {item.selectedPurity} | {item.selectedColor}</p>
                </div>
                <span className="font-semibold text-charcoal">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-soft-beige pt-3 space-y-2 text-xs text-gray-500">
            <div className="flex justify-between">
              <span>Bag Subtotal:</span>
              <span className="font-semibold text-charcoal">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Coupon Discount:</span>
                <span>- ₹{couponDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Transit Insurance ({selectedMethod.name}):</span>
              <span className="font-bold text-emerald-600">{selectedMethod.price === 0 ? 'FREE' : `+ ₹${selectedMethod.price}`}</span>
            </div>
            <div className="flex justify-between">
              <span>Government 3% GST:</span>
              <span className="font-semibold text-charcoal">₹{tax.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="border-t border-soft-beige pt-3.5 flex justify-between items-baseline font-bold text-charcoal">
            <span>Grand Total:</span>
            <span className="text-lg text-maroon font-sans">
              ₹{totalAmount.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
