/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Contact: React.FC = () => {
  const { showToast } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && msg) {
      setSubmitted(true);
      showToast('Thank you! Your boutique enquiry has been transmitted successfully. A luxury consultant will call you shortly.', 'success');
      setName('');
      setEmail('');
      setMsg('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 font-sans animate-fade-in" id="contact-page-root">
      
      {/* Title */}
      <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block">Atelier Concierge</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">Connect with Aurevaa</h2>
        <p className="text-sm text-gray-500 font-light leading-relaxed">
          Plan a private viewing at our Colaba flagship boutique, request custom diamond configurations, or talk to an on-demand virtual concierge gemologist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Info panels */}
        <div className="lg:col-span-1 space-y-4">
          
          <div className="bg-white border border-soft-beige rounded-2xl p-5 shadow-sm space-y-4">
            <h4 className="font-serif font-bold text-base text-charcoal border-b border-soft-beige pb-2 mb-2">Boutique Coordinates</h4>
            
            <div className="flex items-start gap-3 text-xs text-gray-600">
              <MapPin className="w-5 h-5 text-gold-mid mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-charcoal">Mumbai Flagship Atelier</p>
                <p className="font-light mt-0.5 leading-relaxed">Imperial House, 4B, Colaba Causeway, Mumbai, MH - 400001</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-gray-600">
              <Phone className="w-5 h-5 text-gold-mid flex-shrink-0" />
              <div>
                <p className="font-bold text-charcoal">Phone Concierge</p>
                <p className="font-light mt-0.5">1800-419-4822 (Toll-free)</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-gray-600">
              <Mail className="w-5 h-5 text-gold-mid flex-shrink-0" />
              <div>
                <p className="font-bold text-charcoal">Email Desk</p>
                <p className="font-light mt-0.5">concierge@aurevaa.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs text-gray-600">
              <Clock className="w-5 h-5 text-gold-mid mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-charcoal">Operating Hours</p>
                <p className="font-light mt-0.5 leading-relaxed">10:00 AM – 8:30 PM IST<br />Open Every Day (including Sundays)</p>
              </div>
            </div>
          </div>

          <div className="bg-charcoal text-ivory rounded-2xl p-5 border border-gray-800 space-y-2.5">
            <h5 className="font-serif font-bold text-gold-mid text-sm flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-gold-mid" /> Virtual Bridal Dressing
            </h5>
            <p className="text-[11px] text-gray-400 font-light leading-relaxed">
              Plan a high-definition video call session with our custom bridal curators. We will stream custom-rendered 3D previews of your chokers, necklaces, and bangles on request.
            </p>
          </div>

        </div>

        {/* Right column: enquiry form */}
        <div className="lg:col-span-2 bg-white border border-soft-beige rounded-3xl p-6 md:p-8 shadow-sm">
          <h4 className="font-serif font-bold text-xl text-charcoal mb-4">Send a Boutique Enquiry</h4>
          
          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-150 rounded-2xl p-8 text-center space-y-4 animate-fade-in">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <div className="space-y-1">
                <h5 className="font-serif text-lg font-bold text-emerald-900">Enquiry Received Successfully</h5>
                <p className="text-xs text-emerald-700 max-w-sm mx-auto font-light leading-relaxed">
                  Your luxury request has been logged inside our flagship client directory. A boutique director will reach out via mobile within 3 hours.
                </p>
              </div>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-xs uppercase font-bold text-emerald-800 hover:underline"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">Your Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">Your Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">Primary Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="9876543210"
                  className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">Brief Enquiry Description</label>
                <textarea 
                  rows={4}
                  required
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Tell us what you are looking for (e.g., kundan wedding chokers, certified diamond rings, or custom designs...)"
                  className="w-full bg-ivory border border-soft-beige rounded-xl py-2.5 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid font-sans resize-none"
                ></textarea>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3.5 px-8 rounded-xl transition shadow flex items-center justify-center gap-1.5"
                >
                  TRANSMIT REQUEST <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

        </div>

      </div>

    </div>
  );
};
