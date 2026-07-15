/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Sparkles, ShieldCheck, Heart, RefreshCw, Star, 
  ArrowRight, Truck, Award, Eye, HeartHandshake, HelpCircle, Gift
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { REVIEWS, INSTAGRAM_POSTS, OCCASIONS, CATEGORIES_LIST } from '../data';

interface HomeProps {
  onQuickView: (product: Product) => void;
  onCompare: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({ onQuickView, onCompare }) => {
  const { products, toggleWishlist, isWishlisted, addToCart } = useShop();
  const navigate = useNavigate();

  // Banners Slideshow
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroBanners = [
    {
      title: 'The Bridal Heritage Collection',
      subtitle: 'Celebrate Forever',
      desc: 'Exquisite jewelry inspired by royal Indian traditions, meticulously handcrafted in 22K pure gold for your dream day.',
      btnText: 'Explore Bridal Jewellery',
      link: '/catalogue?category=Bridal%20Jewellery',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&auto=format&fit=crop&q=80'
    },
    {
      title: 'Everyday Diamond Elegance',
      subtitle: 'Modern Minimalist',
      desc: 'Discover brilliant solitaire bands, lightweight pendants, and delicate studs designed for professional grace and daily luxury.',
      btnText: 'Shop New Diamonds',
      link: '/catalogue?material=Diamond',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1600&auto=format&fit=crop&q=80'
    },
    {
      title: 'Jewellery Made for Celebrations',
      subtitle: 'AUREVAA Jewels',
      desc: '“Crafted for Moments That Last Forever.” Explore handcrafted designer necklaces, bracelets, and bangles.',
      btnText: 'Explore Collections',
      link: '/catalogue',
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1600&auto=format&fit=crop&q=80'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroBanners.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroBanners.length]);

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 8);
  const newArrivals = products.filter(p => p.isNew);

  return (
    <div className="font-sans" id="homepage-root">
      
      {/* Luxury Hero Slideshow */}
      <section className="relative h-[480px] md:h-[600px] w-full overflow-hidden bg-charcoal" id="hero-slideshow">
        {heroBanners.map((banner, index) => (
          <div 
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            {/* Background Image with Dark Vignette */}
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent z-10"></div>
            <img 
              src={banner.image} 
              alt={banner.title} 
              className="absolute inset-0 w-full h-full object-cover scale-102 transition-transform duration-5000" 
            />
            
            {/* Slide Content */}
            <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
              <div className="max-w-xl text-ivory text-left space-y-4 md:space-y-6 animate-fade-in">
                <span className="text-[11px] md:text-xs uppercase font-semibold tracking-[0.3em] text-gold-mid bg-gold-mid/15 border border-gold-mid/30 px-3 py-1.5 rounded-full inline-block">
                  {banner.subtitle}
                </span>
                
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide leading-tight text-white">
                  {banner.title}
                </h2>
                
                <p className="text-sm md:text-base font-light text-ivory/80 leading-relaxed max-w-lg">
                  {banner.desc}
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <Link 
                    to={banner.link}
                    className="bg-maroon hover:bg-maroon-dark text-ivory font-semibold text-xs tracking-widest uppercase px-7 py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  >
                    {banner.btnText}
                  </Link>
                  <Link 
                    to="/catalogue?filter=new"
                    className="bg-white/10 hover:bg-white/20 border border-white/30 text-ivory font-semibold text-xs tracking-widest uppercase px-7 py-3.5 rounded-xl transition duration-300"
                  >
                    Shop New Arrivals
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex gap-2.5">
          {heroBanners.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-gold-mid w-7' : 'bg-white/40 hover:bg-white'}`}
              aria-label={`Go to slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </section>

      {/* Trust Badges Bar */}
      <section className="bg-white border-b border-soft-beige py-6" id="trust-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-charcoal">
            <div className="flex flex-col items-center gap-1.5">
              <Award className="w-7 h-7 text-gold-mid" />
              <h4 className="text-xs font-bold uppercase tracking-wider">BIS 916 Hallmarked Gold</h4>
              <p className="text-[10px] text-gray-400 font-light">100% government certified gold purity</p>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <ShieldCheck className="w-7 h-7 text-gold-mid" />
              <h4 className="text-xs font-bold uppercase tracking-wider">IGI Certified Diamonds</h4>
              <p className="text-[10px] text-gray-400 font-light">SGL & GIA certified solitaires</p>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <RefreshCw className="w-7 h-7 text-gold-mid" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Lifetime Exchange Policy</h4>
              <p className="text-[10px] text-gray-400 font-light">Transparent exchange valuations anytime</p>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Truck className="w-7 h-7 text-gold-mid" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Free Insured Delivery</h4>
              <p className="text-[10px] text-gray-400 font-light">Transit insured packaging delivered safely</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-16 bg-ivory" id="categories-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block mb-2">Exquisite Choices</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">Shop by Category</h2>
          <div className="w-20 h-[2px] bg-gold-mid mx-auto mb-10"></div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {CATEGORIES_LIST.map((cat, idx) => (
              <div 
                key={idx}
                onClick={() => navigate(`/catalogue?category=${encodeURIComponent(cat.name)}`)}
                className="group cursor-pointer bg-white border border-soft-beige hover:border-gold-mid hover:shadow-xl rounded-2xl p-3 text-center transition-all duration-300"
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-ivory mb-3">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                </div>
                <h3 className="font-serif font-bold text-sm text-charcoal group-hover:text-gold-mid transition">{cat.name}</h3>
                <span className="text-[10px] font-sans text-gold-dark hover:underline mt-1 inline-block uppercase font-medium tracking-wider">Explore Collection →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white" id="featured-products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block mb-2">Precious Highlights</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-3">Featured Creations</h2>
            <div className="w-20 h-[2px] bg-gold-mid mx-auto mb-4"></div>
            <p className="text-xs text-gray-500 max-w-md mx-auto font-light">Explore our most-coveted masterpieces meticulously designed to encapsulate luxury, precision, and pure grace.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onQuickView={onQuickView}
                onCompare={onCompare}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/catalogue"
              className="inline-flex items-center gap-1 bg-white hover:bg-gold-light border-2 border-gold-mid text-gold-dark font-bold text-xs tracking-widest uppercase py-3.5 px-8 rounded-xl transition duration-300"
            >
              Browse Complete Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Bridal Heritage Promotional Section */}
      <section className="bg-charcoal py-20 relative overflow-hidden text-ivory" id="bridal-heritage-banner">
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&auto=format&fit=crop&q=80" 
          alt="Bridal Jewellery" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg space-y-4 md:space-y-6">
            <span className="text-[10px] md:text-xs uppercase font-bold tracking-[0.3em] text-gold-mid">The Bridal Heritage Collection</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight tracking-wider">Celebrate Forever with Heritage Splendour</h2>
            <p className="text-xs md:text-sm text-ivory/75 font-light leading-relaxed">
              Exquisite chokers, traditional kundan jhumkas, and heavy gold polki bangles. Designed in honor of rich cultural roots, crafted by our ancestral master-artisans to complement your dream bridal aura on your memorable celebration.
            </p>
            <div className="pt-2">
              <Link 
                to="/catalogue?category=Bridal%20Jewellery"
                className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-ivory font-bold text-xs tracking-widest uppercase py-4 px-8 rounded-xl transition duration-300 shadow-xl"
              >
                Explore Bridal Jewellery <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals carousel */}
      <section className="py-16 bg-white" id="new-arrivals">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end border-b border-soft-beige pb-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark block">Fresh Splendour</span>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">The New Arrivals</h2>
            </div>
            <Link to="/catalogue?filter=new" className="text-xs font-bold text-gold-dark hover:underline uppercase tracking-wider flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Horizontal scroll wrap */}
          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin">
            {newArrivals.map((product) => (
              <div key={product.id} className="min-w-[260px] sm:min-w-[280px] max-w-[280px]">
                <ProductCard 
                  product={product} 
                  onQuickView={onQuickView}
                  onCompare={onCompare}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Occasion */}
      <section className="py-16 bg-ivory" id="occasions-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block mb-2">Designed For Moments</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">Shop by Occasion</h2>
          <div className="w-20 h-[2px] bg-gold-mid mx-auto mb-10"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OCCASIONS.map((occ, idx) => (
              <div 
                key={idx}
                onClick={() => navigate(`/catalogue?occasion=${encodeURIComponent(occ.name.split(' ')[0])}`)}
                className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl border border-soft-beige transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent z-10"></div>
                <img 
                  src={occ.image} 
                  alt={occ.name} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                
                <div className="absolute bottom-5 inset-x-5 z-20 text-left text-ivory">
                  <h3 className="font-serif text-lg font-bold tracking-wide">{occ.name}</h3>
                  <p className="text-[10px] font-sans text-gold-mid uppercase font-semibold tracking-wider mt-1 group-hover:underline">Explore Curated Items →</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Guarantee: Why Choose AUREVAA */}
      <section className="py-16 bg-white" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block mb-2">Our Promise</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-3">Why Choose AUREVAA</h2>
            <div className="w-20 h-[2px] bg-gold-mid mx-auto mb-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <div className="bg-ivory/50 border border-soft-beige rounded-2xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-maroon rounded-xl flex items-center justify-center text-ivory mx-auto mb-4 shadow">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-base text-charcoal mb-2">BIS Hallmarked Gold</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                All our gold ornaments are hallmarked by the Government of India BIS assaying center. Rest assured, your gold contains the exact purity promised.
              </p>
            </div>

            <div className="bg-ivory/50 border border-soft-beige rounded-2xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-maroon rounded-xl flex items-center justify-center text-ivory mx-auto mb-4 shadow">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-base text-charcoal mb-2">Certified Diamonds</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Every single diamond on our rings, necklaces, and earrings is certified by international authorities (GIA & IGI), confirming standard cuts, colors, and clarity.
              </p>
            </div>

            <div className="bg-ivory/50 border border-soft-beige rounded-2xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-maroon rounded-xl flex items-center justify-center text-ivory mx-auto mb-4 shadow">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-base text-charcoal mb-2">Transparent Pricing</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                We believe in complete trust. Our billing breaks down gold rates, stone charges, making charges, and taxes, without any hidden, surprise fees.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Customer Review Section */}
      <section className="py-16 bg-ivory/60" id="reviews-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block mb-2">Customer Stories</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-3">Whispers of Delight</h2>
          <div className="w-20 h-[2px] bg-gold-mid mx-auto mb-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <div key={rev.id} className="bg-white border border-soft-beige rounded-2xl p-6 text-left shadow hover:shadow-xl transition flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-amber-500 mb-3.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-amber-500" />
                    ))}
                  </div>
                  
                  <p className="text-xs text-gray-600 font-light italic leading-relaxed mb-4">
                    “{rev.feedback}”
                  </p>
                </div>

                <div className="flex items-center gap-3 border-t border-soft-beige/60 pt-4 mt-2">
                  <img src={rev.avatar} alt={rev.name} className="w-9 h-9 rounded-full object-cover border border-soft-beige" />
                  <div>
                    <h4 className="text-xs font-bold text-charcoal">{rev.name}</h4>
                    <span className="text-[10px] text-emerald-600 font-semibold uppercase flex items-center gap-1">
                      ✓ Verified Buyer
                    </span>
                    <span className="text-[10px] text-gray-400 font-sans block mt-0.5">Purchased: {rev.productName}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery Grid: Styled By You */}
      <section className="py-16 bg-white" id="instagram-gallery">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark block mb-2">Styled By You</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">Social Whispers</h2>
          <div className="w-20 h-[2px] bg-gold-mid mx-auto mb-10"></div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_POSTS.map((item) => (
              <div 
                key={item.id} 
                onClick={() => navigate('/catalogue')}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow border border-soft-beige cursor-pointer"
              >
                {/* Image overlay */}
                <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-center items-center text-ivory gap-1 text-center p-3">
                  <span className="text-xs font-semibold">{item.tag}</span>
                  <span className="text-[10px] text-gold-mid tracking-wider font-bold">Shop This Look</span>
                </div>
                
                <img src={item.image} alt="Social Jewellery Lifestyle" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
