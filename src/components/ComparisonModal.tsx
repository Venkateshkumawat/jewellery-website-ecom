/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Check, ArrowRight, Shield } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: Product | null;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({ isOpen, onClose, initialProduct }) => {
  const { products, addToCart } = useShop();

  if (!isOpen) return null;

  // Let state hold compared products
  const [productA, setProductA] = useState<Product | null>(initialProduct || products[0]);
  const [productB, setProductB] = useState<Product | null>(products[1] || null);

  const handleQuickAdd = (p: Product) => {
    const purity = p.options.goldPurity[0];
    const color = p.options.goldColor[0];
    const size = p.options.ringSize ? p.options.ringSize[1] || '8' : 'N/A';
    addToCart(p, purity, color, size, 1);
  };

  return (
    <div className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in font-sans">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl border border-soft-beige p-6 md:p-8">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-soft-beige pb-4 mb-6">
          <div>
            <h3 className="font-serif text-xl md:text-2xl font-bold text-charcoal">Jewellery Spec Comparison</h3>
            <p className="text-xs text-gray-500">Compare specifications, gold purity, certification standards, and weights.</p>
          </div>
          <button 
            onClick={onClose}
            className="w-9 h-9 bg-ivory hover:bg-gold-light border border-soft-beige text-charcoal rounded-full flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Selection Controls */}
        <div className="grid grid-cols-2 gap-4 md:gap-8 mb-6">
          {/* Select A */}
          <div>
            <label className="text-[10px] uppercase font-bold text-gold-dark tracking-widest block mb-1">Product A</label>
            <select 
              value={productA?.id || ''} 
              onChange={(e) => setProductA(products.find(p => p.id === e.target.value) || null)}
              className="w-full bg-ivory border border-soft-beige rounded-xl p-2.5 text-xs focus:outline-none focus:border-gold-mid text-charcoal"
            >
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.category})</option>
              ))}
            </select>
          </div>

          {/* Select B */}
          <div>
            <label className="text-[10px] uppercase font-bold text-gold-dark tracking-widest block mb-1">Product B</label>
            <select 
              value={productB?.id || ''} 
              onChange={(e) => setProductB(products.find(p => p.id === e.target.value) || null)}
              className="w-full bg-ivory border border-soft-beige rounded-xl p-2.5 text-xs focus:outline-none focus:border-gold-mid text-charcoal"
            >
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.category})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Side-by-side Table */}
        <div className="border border-soft-beige rounded-2xl overflow-hidden shadow-inner bg-white">
          <table className="w-full text-left text-xs text-charcoal border-collapse">
            <thead>
              <tr className="bg-ivory border-b border-soft-beige">
                <th className="p-3 font-semibold text-gold-dark w-1/3">Key Attribute</th>
                <th className="p-3 font-serif font-bold text-charcoal w-1/3 text-center border-l border-soft-beige">
                  {productA?.name}
                </th>
                <th className="p-3 font-serif font-bold text-charcoal w-1/3 text-center border-l border-soft-beige">
                  {productB?.name}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-soft-beige/60">
              
              {/* Product Image row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Preview</td>
                <td className="p-3 text-center border-l border-soft-beige bg-ivory/5">
                  {productA && (
                    <img src={productA.images[0]} alt={productA.name} className="w-20 h-20 object-cover rounded-xl mx-auto border border-soft-beige" />
                  )}
                </td>
                <td className="p-3 text-center border-l border-soft-beige bg-ivory/5">
                  {productB && (
                    <img src={productB.images[0]} alt={productB.name} className="w-20 h-20 object-cover rounded-xl mx-auto border border-soft-beige" />
                  )}
                </td>
              </tr>

              {/* Category row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Category</td>
                <td className="p-3 text-center border-l border-soft-beige">{productA?.category}</td>
                <td className="p-3 text-center border-l border-soft-beige">{productB?.category}</td>
              </tr>

              {/* Price Row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Price</td>
                <td className="p-3 text-center border-l border-soft-beige font-bold text-maroon text-sm">
                  ₹{productA?.price.toLocaleString('en-IN')}
                </td>
                <td className="p-3 text-center border-l border-soft-beige font-bold text-maroon text-sm">
                  ₹{productB?.price.toLocaleString('en-IN')}
                </td>
              </tr>

              {/* Metal Specs row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Metal / Gold Type</td>
                <td className="p-3 text-center border-l border-soft-beige">{productA?.specifications.metal}</td>
                <td className="p-3 text-center border-l border-soft-beige">{productB?.specifications.metal}</td>
              </tr>

              {/* Gold Weight row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Approx Gold Weight</td>
                <td className="p-3 text-center border-l border-soft-beige">{productA?.specifications.goldWeight}</td>
                <td className="p-3 text-center border-l border-soft-beige">{productB?.specifications.goldWeight}</td>
              </tr>

              {/* Diamond specs row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Diamonds</td>
                <td className="p-3 text-center border-l border-soft-beige">
                  {productA?.specifications.diamondWeight !== 'N/A' ? (
                    <div>
                      <p className="font-semibold">{productA?.specifications.diamondWeight}</p>
                      <p className="text-[10px] text-gray-500">{productA?.specifications.diamondColor} Color / {productA?.specifications.diamondClarity} Clarity</p>
                    </div>
                  ) : 'None'}
                </td>
                <td className="p-3 text-center border-l border-soft-beige">
                  {productB?.specifications.diamondWeight !== 'N/A' ? (
                    <div>
                      <p className="font-semibold">{productB?.specifications.diamondWeight}</p>
                      <p className="text-[10px] text-gray-500">{productB?.specifications.diamondColor} Color / {productB?.specifications.diamondClarity} Clarity</p>
                    </div>
                  ) : 'None'}
                </td>
              </tr>

              {/* Certifications row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Certification</td>
                <td className="p-3 text-center border-l border-soft-beige text-emerald-700 font-semibold flex items-center justify-center gap-1">
                  <Shield className="w-3.5 h-3.5" />
                  {productA?.specifications.certification}
                </td>
                <td className="p-3 text-center border-l border-soft-beige text-emerald-700 font-semibold flex items-center justify-center gap-1">
                  <Shield className="w-3.5 h-3.5" />
                  {productB?.specifications.certification}
                </td>
              </tr>

              {/* Options row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Purity Options Available</td>
                <td className="p-3 text-center border-l border-soft-beige text-[11px] text-gray-500">
                  {productA?.options.goldPurity.join(', ')}
                </td>
                <td className="p-3 text-center border-l border-soft-beige text-[11px] text-gray-500">
                  {productB?.options.goldPurity.join(', ')}
                </td>
              </tr>

              {/* Ratings row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Customer Rating</td>
                <td className="p-3 text-center border-l border-soft-beige font-semibold">
                  ★ {productA?.rating} ({productA?.reviewsCount} reviews)
                </td>
                <td className="p-3 text-center border-l border-soft-beige font-semibold">
                  ★ {productB?.rating} ({productB?.reviewsCount} reviews)
                </td>
              </tr>

              {/* Actions row */}
              <tr>
                <td className="p-3 font-semibold bg-ivory/20">Add to shopping bag</td>
                <td className="p-4 text-center border-l border-soft-beige">
                  {productA && (
                    <button 
                      onClick={() => handleQuickAdd(productA)}
                      className="bg-maroon hover:bg-maroon-dark text-ivory text-[10px] font-bold uppercase tracking-wider py-2 px-4 rounded-lg transition shadow"
                    >
                      Quick Add
                    </button>
                  )}
                </td>
                <td className="p-4 text-center border-l border-soft-beige">
                  {productB && (
                    <button 
                      onClick={() => handleQuickAdd(productB)}
                      className="bg-maroon hover:bg-maroon-dark text-ivory text-[10px] font-bold uppercase tracking-wider py-2 px-4 rounded-lg transition shadow"
                    >
                      Quick Add
                    </button>
                  )}
                </td>
              </tr>

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
