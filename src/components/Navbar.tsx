/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, 
  MapPin, HelpCircle, Phone, Sparkles, Star, Gift, ShieldCheck
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenCompare: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart, onOpenCompare }) => {
  const { cart, wishlist, user, searchQuery, setSearchQuery, products } = useShop();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);

  // Manage sticky state on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchFocused(false);
  }, [location]);

  // Suggested keywords
  const trendingSearches = [
    'Diamond Ring',
    'Gold Necklace',
    'Bridal Jewellery',
    'Rose Gold Bracelet',
    'Emerald Earrings'
  ];

  // Filtering suggested products based on query
  const filteredSuggestions = searchQuery.trim()
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchFocused(false);
      navigate(`/catalogue?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const selectSuggestion = (text: string) => {
    setSearchQuery(text);
    setIsSearchFocused(false);
    navigate(`/catalogue?search=${encodeURIComponent(text)}`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Top Luxury Announcement Bar */}
      <div className="bg-maroon text-ivory text-xs py-2 px-4 text-center tracking-widest font-sans font-light flex justify-center items-center gap-6 overflow-hidden md:gap-12">
        <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-gold-mid animate-pulse" /> Complimentry Insured Shipping</span>
        <span className="hidden md:flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-gold-mid" /> 100% Certified Gold & Diamonds</span>
        <span className="hidden sm:flex items-center gap-1"><Star className="w-3.5 h-3.5 text-gold-mid" /> Easy 7-Day Returns & Exchange</span>
      </div>

      {/* Main Luxury Navigation Bar */}
      <header className={`w-full transition-all duration-300 z-50 bg-ivory/95 backdrop-blur-md border-b border-soft-beige ${isSticky ? 'sticky top-0 shadow-md py-2' : 'relative py-4'}`} id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Mobile Hamburger Toggle */}
            <button 
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1 text-charcoal hover:text-gold-mid transition md:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Brand Logo - Aurevaa Jewels */}
            <div className="flex-shrink-0 text-center md:text-left">
              <Link to="/" className="inline-block">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold tracking-[0.15em] text-charcoal hover:text-gold-mid transition duration-300">
                  AUREVAA
                </h1>
                <p className="text-[7px] sm:text-[9px] font-sans tracking-[0.4em] uppercase text-gold-dark mt-[-3px] font-semibold">
                  JEWELS
                </p>
              </Link>
            </div>

            {/* Interactive Search Bar */}
            <div ref={searchRef} className="hidden md:block flex-1 max-w-lg relative">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Search rings, necklaces, earrings and more..."
                  className="w-full bg-white border border-soft-beige rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-gold-mid transition font-sans text-charcoal shadow-inner"
                />
                <button type="submit" className="absolute right-3 top-2.5 text-charcoal hover:text-gold-mid transition">
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Search Suggestions Dropdown */}
              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 bg-white border border-soft-beige rounded-xl shadow-2xl mt-2 p-4 z-50 text-charcoal text-sm font-sans max-h-96 overflow-y-auto animate-fade-in">
                  {searchQuery.trim() === '' ? (
                    <div>
                      <h4 className="text-xs uppercase text-gray-400 font-semibold tracking-wider mb-2">Trending Searches</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {trendingSearches.map((term, idx) => (
                          <button 
                            key={idx}
                            onClick={() => selectSuggestion(term)}
                            className="bg-ivory hover:bg-soft-beige border border-soft-beige rounded-full px-3 py-1.5 text-xs transition duration-200 text-charcoal"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                      <h4 className="text-xs uppercase text-gray-400 font-semibold tracking-wider mb-2">Popular Categories</h4>
                      <ul className="space-y-1 text-gray-600">
                        {['Rings', 'Necklaces', 'Earrings', 'Bridal Jewellery'].map((cat) => (
                          <li key={cat}>
                            <button 
                              onClick={() => selectSuggestion(cat)}
                              className="w-full text-left py-1 hover:text-gold-mid hover:pl-1 transition-all duration-200 flex items-center gap-2"
                            >
                              <Sparkles className="w-3.5 h-3.5 text-gold-mid" />
                              {cat}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div>
                      <h4 className="text-xs uppercase text-gray-400 font-semibold tracking-wider mb-2">Matching Products</h4>
                      {filteredSuggestions.length > 0 ? (
                        <div className="space-y-3">
                          {filteredSuggestions.map((product) => (
                            <Link 
                              key={product.id}
                              to={`/product/${product.id}`}
                              onClick={() => setIsSearchFocused(false)}
                              className="flex items-center gap-3 p-1 rounded hover:bg-ivory transition"
                            >
                              <img src={product.images[0]} alt={product.name} className="w-10 h-10 object-cover rounded border border-soft-beige" />
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-xs truncate text-charcoal">{product.name}</p>
                                <p className="text-[11px] text-gold-dark font-sans font-medium">₹{product.price.toLocaleString('en-IN')}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-xs py-2 text-center">No matching products found. Try "ring" or "necklace".</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick Navigation Utility Icons */}
            <div className="flex items-center gap-2 sm:gap-4 text-charcoal">
              {/* Account Profile / Login */}
              {user ? (
                <Link to="/account" className="flex items-center gap-1 group">
                  <div className="w-8 h-8 rounded-full bg-maroon text-ivory flex items-center justify-center font-bold text-xs shadow">
                    {user.fullName.charAt(0)}
                  </div>
                  <span className="hidden lg:inline text-xs font-medium font-sans group-hover:text-gold-mid transition max-w-[80px] truncate">
                    {user.fullName}
                  </span>
                </Link>
              ) : (
                <Link to="/signin" className="p-1 hover:text-gold-mid transition relative" title="Sign In">
                  <User className="w-5 h-5 sm:w-6 h-6" />
                </Link>
              )}

              {/* Wishlist */}
              <Link to="/wishlist" className="p-1 hover:text-gold-mid transition relative" title="Wishlist">
                <Heart className="w-5 h-5 sm:w-6 h-6" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1.5 bg-maroon text-ivory rounded-full text-[10px] w-4.5 h-4.5 flex items-center justify-center font-sans font-bold">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Shopping Bag / Cart */}
              <button 
                onClick={onOpenCart}
                className="p-1 hover:text-gold-mid transition relative flex items-center" 
                title="Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5 sm:w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 bg-gold-mid text-charcoal rounded-full text-[10px] w-4.5 h-4.5 flex items-center justify-center font-sans font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

          </div>

          {/* Desktop Primary Navigation Menu */}
          <nav className="hidden md:flex justify-center items-center gap-1 lg:gap-2 mt-4 border-t border-soft-beige/60 pt-3 text-sm tracking-widest font-sans uppercase font-medium">
            <Link to="/" className={`px-3 py-1 text-xs hover:text-gold-mid transition duration-300 ${location.pathname === '/' ? 'text-gold-dark font-semibold border-b border-gold-mid' : 'text-charcoal'}`}>
              Home
            </Link>
            <Link to="/catalogue?filter=new" className="px-3 py-1 text-xs text-charcoal hover:text-gold-mid transition duration-300">
              New Arrivals
            </Link>
            
            {/* Mega Menu Toggle Link */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button 
                onClick={() => navigate('/catalogue')}
                className={`px-3 py-1 text-xs text-charcoal hover:text-gold-mid transition duration-300 flex items-center gap-0.5 ${location.pathname.startsWith('/catalogue') ? 'text-gold-dark font-semibold border-b border-gold-mid' : ''}`}
              >
                Jewellery <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {/* Mega Menu Panel */}
              {isMegaMenuOpen && (
                <div className="absolute left-1/2 transform -translate-x-1/2 top-full w-[850px] bg-white border border-soft-beige shadow-2xl rounded-2xl p-6 grid grid-cols-3 gap-6 z-50 text-charcoal font-sans text-left uppercase tracking-normal animate-fade-in mt-2">
                  
                  {/* Column 1: Shop By Category */}
                  <div>
                    <h4 className="text-xs text-gold-dark font-semibold border-b border-soft-beige pb-2 tracking-wider uppercase mb-3">Shop By Category</h4>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      {['Rings', 'Earrings', 'Necklaces', 'Pendants', 'Bracelets', 'Bangles', 'Chains', 'Anklets', 'Bridal Jewellery'].map(cat => (
                        <li key={cat}>
                          <Link to={`/catalogue?category=${cat}`} className="hover:text-gold-mid transition-all duration-200 block py-0.5 normal-case">
                            {cat}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Column 2: Shop By Material */}
                  <div>
                    <h4 className="text-xs text-gold-dark font-semibold border-b border-soft-beige pb-2 tracking-wider uppercase mb-3">Shop By Material</h4>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      {['Gold', 'Diamond', 'Rose Gold', 'Platinum', 'Silver', 'Gemstone'].map(mat => (
                        <li key={mat}>
                          <Link to={`/catalogue?material=${mat}`} className="hover:text-gold-mid transition-all duration-200 block py-0.5 normal-case">
                            {mat} Jewellery
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Column 3: Shop By Occasion & Bridal Highlights */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs text-gold-dark font-semibold border-b border-soft-beige pb-2 tracking-wider uppercase mb-3">Shop By Occasion</h4>
                      <ul className="space-y-1.5 text-xs text-gray-600 mb-4">
                        {['Wedding', 'Engagement', 'Anniversary', 'Festive', 'Daily Wear', 'Gifting'].map(occ => (
                          <li key={occ}>
                            <Link to={`/catalogue?occasion=${occ}`} className="hover:text-gold-mid transition-all duration-200 block py-0.5 normal-case">
                              {occ} Specails
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-ivory border border-gold-mid/30 p-3 rounded-xl flex items-center gap-3">
                      <Gift className="w-8 h-8 text-gold-mid flex-shrink-0" />
                      <div>
                        <p className="text-[10px] font-sans font-bold tracking-widest text-maroon uppercase">BRIDAL HERITAGE</p>
                        <p className="text-[11px] text-gray-600 lowercase normal-case mt-0.5">Explore royal collections for your dream day.</p>
                        <Link to="/catalogue?category=Bridal%20Jewellery" className="text-[10px] text-gold-dark font-bold hover:underline mt-1 block">View Bridal</Link>
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            <Link to="/catalogue?filter=bridal" className="px-3 py-1 text-xs text-charcoal hover:text-gold-mid transition duration-300">
              Bridal
            </Link>
            <Link to="/catalogue?occasion=Gifting" className="px-3 py-1 text-xs text-charcoal hover:text-gold-mid transition duration-300">
              Gifts
            </Link>
            <button onClick={onOpenCompare} className="px-3 py-1 text-xs text-charcoal hover:text-gold-mid transition duration-300">
              Compare
            </button>
            <Link to="/about" className={`px-3 py-1 text-xs hover:text-gold-mid transition duration-300 ${location.pathname === '/about' ? 'text-gold-dark font-semibold border-b border-gold-mid' : 'text-charcoal'}`}>
              About Us
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer (Menu Navigation) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-50 md:hidden animate-fade-in">
          <div className="absolute top-0 left-0 bottom-0 w-80 bg-ivory max-w-full flex flex-col shadow-2xl">
            <div className="p-4 border-b border-soft-beige flex justify-between items-center bg-white">
              <h2 className="font-serif text-lg font-bold tracking-widest text-maroon">AUREVAA JEWELS</h2>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 text-charcoal hover:text-gold-mid transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Search input */}
            <div className="p-4 bg-white border-b border-soft-beige">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search rings, necklaces, etc..."
                  className="w-full bg-ivory border border-soft-beige rounded-full py-2 pl-4 pr-10 text-xs focus:outline-none focus:border-gold-mid font-sans text-charcoal"
                />
                <button type="submit" className="absolute right-3 top-2.5 text-charcoal">
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Mobile Nav Links */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm font-sans uppercase tracking-widest">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 border-b border-soft-beige text-charcoal font-semibold">Home</Link>
              <Link to="/catalogue?filter=new" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 border-b border-soft-beige text-charcoal">New Arrivals</Link>
              <Link to="/catalogue" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 border-b border-soft-beige text-charcoal">All Jewellery</Link>
              
              {/* Category expansion */}
              <div className="space-y-2">
                <p className="text-xs text-gold-dark font-bold tracking-wider pt-2">Browse Categories</p>
                <div className="grid grid-cols-2 gap-2 text-xs normal-case tracking-normal text-gray-600">
                  {['Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Bangles', 'Bridal Jewellery'].map(cat => (
                    <Link 
                      key={cat}
                      to={`/catalogue?category=${encodeURIComponent(cat)}`} 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="bg-white border border-soft-beige/50 p-2 rounded hover:border-gold-mid text-center block"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>

              <Link to="/catalogue?filter=bridal" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 border-b border-soft-beige text-charcoal">Bridal</Link>
              <button onClick={() => { setIsMobileMenuOpen(false); onOpenCompare(); }} className="w-full text-left uppercase tracking-widest block py-1 border-b border-soft-beige text-charcoal">Compare Items</button>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 border-b border-soft-beige text-charcoal">About Us</Link>
            </div>

            <div className="p-4 bg-white border-t border-soft-beige text-xs font-sans text-gray-500 space-y-2">
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold-mid" /> Support: 1800-419-4822</p>
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gold-mid" /> Store Locator (64 outlets)</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
