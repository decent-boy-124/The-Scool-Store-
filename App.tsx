import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './store';
import Header from './components/Header';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import CartSidebar from './components/CartSidebar';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="bg-schol-dark text-white pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-8 mb-12">
        <div>
          <h2 className="font-heading text-2xl mb-4 text-schol-yellow">The Schol Store</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Where Fun Meets Learning! We provide the best educational toys and supplies for the next generation of geniuses.
          </p>
        </div>
        <div>
          <h3 className="font-sub text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-schol-turquoise">About Us</a></li>
            <li><a href="#" className="hover:text-schol-turquoise">Contact</a></li>
            <li><a href="#" className="hover:text-schol-turquoise">Shipping Info</a></li>
            <li><a href="#" className="hover:text-schol-turquoise">Returns</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-sub text-lg mb-4">Categories</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-schol-turquoise">School Bags</a></li>
            <li><a href="#" className="hover:text-schol-turquoise">Toys & Games</a></li>
            <li><a href="#" className="hover:text-schol-turquoise">Stationery</a></li>
            <li><a href="#" className="hover:text-schol-turquoise">Sale</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-sub text-lg mb-4">Newsletter</h3>
          <div className="flex gap-2">
            <input type="email" placeholder="Email address" className="bg-gray-800 border-none rounded-lg px-4 py-2 text-sm w-full text-white" />
            <button className="bg-schol-coral hover:bg-white hover:text-schol-coral text-white px-4 py-2 rounded-lg font-bold transition-colors">Go</button>
          </div>
          <div className="mt-6 flex gap-4 text-2xl">
             <span className="cursor-pointer hover:text-schol-yellow hover:scale-110 transition-transform">📷</span>
             <span className="cursor-pointer hover:text-schol-yellow hover:scale-110 transition-transform">📘</span>
             <span className="cursor-pointer hover:text-schol-yellow hover:scale-110 transition-transform">🐦</span>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
        &copy; 2025 The Schol Store. Made with 🧡 for kids.
      </div>
    </div>
  </footer>
);

const App = () => {
  return (
    <StoreProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="bg-schol-bg min-h-screen flex flex-col font-body text-schol-dark">
          <Header />
          <CartSidebar />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:slug" element={<CategoryPage />} />
              {/* Product detail would go here, mapped to same structure */}
              <Route path="/product/:id" element={<div className="pt-32 text-center text-2xl">Product Detail Page Placeholder</div>} />
              <Route path="/wishlist" element={<div className="pt-32 text-center text-2xl">Wishlist Page Placeholder</div>} />
            </Routes>
          </main>

          <Footer />
        </div>
      </HashRouter>
    </StoreProvider>
  );
};

export default App;
