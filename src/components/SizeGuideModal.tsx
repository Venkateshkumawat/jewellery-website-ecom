/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Ruler, HelpCircle, CheckCircle2 } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const ringSizes = [
    { size: '6', diameter: '14.2 mm', circumference: '44.8 mm' },
    { size: '7', diameter: '14.6 mm', circumference: '46.0 mm' },
    { size: '8', diameter: '15.0 mm', circumference: '47.2 mm' },
    { size: '9', diameter: '15.4 mm', circumference: '48.4 mm' },
    { size: '10', diameter: '15.8 mm', circumference: '49.6 mm' },
    { size: '11', diameter: '16.2 mm', circumference: '50.9 mm' },
    { size: '12', diameter: '16.6 mm', circumference: '52.1 mm' }
  ];

  return (
    <div className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in font-sans">
      <div className="bg-white rounded-3xl w-full max-w-xl max-h-[85vh] overflow-y-auto relative shadow-2xl border border-soft-beige p-6 md:p-8">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-ivory hover:bg-gold-light border border-soft-beige text-charcoal rounded-full flex items-center justify-center transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Heading */}
        <div className="flex items-center gap-2.5 border-b border-soft-beige pb-3 mb-5">
          <Ruler className="w-6 h-6 text-gold-mid" />
          <div>
            <h3 className="font-serif text-xl font-bold text-charcoal">Jewellery Sizing Guide</h3>
            <p className="text-xs text-gray-500">Find your absolute best ring size fitting in seconds.</p>
          </div>
        </div>

        {/* Interactive Steps */}
        <div className="space-y-4 mb-6 text-xs text-gray-600 bg-ivory p-4 rounded-xl border border-soft-beige/50">
          <h4 className="font-bold text-charcoal flex items-center gap-1.5 text-xs uppercase tracking-wider text-gold-dark">
            <HelpCircle className="w-4 h-4" /> How to Measure at Home
          </h4>
          <ol className="space-y-2 list-decimal list-inside font-light leading-relaxed">
            <li>Wrap a small piece of string or a thin slip of paper around the base of the finger you plan to wear the ring on.</li>
            <li>Use a pen to mark the exact point where the paper overlaps and meets.</li>
            <li>Lay the string/paper flat against a metric ruler and measure the length in millimeters to find the <strong className="text-charcoal font-semibold">Inside Circumference</strong>.</li>
            <li>Consult our conversion table below to find your correct Ring Size. If you fall between sizes, we recommend ordering the larger size.</li>
          </ol>
        </div>

        {/* Conversion Chart */}
        <div className="border border-soft-beige rounded-xl overflow-hidden bg-white">
          <table className="w-full text-left text-xs text-charcoal">
            <thead>
              <tr className="bg-ivory border-b border-soft-beige">
                <th className="p-2.5 font-bold text-gold-dark text-center">Indian Ring Size</th>
                <th className="p-2.5 font-bold text-gray-600 text-center border-l border-soft-beige/60">Inside Diameter (mm)</th>
                <th className="p-2.5 font-bold text-gray-600 text-center border-l border-soft-beige/60">Inside Circumference (mm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-soft-beige/50">
              {ringSizes.map((item) => (
                <tr key={item.size} className="hover:bg-ivory/30">
                  <td className="p-2.5 text-center font-bold text-maroon">{item.size}</td>
                  <td className="p-2.5 text-center border-l border-soft-beige/60">{item.diameter}</td>
                  <td className="p-2.5 text-center border-l border-soft-beige/60">{item.circumference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl p-3 text-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <p className="leading-relaxed">AUREVAA provides standard size customization free of charge within 7 days of purchase. Contact customer care for assistance.</p>
        </div>

      </div>
    </div>
  );
};
