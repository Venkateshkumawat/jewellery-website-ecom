/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User, ShoppingBag, Heart, MapPin, Award, LogOut, ChevronRight, 
  Trash2, Eye, Compass, Truck, Sparkles, ShieldCheck, Clock, CheckCircle2 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const Account: React.FC = () => {
  const { user, signOut, orders, wishlist, products, showToast, isWishlisted, toggleWishlist } = useShop();
  const navigate = useNavigate();

  // Route protection
  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=/account');
    }
  }, [user, navigate]);

  if (!user) return null;

  // Tab: 'profile' | 'orders' | 'wishlist' | 'addresses' | 'loyalty'
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'addresses' | 'loyalty'>('orders');
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<string | null>(null);

  const handleLogout = () => {
    signOut();
    navigate('/');
  };

  // Get wishlist items
  const wishlistItems = products.filter(p => wishlist.includes(p.id));

  // Simulated Track steps
  const trackingSteps = [
    { label: 'Order Confirmed', desc: 'Precious items verified', date: 'July 14', completed: true },
    { label: 'Insured Packaging', desc: 'Atelier tamper-evident sealing', date: 'July 15', completed: true },
    { label: 'Secured Air Freight', desc: 'Guaranteed insured cargo transit', date: 'July 16', completed: false },
    { label: 'Out for Handover', desc: 'Luxe escort delivery', date: 'July 19', completed: false },
    { label: 'Secured Doorstep Signature', desc: 'Government photo verification', date: 'July 20', completed: false }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans animate-fade-in" id="account-dashboard">
      
      {/* Dashboard Grid structure */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left column: Sidebar navigation & Loyalty balance overview */}
        <div className="space-y-6">
          
          {/* User profile brief card */}
          <div className="bg-white border border-soft-beige rounded-3xl p-6 shadow-sm text-center">
            <div className="w-16 h-16 bg-ivory text-gold-mid border border-soft-beige rounded-full flex items-center justify-center mx-auto mb-3.5 shadow-inner">
              <User className="w-8 h-8" />
            </div>
            
            <h3 className="font-serif font-bold text-lg text-charcoal">{user.fullName}</h3>
            <p className="text-[10px] bg-gold-light/40 text-gold-dark font-sans font-bold tracking-widest uppercase py-1 px-3 rounded-full inline-block mt-1.5 border border-gold-mid/10">
              Royal Gold Circle Member
            </p>
            <p className="text-xs text-gray-400 font-light mt-2">{user.email}</p>
          </div>

          {/* Loyalty carats brief box */}
          <div className="bg-charcoal text-ivory rounded-3xl p-5 border border-gray-800 space-y-3 relative overflow-hidden">
            {/* Subtle Gradient background */}
            <div className="absolute inset-0 bg-[radial-gradient(#C6A15B_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
            
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <span className="text-[10px] text-gold-mid font-bold uppercase tracking-wider">AUREVAA CARAT CLUB</span>
                <h4 className="text-2xl font-serif font-bold text-white mt-1">1,250 carats</h4>
              </div>
              <Award className="w-6 h-6 text-gold-mid" />
            </div>
            <p className="relative z-10 text-[10px] text-gray-400 leading-relaxed font-light">
              Equivalent to <span className="font-semibold text-gold-mid">₹1,250</span>. Redeemable on diamond neckpieces, necklaces, and custom bridal requests.
            </p>
          </div>

          {/* Nav Links */}
          <div className="bg-white border border-soft-beige rounded-3xl p-4 shadow-sm space-y-1">
            {[
              { id: 'orders', label: 'Order History', icon: ShoppingBag },
              { id: 'wishlist', label: 'My Royal Wishlist', icon: Heart, count: wishlistItems.length },
              { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
              { id: 'loyalty', label: 'Aurevaa Privilege Club', icon: Award },
              { id: 'profile', label: 'Profile Configurations', icon: User }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => { setActiveTab(tab.id as any); setSelectedTrackingOrder(null); }}
                className={`w-full py-3 px-4 rounded-xl text-xs font-bold font-sans flex items-center justify-between transition-all duration-150 ${activeTab === tab.id ? 'bg-maroon text-ivory shadow' : 'text-gray-500 hover:bg-ivory hover:text-charcoal'}`}
              >
                <div className="flex items-center gap-2.5">
                  <tab.icon className="w-4.5 h-4.5" />
                  <span>{tab.label}</span>
                </div>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-sans font-bold ${activeTab === tab.id ? 'bg-white text-maroon' : 'bg-maroon/5 text-maroon'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}

            <button 
              onClick={handleLogout}
              className="w-full py-3 px-4 rounded-xl text-xs font-bold font-sans text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition"
            >
              <LogOut className="w-4.5 h-4.5" />
              <span>Sign Out Session</span>
            </button>
          </div>

        </div>

        {/* Right column: Tab Content Area */}
        <div className="lg:col-span-3">
          
          {/* TAB: Order History */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="border-b border-soft-beige pb-3">
                <h3 className="font-serif text-xl font-bold text-charcoal">Your Order History</h3>
                <p className="text-xs text-gray-400 mt-1 font-light">Verify transit status and track fully insured doorstep handovers.</p>
              </div>

              {orders.length === 0 ? (
                <div className="bg-white border border-soft-beige rounded-3xl p-16 text-center space-y-4">
                  <div className="w-16 h-16 bg-ivory border border-soft-beige rounded-full flex items-center justify-center text-gold-mid mx-auto">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-charcoal">No Orders Placed Yet</h4>
                    <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1 leading-relaxed">Your order history is empty. Choose from our pristine, fully certified diamond collections to place your first order.</p>
                  </div>
                  <Link to="/catalogue" className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3 px-6 rounded-xl inline-block transition">Browse Designs</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div 
                      key={ord.id}
                      className="bg-white border border-soft-beige rounded-3xl p-5 shadow-sm space-y-4"
                    >
                      {/* Order brief row */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-soft-beige/55 pb-3">
                        <div className="text-xs">
                          <p className="font-bold text-charcoal">ID: {ord.id}</p>
                          <p className="text-[10px] text-gray-400 font-light mt-0.5">Purchased on {ord.date}</p>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-sans font-bold text-maroon bg-maroon/5 px-2.5 py-1 rounded-full">
                            ₹{ord.grandTotal.toLocaleString('en-IN')}
                          </span>
                          <span className="font-sans font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-emerald-100">
                            <Clock className="w-3.5 h-3.5" /> In Transit
                          </span>
                        </div>
                      </div>

                      {/* Items Row */}
                      <div className="space-y-3">
                        {ord.items.map((it) => (
                          <div key={it.id} className="flex gap-3 text-xs">
                            <img src={it.product.images[0]} alt={it.product.name} className="w-12 h-12 object-cover rounded-xl border border-soft-beige flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <h5 className="font-serif font-bold text-charcoal truncate">{it.product.name}</h5>
                              <p className="text-[10px] text-gray-400 mt-0.5 font-sans">Gold: {it.selectedPurity} | Color: {it.selectedColor} | Qty: {it.quantity}</p>
                            </div>
                            <span className="font-semibold text-charcoal">₹{(it.product.price * it.quantity).toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                      </div>

                      {/* Trigger Timeline button */}
                      <div className="pt-3 border-t border-soft-beige/55 flex justify-end gap-2">
                        <button 
                          onClick={() => setSelectedTrackingOrder(selectedTrackingOrder === ord.id ? null : ord.id)}
                          className="bg-ivory hover:bg-gold-light text-gold-dark text-[11px] uppercase tracking-wider font-bold py-2.5 px-4 rounded-xl flex items-center gap-1 transition"
                        >
                          <Truck className="w-4 h-4" /> {selectedTrackingOrder === ord.id ? 'Hide Logistics Map' : 'Track Insured Delivery'}
                        </button>
                      </div>

                      {/* Timeline section if selected */}
                      {selectedTrackingOrder === ord.id && (
                        <div className="bg-ivory/50 border border-gold-mid/10 rounded-2xl p-5 mt-4 space-y-4 animate-fade-in text-xs">
                          <h4 className="font-serif font-bold text-sm text-charcoal flex items-center gap-1.5">
                            <Clock className="w-4.5 h-4.5 text-gold-mid animate-spin" /> Live Fully Insured Transit Map
                          </h4>
                          
                          <div className="relative pl-5 space-y-5 border-l-2 border-gold-mid/30 ml-2.5">
                            {trackingSteps.map((step, idx) => (
                              <div key={idx} className="relative">
                                {/* Dot */}
                                <div className={`absolute -left-[27px] top-0.5 w-3.5 h-3.5 rounded-full border-2 bg-white flex items-center justify-center ${step.completed ? 'border-emerald-600' : 'border-gray-300'}`}>
                                  {step.completed && <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>}
                                </div>
                                
                                <div className="space-y-0.5">
                                  <div className="flex justify-between items-baseline">
                                    <span className={`font-bold ${step.completed ? 'text-charcoal' : 'text-gray-400'}`}>{step.label}</span>
                                    <span className="text-[10px] text-gray-400 font-light">{step.date}</span>
                                  </div>
                                  <p className="text-[11px] text-gray-500 font-light">{step.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="bg-emerald-50 border border-emerald-150 p-3 rounded-xl flex items-center gap-2 text-[11px] text-emerald-800">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            <p><strong>Insured Cargo Guarantee:</strong> Every transit is fully insured for zero buyer risk.</p>
                          </div>
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* TAB: My Royal Wishlist */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <div className="border-b border-soft-beige pb-3 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-xl font-bold text-charcoal">Your Royal Wishlist</h3>
                  <p className="text-xs text-gray-400 mt-1 font-light">Your curated catalog of dream kundan and diamond pieces.</p>
                </div>
                <span className="text-xs font-bold text-maroon bg-maroon/5 px-3 py-1 rounded-full">{wishlistItems.length} items saved</span>
              </div>

              {wishlistItems.length === 0 ? (
                <div className="bg-white border border-soft-beige rounded-3xl p-16 text-center space-y-4">
                  <div className="w-16 h-16 bg-ivory border border-soft-beige rounded-full flex items-center justify-center text-gold-mid mx-auto">
                    <Heart className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-charcoal">Your Wishlist Is Empty</h4>
                    <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1 leading-relaxed">Save your favorites pieces by clicking the heart icons during search or catalogue browsing.</p>
                  </div>
                  <Link to="/catalogue" className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3 px-6 rounded-xl inline-block transition">Browse Pieces</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {wishlistItems.map((p) => (
                    <div key={p.id} className="relative group">
                      <ProductCard 
                        product={p}
                        onQuickView={() => navigate(`/product/${p.id}`)}
                        onCompare={() => showToast(`Added ${p.name} to compare dashboard`, 'success')}
                      />
                      <button 
                        onClick={() => toggleWishlist(p.id)}
                        className="absolute top-4.5 right-4.5 w-8 h-8 bg-white/95 rounded-full flex items-center justify-center text-rose-600 shadow-md border border-gray-100 hover:scale-105 transition"
                        title="Remove Favorite"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* TAB: Saved Addresses */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="border-b border-soft-beige pb-3 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-xl font-bold text-charcoal">Manage Saved Addresses</h3>
                  <p className="text-xs text-gray-400 mt-1 font-light">Review and add delivery coordinates for quick future checkouts.</p>
                </div>
                <button 
                  onClick={() => showToast('New address configuration added (MOCKED)', 'success')}
                  className="bg-charcoal hover:bg-black text-ivory text-xs font-bold px-4 py-2.5 rounded-xl transition"
                >
                  + Add Address
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border-2 border-maroon rounded-3xl p-5 shadow-sm space-y-3 relative">
                  <span className="absolute top-4.5 right-4.5 text-[10px] uppercase font-bold bg-maroon/5 text-maroon py-0.5 px-2.5 rounded-full border border-maroon/10">Default Home</span>
                  <div className="flex items-start gap-2.5 text-xs text-gray-600">
                    <MapPin className="w-5 h-5 text-gold-mid mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-charcoal font-sans text-sm">{user.fullName}</p>
                      <p className="mt-1 font-light leading-relaxed">
                        Royal Villa, Plot 42-B, Ridge Road<br />
                        Near Gateway of India, Malabar Hill<br />
                        Mumbai, Maharashtra — 400006
                      </p>
                      <p className="mt-2 text-gray-400">Mobile: +91 {user.mobileNumber}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-soft-beige rounded-3xl p-5 shadow-sm space-y-3 relative opacity-60">
                  <span className="absolute top-4.5 right-4.5 text-[10px] uppercase font-bold bg-gray-100 text-gray-500 py-0.5 px-2.5 rounded-full">Work</span>
                  <div className="flex items-start gap-2.5 text-xs text-gray-600">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-charcoal font-sans text-sm">{user.fullName}</p>
                      <p className="mt-1 font-light leading-relaxed">
                        Bespoke Tower, Floor 14, BKC Complex<br />
                        Bandra East<br />
                        Mumbai, Maharashtra — 400051
                      </p>
                      <p className="mt-2 text-gray-400">Mobile: +91 {user.mobileNumber}</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB: Aurevaa Privilege Club */}
          {activeTab === 'loyalty' && (
            <div className="space-y-6">
              <div className="border-b border-soft-beige pb-3">
                <h3 className="font-serif text-xl font-bold text-charcoal">Bespoke Aurevaa Privilege Circle</h3>
                <p className="text-xs text-gray-400 mt-1 font-light">Explore elite luxury loyalty benefits crafted exclusively for you.</p>
              </div>

              {/* Privilege Banner card */}
              <div className="bg-gradient-to-r from-charcoal to-black text-ivory rounded-3xl p-6 border border-gray-800 space-y-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#C6A15B_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-15"></div>
                
                <div className="relative z-10 flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] text-gold-mid font-bold uppercase tracking-[0.2em]">MEMBERSHIP STATUS</span>
                    <h4 className="text-2xl font-serif font-bold text-white">Elite Gold Circle Member</h4>
                  </div>
                  <Award className="w-10 h-10 text-gold-mid animate-pulse" />
                </div>

                <div className="relative z-10 grid grid-cols-3 gap-4 text-center pt-4 border-t border-gray-800 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[10px]">CURRENT CARATS</span>
                    <span className="text-gold-mid font-serif font-bold text-lg">1,250 c</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px]">CASH REDEMPTION</span>
                    <span className="text-gold-mid font-serif font-bold text-lg">₹1,250</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px]">SAVINGS LEVEL</span>
                    <span className="text-gold-mid font-serif font-bold text-lg">3% Cashpack</span>
                  </div>
                </div>
              </div>

              {/* How to earn details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-white border border-soft-beige rounded-2xl p-5 space-y-2">
                  <h5 className="font-serif font-bold text-charcoal flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-gold-mid" /> How to Earn Loyalty Points
                  </h5>
                  <p className="text-gray-500 font-light leading-relaxed">
                    Earn 1 loyalty Carat point for every ₹100 spent inside our shop. Points accrue automatically upon government assay confirmation of purchase and never expire.
                  </p>
                </div>

                <div className="bg-white border border-soft-beige rounded-2xl p-5 space-y-2">
                  <h5 className="font-serif font-bold text-charcoal flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-gold-mid" /> Instant Carat Redemption
                  </h5>
                  <p className="text-gray-500 font-light leading-relaxed">
                    Simply request Carat redemptions on checkout pages during future diamond purchases to get immediate flat rate deductions. 1 Carat equals exactly ₹1.
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* TAB: Profile configurations */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="border-b border-soft-beige pb-3">
                <h3 className="font-serif text-xl font-bold text-charcoal">Profile Configurations</h3>
                <p className="text-xs text-gray-400 mt-1 font-light font-sans">Manage your personal credential vaults securely.</p>
              </div>

              <div className="bg-white border border-soft-beige rounded-3xl p-6 shadow-sm space-y-5 text-xs text-gray-600">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">Full Name</label>
                    <input type="text" readOnly value={user.fullName} className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">Primary Mobile Number</label>
                    <input type="text" readOnly value={`+91 ${user.mobileNumber}`} className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none" />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">Registered Email Address</label>
                  <input type="email" readOnly value={user.email} className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none" />
                </div>

                <div className="bg-ivory border border-soft-beige rounded-2xl p-4 text-[11px] leading-relaxed">
                  <p className="font-bold text-charcoal mb-1">Security Disclaimer:</p>
                  <p className="font-light">To change your primary email or verify OTP updates on phone numbers, please contact our support desk directly at <span className="font-bold text-maroon">support@aurevaajewels.com</span> to pass secure identity checks.</p>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
