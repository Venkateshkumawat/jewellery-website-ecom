/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Award, ShieldCheck, HeartHandshake, Eye } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 font-sans space-y-12 animate-fade-in" id="about-brand-view">
      
      {/* Brand Backstory */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block">The Royal Legacy</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">AUREVAA JEWELS</h2>
        <p className="text-sm text-gray-500 font-light leading-relaxed">
          Established in Mumbai's historical Colaba causeway, <strong className="text-charcoal font-semibold">AUREVAA JEWELS</strong> was founded on a simple, uncompromising vision: to design luxury jewellery that marries modern high-society aesthetics with deep-seated Indian artisanal heritage.
        </p>
      </section>

      {/* Philosophy Splits */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-ivory rounded-3xl p-6 sm:p-10 border border-soft-beige">
        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-bold text-charcoal">Every Carat Tells a Story</h3>
          <p className="text-xs text-gray-600 font-light leading-relaxed">
            Inside our private Mumbai ateliers, we collaborate exclusively with seventh-generation master goldsmiths and certified gemologists. By combining centuries-old royal filigree, meenakari, and kundan techniques with modern computerized micro-pave stone settings, we craft high-luxury pieces that remain flawless for generations.
          </p>
          <div className="flex items-center gap-3.5 text-xs text-gold-dark font-bold font-sans">
            <span className="flex items-center gap-1"><Sparkles className="w-4 h-4" /> GIA & IGI Solitaires</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> 22kt Government Assay</span>
          </div>
        </div>
        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow">
          <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800" alt="Atelier Craftsman" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* Badges Grid */}
      <section className="space-y-6">
        <div className="text-center">
          <h3 className="font-serif text-2xl font-bold text-charcoal">Our Uncompromising Pledges</h3>
          <p className="text-xs text-gray-400 mt-1">Trust is our primary diamond clarity metric.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Award, title: 'BIS Purity Guarantee', desc: 'All gold pieces are strictly 18K or 22K Government hallmarked and laser assayed.' },
            { icon: ShieldCheck, title: 'Ethical Solitaires', desc: '100% of our diamonds are ethically sourced, conforming to Kimberley Process rules.' },
            { icon: HeartHandshake, title: 'Transparent Trade', desc: 'We promise standard gold-value exchange valuations with zero hidden melt-weight subtractions.' },
            { icon: Eye, title: 'Prismatic Inspection', desc: 'Every jewelry box passes an intense ten-point micro-scope inspection before departure.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-soft-beige rounded-2xl p-5 shadow-sm space-y-2.5">
              <div className="w-10 h-10 bg-ivory rounded-xl flex items-center justify-center text-gold-mid">
                <item.icon className="w-5.5 h-5.5" />
              </div>
              <h4 className="font-serif font-bold text-sm text-charcoal">{item.title}</h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
