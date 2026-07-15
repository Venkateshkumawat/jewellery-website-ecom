/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { Catalogue } from './pages/Catalogue';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Confirmation } from './pages/Confirmation';
import { Auth } from './pages/Auth';
import { Account } from './pages/Account';
import { Wishlist } from './pages/Wishlist';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// Modals / Overlays
import { ToastsContainer } from './components/ToastsContainer';
import { QuickViewModal } from './components/QuickViewModal';
import { ComparisonModal } from './components/ComparisonModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { CartDrawer } from './components/CartDrawer';
import { Product } from './types';

export default function App() {
  // Global modal state hooks
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Trigger quick view preview
  const handleOpenQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleOpenCompareWithProduct = (product: Product) => {
    // If we want to add to comparison list automatically and open modal
    setIsCompareOpen(true);
  };

  return (
    <ShopProvider>
      <Router>
        <div className="min-h-screen bg-ivory text-charcoal flex flex-col justify-between selection:bg-gold-light/40 select-none">
          
          {/* Header element */}
          <Navbar 
            onOpenCart={() => setIsCartOpen(true)}
            onOpenCompare={() => setIsCompareOpen(true)}
          />

          {/* Core Body Container / Router Switches */}
          <main className="flex-grow">
            <Routes>
              {/* Home */}
              <Route 
                path="/" 
                element={
                  <Home 
                    onQuickView={handleOpenQuickView} 
                    onCompare={handleOpenCompareWithProduct}
                  />
                } 
              />
              
              {/* Catalogue Listing */}
              <Route 
                path="/catalogue" 
                element={
                  <Catalogue 
                    onQuickView={handleOpenQuickView} 
                    onCompare={handleOpenCompareWithProduct}
                  />
                } 
              />

              {/* Product Specifications details */}
              <Route 
                path="/product/:id" 
                element={
                  <ProductDetails 
                    onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
                    onQuickView={handleOpenQuickView} 
                    onCompare={handleOpenCompareWithProduct}
                  />
                } 
              />

              {/* Cart */}
              <Route path="/cart" element={<Cart />} />

              {/* Checkout Wizard */}
              <Route path="/checkout" element={<Checkout />} />

              {/* Order Success Confirmation */}
              <Route path="/confirmation" element={<Confirmation />} />

              {/* Auth Login and register */}
              <Route path="/login" element={<Auth />} />
              <Route path="/signin" element={<Auth />} />

              {/* Account Profiler Dashboard */}
              <Route path="/account" element={<Account />} />

              {/* Standalone Wishlist */}
              <Route 
                path="/wishlist" 
                element={
                  <Wishlist 
                    onQuickView={handleOpenQuickView} 
                    onCompare={handleOpenCompareWithProduct}
                  />
                } 
              />

              {/* Fallback About Backstory pages */}
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Global Modal Overlays rendering dynamically */}
          <QuickViewModal 
            product={quickViewProduct}
            isOpen={isQuickViewOpen}
            onClose={() => { setQuickViewProduct(null); setIsQuickViewOpen(false); }}
            onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
          />

          <ComparisonModal 
            isOpen={isCompareOpen}
            onClose={() => setIsCompareOpen(false)}
          />

          <SizeGuideModal 
            isOpen={isSizeGuideOpen}
            onClose={() => setIsSizeGuideOpen(false)}
          />

          <CartDrawer 
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
          />

          {/* Notification System */}
          <ToastsContainer />

        </div>
      </Router>
    </ShopProvider>
  );
}
