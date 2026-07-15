/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Star, Heart, ShoppingBag, ChevronRight, CheckCircle2, ShieldCheck, 
  Sparkles, RefreshCw, Truck, MapPin, Ruler, FileText, HeartHandshake, Eye
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';

interface ProductDetailsProps {
  onOpenSizeGuide: () => void;
  onQuickView: (product: Product) => void;
  onCompare: (product: Product) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ 
  onOpenSizeGuide,
  onQuickView,
  onCompare
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isWishlisted, addToRecentlyViewed, recentlyViewed } = useShop();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h3 className="font-serif text-2xl font-bold text-charcoal">Jewellery Item Not Found</h3>
        <p className="text-sm text-gray-500">The product you are trying to view does not exist or has been retired.</p>
        <Link to="/catalogue" className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold py-3 px-6 rounded-xl inline-block transition">Browse Collection</Link>
      </div>
    );
  }

  // Active States
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedPurity, setSelectedPurity] = useState(product.options.goldPurity[0]);
  const [selectedColor, setSelectedColor] = useState(product.options.goldColor[0]);
  const [selectedSize, setSelectedSize] = useState(product.options.ringSize ? product.options.ringSize[1] || '8' : 'N/A');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'diamond' | 'care' | 'shipping'>('details');
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<string | null>(null);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});

  // When id changes, reset configuration
  useEffect(() => {
    setActiveImage(product.images[0]);
    setSelectedPurity(product.options.goldPurity[0]);
    setSelectedColor(product.options.goldColor[0]);
    setSelectedSize(product.options.ringSize ? product.options.ringSize[1] || '8' : 'N/A');
    setQuantity(1);
    setPincode('');
    setPincodeResult(null);
    setActiveTab('details');
    
    // Add to recently viewed
    addToRecentlyViewed(product.id);
  }, [id, product, addToRecentlyViewed]);

  const handleAddToCart = () => {
    addToCart(product, selectedPurity, selectedColor, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedPurity, selectedColor, selectedSize, quantity);
    navigate('/cart');
  };

  // Calculate delivery date (today + 6 days)
  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode.trim())) {
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 6);
      const formattedDate = deliveryDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
      });
      setPincodeResult(`Delivery available by ${formattedDate}. Free insured shipping.`);
    } else {
      setPincodeResult('Please enter a valid 6-digit PIN code.');
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(1.8)',
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transform: 'scale(1)', transformOrigin: 'center' });
  };

  // Get related products (same category, excluding current)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Get recently viewed products
  const recentProducts = recentlyViewed
    .map(rId => products.find(p => p.id === rId))
    .filter((p): p is Product => p !== undefined && p.id !== product.id)
    .slice(0, 4);

  const isFav = isWishlisted(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" id="product-detail-view">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-8 font-light">
        <Link to="/" className="hover:text-gold-mid">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/catalogue" className="hover:text-gold-mid">Jewellery</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/catalogue?category=${product.category}`} className="hover:text-gold-mid">{product.category}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-charcoal font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        
        {/* Left column: Image Gallery & Zoom Stage */}
        <div className="space-y-4">
          <div 
            className="bg-white border border-soft-beige rounded-3xl overflow-hidden relative cursor-zoom-in aspect-square flex items-center justify-center shadow-sm"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img 
              src={activeImage} 
              alt={product.name} 
              style={zoomStyle}
              className="w-full h-full object-cover transition-transform duration-100" 
            />
            
            <div className="absolute bottom-3 right-3 bg-charcoal/40 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full pointer-events-none">
              Hover to Zoom
            </div>
          </div>

          {/* Thumbnail row */}
          <div className="grid grid-cols-4 gap-3.5">
            {product.images.map((img, index) => (
              <button 
                key={index}
                onClick={() => setActiveImage(img)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 bg-white p-1 transition-all ${activeImage === img ? 'border-gold-mid shadow-md' : 'border-soft-beige hover:border-gold-mid'}`}
              >
                <img src={img} alt={`Gallery ${index}`} className="w-full h-full object-cover rounded-xl" />
              </button>
            ))}
          </div>
        </div>

        {/* Right column: Configurator, Specifications, Options */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Category */}
            <span className="text-xs text-gold-dark font-sans font-bold tracking-[0.2em] uppercase block mb-1">
              {product.category}
            </span>

            {/* Product Title */}
            <h2 className="font-serif text-3xl font-bold text-charcoal tracking-wide mb-3">
              {product.name}
            </h2>

            {/* Ratings & reviews */}
            <div className="flex items-center gap-1.5 mb-5">
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-current text-amber-500" />
                ))}
              </div>
              <span className="text-sm font-sans font-semibold text-charcoal">{product.rating}</span>
              <span className="text-xs font-sans text-gray-400">({product.reviewsCount} certified buyer reviews)</span>
            </div>

            {/* Price Box */}
            <div className="bg-ivory border border-soft-beige rounded-2xl p-5 mb-6">
              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-sans font-bold text-charcoal">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-sm font-sans text-gray-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {product.discount && (
                  <span className="text-sm font-sans text-maroon font-bold bg-maroon/10 px-3 py-1 rounded-full">
                    {product.discount}% OFF
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400 font-light mt-1.5">Inclusive of all taxes. Free fully insured home delivery.</p>
            </div>

            {/* Options configuration block */}
            <div className="space-y-5 mb-6">
              
              {/* Gold Purity */}
              <div>
                <label className="text-xs uppercase font-bold text-gray-500 tracking-wider block mb-2">
                  Select Gold Purity: <span className="text-charcoal">{selectedPurity}</span>
                </label>
                <div className="flex gap-2">
                  {product.options.goldPurity.map((pur) => (
                    <button 
                      key={pur}
                      onClick={() => setSelectedPurity(pur)}
                      className={`border rounded-lg px-4 py-2 text-xs font-semibold font-sans transition-all duration-200 ${selectedPurity === pur ? 'border-maroon bg-maroon text-ivory shadow-md' : 'border-soft-beige hover:border-gold-mid bg-white text-charcoal'}`}
                    >
                      {pur}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gold Color */}
              <div>
                <label className="text-xs uppercase font-bold text-gray-500 tracking-wider block mb-2">
                  Select Gold Color: <span className="text-charcoal">{selectedColor}</span>
                </label>
                <div className="flex gap-2.5">
                  {product.options.goldColor.map((col) => (
                    <button 
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`border rounded-xl px-4 py-2.5 text-xs font-semibold font-sans flex items-center gap-1.5 transition-all duration-200 ${selectedColor === col ? 'border-gold-mid bg-gold-light/40 text-gold-dark shadow-sm' : 'border-soft-beige hover:border-gold-mid bg-white text-charcoal'}`}
                    >
                      <span className={`w-4 h-4 rounded-full border border-gray-300 ${col === 'Yellow Gold' ? 'bg-amber-400' : col === 'Rose Gold' ? 'bg-rose-300' : 'bg-gray-100'}`}></span>
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ring Size Selection */}
              {product.options.ringSize && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs uppercase font-bold text-gray-500 tracking-wider">
                      Select Ring Size (India): <span className="text-charcoal font-semibold">{selectedSize}</span>
                    </label>
                    <button 
                      onClick={onOpenSizeGuide}
                      className="text-xs text-gold-dark hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Ruler className="w-3.5 h-3.5" /> Find Your Ring Size
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.options.ringSize.map((sz) => (
                      <button 
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`w-10 h-10 border rounded-xl flex items-center justify-center text-xs font-sans font-bold transition-all duration-200 ${selectedSize === sz ? 'border-maroon bg-maroon text-ivory shadow-md' : 'border-soft-beige hover:border-gold-mid bg-white text-charcoal'}`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity picker */}
              <div>
                <label className="text-xs uppercase font-bold text-gray-500 tracking-wider block mb-2">Quantity</label>
                <div className="flex items-center gap-1 border border-soft-beige rounded-xl w-36 bg-white overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 py-2 text-center text-gray-500 hover:bg-ivory hover:text-charcoal transition font-bold"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center text-sm font-sans font-bold text-charcoal">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 py-2 text-center text-gray-500 hover:bg-ivory hover:text-charcoal transition font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Delivery availability pincode block */}
            <div className="bg-ivory border border-soft-beige rounded-2xl p-4 mb-6">
              <label className="text-xs uppercase font-bold text-gray-500 tracking-wider block mb-2">
                Check Delivery Availability
              </label>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input 
                  type="text" 
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit PIN code" 
                  className="bg-white border border-soft-beige rounded-xl py-2 px-3.5 text-xs text-charcoal focus:outline-none focus:border-gold-mid flex-1 font-sans"
                />
                <button 
                  type="submit"
                  className="bg-charcoal hover:bg-black text-ivory text-xs font-bold px-4 py-2 rounded-xl transition"
                >
                  Check
                </button>
              </form>
              {pincodeResult && (
                <p className={`text-xs mt-2 font-medium ${pincodeResult.includes('available') ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {pincodeResult}
                </p>
              )}
            </div>

          </div>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-soft-beige">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-maroon hover:bg-maroon-dark text-ivory font-bold text-xs tracking-widest uppercase py-4 px-8 rounded-xl transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" /> ADD TO BAG
            </button>
            
            <button 
              onClick={handleBuyNow}
              className="flex-1 bg-white border border-gold-mid hover:bg-gold-light text-gold-dark font-bold text-xs tracking-widest uppercase py-4 px-8 rounded-xl transition duration-300 flex items-center justify-center gap-2"
            >
              BUY NOW
            </button>

            <button 
              onClick={() => toggleWishlist(product.id)}
              className={`w-14 h-14 border rounded-xl flex items-center justify-center transition-all ${isFav ? 'border-maroon bg-maroon text-ivory shadow-inner' : 'border-soft-beige hover:border-gold-mid bg-white text-charcoal'}`}
              title="Add to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
            </button>
          </div>

        </div>

      </div>

      {/* Tabs specs & certifications */}
      <section className="mb-16 border border-soft-beige rounded-3xl bg-white overflow-hidden shadow-sm">
        <div className="flex border-b border-soft-beige bg-ivory overflow-x-auto">
          {[
            { id: 'details', label: 'Product Details' },
            { id: 'specs', label: 'Jewellery Specifications' },
            { id: 'diamond', label: 'Diamond & Gemstone details' },
            { id: 'care', label: 'Care Instructions' },
            { id: 'shipping', label: 'Shipping and Returns' }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3.5 px-6 text-xs uppercase tracking-wider font-sans font-bold border-b-2 whitespace-nowrap transition-all duration-200 ${activeTab === tab.id ? 'border-gold-mid text-gold-dark bg-white font-bold' : 'border-transparent text-gray-400 hover:text-charcoal'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-8 text-sm text-gray-600 leading-relaxed font-light">
          
          {activeTab === 'details' && (
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-base text-charcoal mb-2">Precious Design Narrative</h4>
              <p>{product.description}</p>
              <p>Crafted to be more than just jewelry, this unique {product.category.toLowerCase()} represents the ultimate pinnacle of artisan design. Handcrafted by master jewelers inside our atelier, each item showcases precision stone placement that guarantees unmatched structural integrity and absolute light play.</p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-ivory/30 p-5 rounded-2xl border border-soft-beige/50">
              <div className="space-y-2 text-xs">
                <div><span className="font-semibold text-charcoal uppercase tracking-wider text-[10px]">Metal standard:</span> <strong className="text-gray-700">{product.specifications.metal}</strong></div>
                <div><span className="font-semibold text-charcoal uppercase tracking-wider text-[10px]">Approx Metal Weight:</span> <strong className="text-gray-700">{product.specifications.goldWeight}</strong></div>
                <div><span className="font-semibold text-charcoal uppercase tracking-wider text-[10px]">Product SKU Code:</span> <strong className="text-gray-700">{product.specifications.productCode}</strong></div>
              </div>
              <div className="space-y-2 text-xs">
                <div><span className="font-semibold text-charcoal uppercase tracking-wider text-[10px]">Certification standard:</span> <strong className="text-emerald-700">{product.specifications.certification}</strong></div>
                <div><span className="font-semibold text-charcoal uppercase tracking-wider text-[10px]">Purity hallmarks:</span> <strong className="text-gray-700">BIS 916 Assayed and Lasered</strong></div>
                <div><span className="font-semibold text-charcoal uppercase tracking-wider text-[10px]">Occasion alignment:</span> <strong className="text-gray-700">{product.occasion} Specials</strong></div>
              </div>
            </div>
          )}

          {activeTab === 'diamond' && (
            <div className="space-y-3 text-xs">
              <h4 className="font-serif font-bold text-sm text-charcoal mb-2">Diamond Authenticity & Clarity Chart</h4>
              {product.specifications.diamondWeight !== 'N/A' ? (
                <ul className="space-y-2 list-disc list-inside text-gray-600 font-light leading-relaxed">
                  <li><span className="font-semibold text-charcoal">Diamond Weight:</span> {product.specifications.diamondWeight}</li>
                  <li><span className="font-semibold text-charcoal">Diamond Color Standard:</span> {product.specifications.diamondColor} (Highly colorless EF standard)</li>
                  <li><span className="font-semibold text-charcoal">Diamond Clarity Grade:</span> {product.specifications.diamondClarity} (Very slightly included VS/VVS grade)</li>
                  <li><span className="font-semibold text-charcoal">Stone Setting:</span> Meticulous micro-prong and channel alignment</li>
                </ul>
              ) : (
                <p>This jewelry model comprises pure handcrafted kundan, gold filigree, or pearl drops without secondary diamond stone encrustation.</p>
              )}
            </div>
          )}

          {activeTab === 'care' && (
            <div className="space-y-3 text-xs leading-relaxed">
              <h4 className="font-serif font-bold text-sm text-charcoal">Jewellery Care & Protection Guide</h4>
              <p>Keep your exquisite jewellery shining like new with proper luxury care habits:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Avoid spraying perfume, cosmetics, or hairspray directly onto the ornament surfaces.</li>
                <li>Remove your ring or bracelets prior to swimming, working out, or doing heavy chemical washes.</li>
                <li>Store each piece separately inside the original velvet-lined AUREVAA royal drawer box to prevent surface scratches.</li>
                <li>Clean gently using our complimentary micro-fiber cloth dipped in lukewarm mild soapy water. Do not scrub hard.</li>
              </ul>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-3 text-xs leading-relaxed">
              <h4 className="font-serif font-bold text-sm text-charcoal">Insured Shipping & Easy Return Policies</h4>
              <ul className="space-y-2 list-disc list-inside">
                <li><span className="font-semibold text-charcoal">Transit Insurance:</span> Every shipping parcel leaving our atelier is fully insured against theft and loss in transit. Delivery requires signature verification at the doorstep.</li>
                <li><span className="font-semibold text-charcoal">7-Day Free Returns:</span> If you are not fully satisfied, return your piece inside the original box within 7 days for a full refund or direct exchange.</li>
                <li><span className="font-semibold text-charcoal">Free Lifetime Exchange:</span> Exchange your gold and diamond ornament for new models anytime with standard valuations on gold weight and gemstone qualities.</li>
              </ul>
            </div>
          )}

        </div>
      </section>

      {/* Trust Badges Showcase */}
      <section className="mb-16 grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
        {[
          { icon: ShieldCheck, title: 'BIS Hallmarked Gold', desc: 'Assayed government purity' },
          { icon: Sparkles, title: 'IGI Certified Stone', desc: '100% genuine diamonds' },
          { icon: Truck, title: 'Sealed Insured Transit', desc: 'Secure home delivery' },
          { icon: RefreshCw, title: 'Easy 7-Day Returns', desc: '100% refund guarantee' },
          { icon: HeartHandshake, title: 'Lifetime Exchange', desc: 'Transparent trade-in rules' }
        ].map((badge, idx) => (
          <div key={idx} className="bg-white border border-soft-beige rounded-2xl p-4 shadow-inner flex flex-col items-center justify-center gap-1">
            <badge.icon className="w-6 h-6 text-gold-mid mb-1" />
            <h5 className="text-xs font-bold text-charcoal tracking-wide">{badge.title}</h5>
            <p className="text-[10px] text-gray-400 font-light">{badge.desc}</p>
          </div>
        ))}
      </section>

      {/* Related Jewellery: You May Also Like */}
      {relatedProducts.length > 0 && (
        <section className="mb-16" id="related-products">
          <div className="flex justify-between items-end border-b border-soft-beige pb-3 mb-6">
            <h3 className="font-serif text-xl font-bold text-charcoal">You May Also Like</h3>
            <Link to={`/catalogue?category=${product.category}`} className="text-xs font-bold text-gold-dark hover:underline uppercase tracking-wider">Explore More</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onQuickView={onQuickView}
                onCompare={onCompare}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Products */}
      {recentProducts.length > 0 && (
        <section className="mb-16" id="recently-viewed">
          <div className="flex justify-between items-end border-b border-soft-beige pb-3 mb-6">
            <h3 className="font-serif text-xl font-bold text-charcoal">Recently Viewed Ornaments</h3>
            <span className="text-xs text-gray-400 font-light">Your browse history</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recentProducts.map((p) => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onQuickView={onQuickView}
                onCompare={onCompare}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
