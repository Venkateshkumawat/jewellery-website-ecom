/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Instagram, Facebook, Youtube, Mail, Phone, Clock, MapPin, 
  ArrowUp, MessageCircle, Send, CheckCircle2
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer: React.FC = () => {
  const { showToast } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      showToast('Thank you for subscribing to AUREVAA Jewels newsletter! Check your inbox for exclusive updates.', 'success');
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-ivory/80 pt-16 pb-8 border-t border-gold-mid/20 font-sans relative" id="website-footer">
      
      {/* Newsletter Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-maroon-dark border border-gold-mid/30 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          {/* Subtle Background Pattern or Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#C6A15B_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="font-serif text-2xl md:text-3xl text-ivory font-bold tracking-wider mb-2">
              Be the First to Discover Our New Collections
            </h3>
            <p className="text-sm text-ivory/70 font-light mb-6">
              Subscribe to receive preview access to limited edition launches, invitations to private trunk shows, and exquisite styling guides.
            </p>

            {subscribed ? (
              <div className="flex items-center justify-center gap-2 text-gold-mid bg-black/20 border border-gold-mid/20 rounded-xl p-4 animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-gold-mid" />
                <span className="text-sm font-semibold text-ivory">Welcome to the inner circle. Your exclusive 10% voucher code is on its way.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch gap-2.5">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gold-mid/60" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your exquisite email address" 
                    className="w-full bg-charcoal border border-gold-mid/30 rounded-xl py-3 pl-12 pr-4 text-sm text-ivory placeholder-gray-400 focus:outline-none focus:border-gold-mid transition"
                  />
                </div>
                <button 
                  type="submit" 
                  className="bg-gold-mid hover:bg-gold-dark text-charcoal font-semibold text-sm px-8 py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  Subscribe <Send className="w-4 h-4" />
                </button>
              </form>
            )}
            
            <p className="text-[10px] text-gray-400 mt-3 font-light">
              By subscribing, you confirm you accept our Privacy Policy. You can unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-white/10 pb-12">
        
        {/* Col 1: About Brand */}
        <div className="lg:col-span-2">
          <h4 className="font-serif text-xl text-ivory tracking-[0.15em] font-semibold mb-4">
            AUREVAA JEWELS
          </h4>
          <p className="text-sm text-ivory/60 font-light leading-relaxed mb-6">
            “Crafted for Moments That Last Forever”<br />
            AUREVAA Jewels designs luxury jewelry that combines timeless modern sophistication with deep-seated Indian heritage, handcrafting pristine diamond and hallmarked gold creations for your lifetime milestones.
          </p>
          <div className="flex items-center gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-ivory hover:bg-gold-mid hover:text-charcoal transition duration-300">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-ivory hover:bg-gold-mid hover:text-charcoal transition duration-300">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-ivory hover:bg-gold-mid hover:text-charcoal transition duration-300">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Shop Links */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-wider text-gold-mid border-b border-white/10 pb-2 mb-4">
            Shop Collections
          </h5>
          <ul className="space-y-2.5 text-sm font-light">
            <li><Link to="/catalogue?category=Rings" className="hover:text-gold-mid transition">Rings & Solitaires</Link></li>
            <li><Link to="/catalogue?category=Earrings" className="hover:text-gold-mid transition">Earrings & Jhumkas</Link></li>
            <li><Link to="/catalogue?category=Necklaces" className="hover:text-gold-mid transition">Chokers & Necklaces</Link></li>
            <li><Link to="/catalogue?category=Bracelets" className="hover:text-gold-mid transition">Bracelets & Cufflinks</Link></li>
            <li><Link to="/catalogue?category=Bridal%20Jewellery" className="hover:text-gold-mid transition">Bridal Heritage Set</Link></li>
            <li><Link to="/catalogue?filter=new" className="hover:text-gold-mid transition">New Arrivals</Link></li>
          </ul>
        </div>

        {/* Col 3: Customer Care */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-wider text-gold-mid border-b border-white/10 pb-2 mb-4">
            Customer Care
          </h5>
          <ul className="space-y-2.5 text-sm font-light">
            <li><Link to="/contact" className="hover:text-gold-mid transition">Contact Us</Link></li>
            <li><Link to="/account" className="hover:text-gold-mid transition">Track Your Order</Link></li>
            <li><Link to="/about" className="hover:text-gold-mid transition">Shipping & Insurance</Link></li>
            <li><Link to="/about" className="hover:text-gold-mid transition">Easy 7-Day Returns</Link></li>
            <li><Link to="/about" className="hover:text-gold-mid transition">Free Lifetime Exchange</Link></li>
            <li><Link to="/about" className="hover:text-gold-mid transition">Jewellery Size Guide</Link></li>
          </ul>
        </div>

        {/* Col 4: Corporate Contact */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-wider text-gold-mid border-b border-white/10 pb-2 mb-4">
            Flagship Atelier
          </h5>
          <ul className="space-y-3.5 text-sm font-light">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gold-mid flex-shrink-0 mt-0.5" />
              <span>Imperial House, 4B, Colaba Causeway, Mumbai, MH - 400001</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold-mid flex-shrink-0" />
              <span>1800-419-4822 (Toll-Free)</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold-mid flex-shrink-0" />
              <span>concierge@aurevaa.com</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-gold-mid flex-shrink-0 mt-0.5" />
              <span>10:00 AM – 8:30 PM IST<br />Open Every Day</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal & Payment Icons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left: Copyright and links */}
        <div className="text-xs text-ivory/50 font-light text-center md:text-left">
          <p>© 2026 AUREVAA JEWELS. All Rights Reserved. Crafted with pristine dedication.</p>
          <div className="flex justify-center md:justify-start gap-4 mt-2">
            <Link to="/about" className="hover:text-gold-mid transition">Privacy Policy</Link>
            <Link to="/about" className="hover:text-gold-mid transition">Terms & Conditions</Link>
            <Link to="/about" className="hover:text-gold-mid transition">Cookie Preference</Link>
          </div>
        </div>

        {/* Right: Certified badges and secure payment icons */}
        <div className="flex flex-wrap justify-center items-center gap-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-mid/80 mr-2">Secure & Certified:</span>
          <div className="bg-white/5 border border-white/10 px-2 py-1 rounded text-[10px] font-bold text-ivory">BIS HALLMARK</div>
          <div className="bg-white/5 border border-white/10 px-2 py-1 rounded text-[10px] font-bold text-ivory">GIA CERTIFIED</div>
          <div className="bg-white/5 border border-white/10 px-2 py-1 rounded text-[10px] font-bold text-ivory">IGI TRUST</div>
          <div className="bg-white/5 border border-white/10 px-2.5 py-1 rounded text-[10px] font-bold text-ivory">VISA / UPI / EMI</div>
        </div>

      </div>

      {/* Back to Top Button */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 bg-gold-mid hover:bg-gold-dark text-charcoal p-3 rounded-full shadow-2xl hover:-translate-y-1 transition duration-300 cursor-pointer"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Floating WhatsApp Support Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noreferrer" 
        className="fixed bottom-6 left-6 z-40 bg-[#25D366] hover:bg-[#128C7E] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition duration-300 flex items-center justify-center cursor-pointer"
        aria-label="Chat on WhatsApp"
        title="Luxury Chat Support"
      >
        <MessageCircle className="w-5.5 h-5.5" />
      </a>

    </footer>
  );
};
