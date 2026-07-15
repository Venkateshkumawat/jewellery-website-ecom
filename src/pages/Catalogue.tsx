/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  SlidersHorizontal, X, ArrowUpDown, ChevronRight, Grid, List, 
  Sparkles, Star, Heart, Search, HelpCircle 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';

interface CatalogueProps {
  onQuickView: (product: Product) => void;
  onCompare: (product: Product) => void;
}

export const Catalogue: React.FC<CatalogueProps> = ({ onQuickView, onCompare }) => {
  const { products, searchQuery, setSearchQuery } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search Param syncs
  const paramCategory = searchParams.get('category');
  const paramMaterial = searchParams.get('material');
  const paramOccasion = searchParams.get('occasion');
  const paramFilter = searchParams.get('filter'); // 'new' | 'bridal'
  const paramSearch = searchParams.get('search');

  // Filter States
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedGemstones, setSelectedGemstones] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);

  // Sorting and Layout States
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isGridView, setIsGridView] = useState<boolean>(true);
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  // Sync state from query parameters on load/change
  useEffect(() => {
    if (paramCategory) {
      setSelectedCategories([paramCategory]);
    } else {
      setSelectedCategories([]);
    }

    if (paramMaterial) {
      setSelectedMaterials([paramMaterial]);
    } else {
      setSelectedMaterials([]);
    }

    if (paramOccasion) {
      setSelectedOccasions([paramOccasion]);
    } else {
      setSelectedOccasions([]);
    }

    if (paramSearch) {
      setSearchQuery(paramSearch);
    }

    if (paramFilter === 'new') {
      setSelectedOccasions([]);
      setSelectedCategories([]);
    }
  }, [paramCategory, paramMaterial, paramOccasion, paramSearch, paramFilter, setSearchQuery]);

  // Handle Search Input in Catalogue
  const handleLocalSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    // update search query parameter
    if (e.target.value.trim()) {
      setSearchParams(prev => {
        prev.set('search', e.target.value);
        return prev;
      });
    } else {
      setSearchParams(prev => {
        prev.delete('search');
        return prev;
      });
    }
  };

  // Toggle filter option
  const toggleFilter = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
    setList(prev => prev.includes(val) ? prev.filter(item => item !== val) : [...prev, val]);
  };

  const handleClearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRanges([]);
    setSelectedMaterials([]);
    setSelectedGemstones([]);
    setSelectedOccasions([]);
    setSelectedGenders([]);
    setSearchQuery('');
    setSearchParams({});
  };

  // Check if a product matches price ranges
  const matchesPrice = (price: number, ranges: string[]) => {
    if (ranges.length === 0) return true;
    return ranges.some(range => {
      if (range === 'under-25k') return price < 25000;
      if (range === '25k-50k') return price >= 25000 && price <= 50000;
      if (range === '50k-100k') return price >= 50000 && price <= 100000;
      if (range === 'above-100k') return price > 100000;
      return true;
    });
  };

  // Filter products dynamically
  const filteredProducts = products.filter(product => {
    // Category check
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
    
    // Material check
    if (selectedMaterials.length > 0 && !selectedMaterials.includes(product.material)) return false;
    
    // Gemstone check
    if (selectedGemstones.length > 0 && !selectedGemstones.includes(product.gemstone)) return false;
    
    // Occasion check
    if (selectedOccasions.length > 0 && !selectedOccasions.includes(product.occasion)) return false;

    // Gender check
    if (selectedGenders.length > 0 && !selectedGenders.includes(product.gender)) return false;

    // Price range check
    if (!matchesPrice(product.price, selectedPriceRanges)) return false;

    // New Arrival special flag
    if (paramFilter === 'new' && !product.isNew) return false;
    // Bridal Heritage special flag
    if (paramFilter === 'bridal' && product.category !== 'Bridal Jewellery') return false;

    // Search Query check
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchCategory = product.category.toLowerCase().includes(q);
      const matchMaterial = product.material.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      if (!matchName && !matchCategory && !matchMaterial && !matchDesc) return false;
    }

    return true;
  });

  // Sort products dynamically
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    // Featured / Best seller default weight
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" id="catalogue-view">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6 font-light">
        <Link to="/" className="hover:text-gold-mid">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-charcoal font-medium">Browse Jewellery</span>
      </nav>

      {/* Page Header Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-soft-beige pb-6 mb-8">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            {paramFilter === 'new' ? 'New Arrivals Collection' : paramFilter === 'bridal' ? 'Bridal Heritage Sets' : 'Browse Luxury Jewellery'}
          </h2>
          <p className="text-xs text-gray-500 font-light mt-1">
            Displaying <span className="font-semibold text-charcoal">{sortedProducts.length}</span> precious pieces. All items are BIS hallmarked.
          </p>
        </div>

        {/* Local Search input within Catalog */}
        <div className="relative w-full md:w-64">
          <input 
            type="text" 
            value={searchQuery}
            onChange={handleLocalSearch}
            placeholder="Search within listing..."
            className="w-full bg-white border border-soft-beige rounded-full py-2 pl-4 pr-10 text-xs focus:outline-none focus:border-gold-mid font-sans text-charcoal"
          />
          <Search className="w-3.5 h-3.5 text-gray-400 absolute right-3.5 top-2.5" />
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left column: Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6">
          <div className="flex justify-between items-center bg-ivory p-3.5 rounded-xl border border-soft-beige">
            <h3 className="font-serif font-bold text-sm text-charcoal flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-gold-mid" /> Filters
            </h3>
            {(selectedCategories.length > 0 || selectedPriceRanges.length > 0 || selectedMaterials.length > 0 || selectedGemstones.length > 0 || selectedOccasions.length > 0 || selectedGenders.length > 0 || searchQuery) && (
              <button 
                onClick={handleClearAllFilters}
                className="text-[10px] uppercase font-bold text-maroon hover:underline cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Filter Group: Category */}
          <div className="border-b border-soft-beige pb-5">
            <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-3">Category</h4>
            <div className="space-y-2">
              {['Rings', 'Earrings', 'Necklaces', 'Pendants', 'Bracelets', 'Bangles', 'Chains', 'Anklets', 'Bridal Jewellery'].map((cat) => (
                <label key={cat} className="flex items-center gap-2.5 text-xs text-gray-600 cursor-pointer hover:text-gold-mid">
                  <input 
                    type="checkbox" 
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                    className="accent-maroon rounded border-gray-300 w-4 h-4 focus:ring-0" 
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter Group: Price ranges */}
          <div className="border-b border-soft-beige pb-5">
            <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-3">Price</h4>
            <div className="space-y-2">
              {[
                { label: 'Under ₹25,000', value: 'under-25k' },
                { label: '₹25,000 – ₹50,000', value: '25k-50k' },
                { label: '₹50,000 – ₹1,00,000', value: '50k-100k' },
                { label: 'Above ₹1,00,000', value: 'above-100k' }
              ].map((range) => (
                <label key={range.value} className="flex items-center gap-2.5 text-xs text-gray-600 cursor-pointer hover:text-gold-mid">
                  <input 
                    type="checkbox" 
                    checked={selectedPriceRanges.includes(range.value)}
                    onChange={() => toggleFilter(selectedPriceRanges, setSelectedPriceRanges, range.value)}
                    className="accent-maroon rounded border-gray-300 w-4 h-4" 
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter Group: Material */}
          <div className="border-b border-soft-beige pb-5">
            <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-3">Metal / Material</h4>
            <div className="space-y-2">
              {['Gold', 'Diamond', 'Rose Gold', 'Platinum', 'Silver', 'Gemstone'].map((mat) => (
                <label key={mat} className="flex items-center gap-2.5 text-xs text-gray-600 cursor-pointer hover:text-gold-mid">
                  <input 
                    type="checkbox" 
                    checked={selectedMaterials.includes(mat)}
                    onChange={() => toggleFilter(selectedMaterials, setSelectedMaterials, mat)}
                    className="accent-maroon rounded border-gray-300 w-4 h-4" 
                  />
                  <span>{mat} Jewellery</span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter Group: Gemstones */}
          <div className="border-b border-soft-beige pb-5">
            <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-3">Gemstone</h4>
            <div className="space-y-2">
              {['Diamond', 'Emerald', 'Ruby', 'Sapphire', 'Pearl', 'None'].map((gem) => (
                <label key={gem} className="flex items-center gap-2.5 text-xs text-gray-600 cursor-pointer hover:text-gold-mid">
                  <input 
                    type="checkbox" 
                    checked={selectedGemstones.includes(gem)}
                    onChange={() => toggleFilter(selectedGemstones, setSelectedGemstones, gem)}
                    className="accent-maroon rounded border-gray-300 w-4 h-4" 
                  />
                  <span>{gem}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter Group: Occasions */}
          <div className="border-b border-soft-beige pb-5">
            <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-3">Occasion</h4>
            <div className="space-y-2">
              {['Wedding', 'Engagement', 'Anniversary', 'Festive', 'Daily Wear', 'Gifting'].map((occ) => (
                <label key={occ} className="flex items-center gap-2.5 text-xs text-gray-600 cursor-pointer hover:text-gold-mid">
                  <input 
                    type="checkbox" 
                    checked={selectedOccasions.includes(occ)}
                    onChange={() => toggleFilter(selectedOccasions, setSelectedOccasions, occ)}
                    className="accent-maroon rounded border-gray-300 w-4 h-4" 
                  />
                  <span>{occ} Special</span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter Group: Gender */}
          <div className="border-b border-soft-beige pb-5">
            <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-3">Gender</h4>
            <div className="space-y-2">
              {['Women', 'Men', 'Unisex', 'Kids'].map((g) => (
                <label key={g} className="flex items-center gap-2.5 text-xs text-gray-600 cursor-pointer hover:text-gold-mid">
                  <input 
                    type="checkbox" 
                    checked={selectedGenders.includes(g)}
                    onChange={() => toggleFilter(selectedGenders, setSelectedGenders, g)}
                    className="accent-maroon rounded border-gray-300 w-4 h-4" 
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>

        </aside>

        {/* Right column: Products list and Top Bar controls */}
        <section className="lg:col-span-3 space-y-6">
          
          {/* Controls Bar */}
          <div className="bg-ivory border border-soft-beige rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-3.5 text-xs">
            
            {/* Left: Mobile filter button & Active list count */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
              <button 
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center gap-1 bg-white border border-soft-beige hover:border-gold-mid px-3 py-1.5 rounded-lg font-bold text-charcoal shadow-sm transition"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
              </button>
              
              <span className="text-gray-500">
                Showing <strong className="text-charcoal font-semibold">{sortedProducts.length}</strong> items
              </span>
            </div>

            {/* Right: Sort controls & layout togglers */}
            <div className="flex items-center gap-3.5 w-full sm:w-auto justify-end">
              <div className="flex items-center gap-1.5">
                <span className="text-gray-500 whitespace-nowrap">Sort By:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-soft-beige rounded-xl py-1.5 px-2.5 focus:outline-none focus:border-gold-mid text-charcoal font-medium font-sans cursor-pointer"
                >
                  <option value="featured">Featured Picks</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated ★</option>
                  <option value="newest">New Arrivals First</option>
                </select>
              </div>

              {/* View Layout Toggler */}
              <div className="flex bg-white border border-soft-beige rounded-xl p-0.5 shadow-sm">
                <button 
                  onClick={() => setIsGridView(true)}
                  className={`p-1.5 rounded-lg transition ${isGridView ? 'bg-gold-light/40 text-gold-dark font-bold' : 'text-gray-400 hover:text-charcoal'}`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsGridView(false)}
                  className={`p-1.5 rounded-lg transition ${!isGridView ? 'bg-gold-light/40 text-gold-dark font-bold' : 'text-gray-400 hover:text-charcoal'}`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Active Filter Chips */}
          {(selectedCategories.length > 0 || selectedPriceRanges.length > 0 || selectedMaterials.length > 0 || selectedGemstones.length > 0 || selectedOccasions.length > 0 || selectedGenders.length > 0 || searchQuery) && (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Active:</span>
              
              {selectedCategories.map(cat => (
                <span key={cat} className="bg-white border border-soft-beige text-xs text-charcoal px-3 py-1 rounded-full flex items-center gap-1 shadow-sm font-sans">
                  {cat}
                  <button onClick={() => toggleFilter(selectedCategories, setSelectedCategories, cat)} className="text-gray-400 hover:text-maroon font-bold"><X className="w-3 h-3" /></button>
                </span>
              ))}

              {selectedPriceRanges.map(range => (
                <span key={range} className="bg-white border border-soft-beige text-xs text-charcoal px-3 py-1 rounded-full flex items-center gap-1 shadow-sm font-sans">
                  {range === 'under-25k' ? 'Under ₹25k' : range === '25k-50k' ? '₹25k – ₹50k' : range === '50k-100k' ? '₹50k – ₹100k' : 'Above ₹100k'}
                  <button onClick={() => toggleFilter(selectedPriceRanges, setSelectedPriceRanges, range)} className="text-gray-400 hover:text-maroon font-bold"><X className="w-3 h-3" /></button>
                </span>
              ))}

              {selectedMaterials.map(mat => (
                <span key={mat} className="bg-white border border-soft-beige text-xs text-charcoal px-3 py-1 rounded-full flex items-center gap-1 shadow-sm font-sans">
                  {mat}
                  <button onClick={() => toggleFilter(selectedMaterials, setSelectedMaterials, mat)} className="text-gray-400 hover:text-maroon font-bold"><X className="w-3 h-3" /></button>
                </span>
              ))}

              {selectedGemstones.map(gem => (
                <span key={gem} className="bg-white border border-soft-beige text-xs text-charcoal px-3 py-1 rounded-full flex items-center gap-1 shadow-sm font-sans">
                  Gem: {gem}
                  <button onClick={() => toggleFilter(selectedGemstones, setSelectedGemstones, gem)} className="text-gray-400 hover:text-maroon font-bold"><X className="w-3 h-3" /></button>
                </span>
              ))}

              {selectedOccasions.map(occ => (
                <span key={occ} className="bg-white border border-soft-beige text-xs text-charcoal px-3 py-1 rounded-full flex items-center gap-1 shadow-sm font-sans">
                  {occ}
                  <button onClick={() => toggleFilter(selectedOccasions, setSelectedOccasions, occ)} className="text-gray-400 hover:text-maroon font-bold"><X className="w-3 h-3" /></button>
                </span>
              ))}

              {selectedGenders.map(g => (
                <span key={g} className="bg-white border border-soft-beige text-xs text-charcoal px-3 py-1 rounded-full flex items-center gap-1 shadow-sm font-sans">
                  {g}
                  <button onClick={() => toggleFilter(selectedGenders, setSelectedGenders, g)} className="text-gray-400 hover:text-maroon font-bold"><X className="w-3 h-3" /></button>
                </span>
              ))}

              {searchQuery && (
                <span className="bg-white border border-soft-beige text-xs text-charcoal px-3 py-1 rounded-full flex items-center gap-1 shadow-sm font-sans">
                  Search: "{searchQuery}"
                  <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-maroon font-bold"><X className="w-3 h-3" /></button>
                </span>
              )}

              <button 
                onClick={handleClearAllFilters}
                className="text-xs text-maroon hover:underline font-bold font-sans uppercase tracking-wider ml-1"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Catalog grid or list layout */}
          {sortedProducts.length === 0 ? (
            <div className="bg-white border border-soft-beige rounded-2xl p-16 text-center space-y-4">
              <div className="w-16 h-16 bg-ivory rounded-full flex items-center justify-center text-gold-mid mx-auto border border-soft-beige">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-charcoal">No Jewellery Matches Found</h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">Try refining your filter conditions, altering the price ranges, or clearing the search query to find matching pieces.</p>
              </div>
              <button 
                onClick={handleClearAllFilters}
                className="bg-maroon hover:bg-maroon-dark text-ivory text-xs uppercase font-bold tracking-widest py-3 px-6 rounded-xl transition shadow"
              >
                Clear All Filters
              </button>
            </div>
          ) : isGridView ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {sortedProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onQuickView={onQuickView}
                  onCompare={onCompare}
                />
              ))}
            </div>
          ) : (
            /* List View */
            <div className="space-y-4">
              {sortedProducts.map((product) => (
                <div 
                  key={product.id}
                  className="bg-white border border-soft-beige hover:border-gold-mid rounded-2xl overflow-hidden p-4 flex flex-col sm:flex-row gap-5 transition duration-300"
                >
                  <Link to={`/product/${product.id}`} className="w-full sm:w-44 aspect-square rounded-xl overflow-hidden bg-ivory flex-shrink-0">
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="text-[10px] text-gold-dark font-sans font-bold tracking-widest uppercase block mb-1">{product.category}</span>
                          <h4 className="font-serif text-lg font-bold text-charcoal">{product.name}</h4>
                        </div>
                        <span className="text-sm font-sans font-bold text-maroon bg-maroon/5 px-2.5 py-0.5 rounded-full">{product.availability}</span>
                      </div>

                      {/* Ratings */}
                      <div className="flex items-center gap-1 mt-1">
                        <div className="flex text-amber-500"><Star className="w-3.5 h-3.5 fill-current" /></div>
                        <span className="text-xs text-charcoal font-bold">{product.rating}</span>
                        <span className="text-[11px] text-gray-400">({product.reviewsCount} reviews)</span>
                      </div>

                      <p className="text-xs text-gray-500 font-light mt-3 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-gray-400 mt-2">
                        <span>Metal: <strong className="text-charcoal font-medium">{product.specifications.metal}</strong></span>
                        <span>Weight: <strong className="text-charcoal font-medium">{product.specifications.goldWeight}</strong></span>
                        {product.specifications.diamondWeight !== 'N/A' && <span>Diamond: <strong className="text-charcoal font-medium">{product.specifications.diamondWeight}</strong></span>}
                      </div>
                    </div>

                    <div className="flex justify-between items-baseline pt-4 border-t border-soft-beige/60 mt-4">
                      <div>
                        <span className="text-lg font-sans font-bold text-charcoal">₹{product.price.toLocaleString('en-IN')}</span>
                        {product.originalPrice && <span className="text-xs text-gray-400 line-through ml-2">₹{product.originalPrice.toLocaleString('en-IN')}</span>}
                      </div>
                      
                      <div className="flex gap-2">
                        <button 
                          onClick={() => onQuickView(product)}
                          className="bg-ivory hover:bg-gold-light text-gold-dark text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition"
                        >
                          Quick View
                        </button>
                        <button 
                          onClick={() => onCompare(product)}
                          className="border border-soft-beige hover:border-gold-mid text-charcoal text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                        >
                          Compare
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

        </section>

      </div>

      {/* Mobile filters slide-out drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden animate-fade-in">
          <div onClick={() => setShowMobileFilters(false)} className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"></div>
          
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-80 bg-white shadow-xl flex flex-col p-5 overflow-y-auto">
              <div className="flex justify-between items-center border-b border-soft-beige pb-3 mb-4">
                <h3 className="font-serif font-bold text-base text-charcoal flex items-center gap-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-gold-mid" /> Filters
                </h3>
                <button onClick={() => setShowMobileFilters(false)} className="p-1 hover:bg-ivory rounded-full text-charcoal"><X className="w-5 h-5" /></button>
              </div>

              {/* Duplicate Filter fields inside Mobile wrapper */}
              <div className="space-y-6">
                {/* Category Mobile */}
                <div>
                  <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-2">Category</h4>
                  <div className="space-y-2">
                    {['Rings', 'Earrings', 'Necklaces', 'Pendants', 'Bracelets', 'Bangles'].map((cat) => (
                      <label key={cat} className="flex items-center gap-2 text-xs text-gray-600">
                        <input 
                          type="checkbox" 
                          checked={selectedCategories.includes(cat)}
                          onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                          className="accent-maroon rounded w-4 h-4" 
                        />
                        <span>{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Mobile */}
                <div>
                  <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-2">Price</h4>
                  <div className="space-y-2">
                    {[
                      { label: 'Under ₹25k', value: 'under-25k' },
                      { label: '₹25k – ₹50k', value: '25k-50k' },
                      { label: '₹50k – ₹100k', value: '50k-100k' },
                      { label: 'Above ₹100k', value: 'above-100k' }
                    ].map((range) => (
                      <label key={range.value} className="flex items-center gap-2 text-xs text-gray-600">
                        <input 
                          type="checkbox" 
                          checked={selectedPriceRanges.includes(range.value)}
                          onChange={() => toggleFilter(selectedPriceRanges, setSelectedPriceRanges, range.value)}
                          className="accent-maroon rounded w-4 h-4" 
                        />
                        <span>{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Materials Mobile */}
                <div>
                  <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-2">Metal</h4>
                  <div className="space-y-2">
                    {['Gold', 'Diamond', 'Rose Gold', 'Platinum', 'Silver'].map((mat) => (
                      <label key={mat} className="flex items-center gap-2 text-xs text-gray-600">
                        <input 
                          type="checkbox" 
                          checked={selectedMaterials.includes(mat)}
                          onChange={() => toggleFilter(selectedMaterials, setSelectedMaterials, mat)}
                          className="accent-maroon rounded w-4 h-4" 
                        />
                        <span>{mat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => { handleClearAllFilters(); setShowMobileFilters(false); }}
                  className="w-full bg-ivory text-maroon text-xs uppercase font-bold py-3.5 rounded-xl border border-soft-beige mt-6"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
