import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../store';
import { CATEGORIES } from '../data';
import { SearchIcon, ShoppingCartIcon, HeartIcon, MenuIcon, XIcon, PencilIcon } from './Icons';

const Header = () => {
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-schol-bg py-4'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <PencilIcon className="w-8 h-8 text-schol-coral group-hover:rotate-12 transition-transform" />
                <span className="absolute -top-1 -right-1 text-schol-yellow text-xs">★</span>
              </div>
              <div className="flex flex-col">
                <h1 className="font-heading text-2xl md:text-3xl leading-none bg-gradient-to-r from-schol-coral to-schol-turquoise bg-clip-text text-transparent">
                  The Schol
                </h1>
                <span className="font-heading text-xl md:text-2xl leading-none text-schol-dark">Store</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {CATEGORIES.slice(0, 5).map(cat => (
                <div key={cat.id} className="group relative">
                  <Link 
                    to={`/category/${cat.slug}`}
                    className="font-sub text-schol-dark hover:text-schol-coral transition-colors py-2 block uppercase tracking-wide text-sm"
                  >
                    {cat.name}
                  </Link>
                  {/* Mega Menu Dropdown */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white rounded-2xl shadow-xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-schol-coral z-50">
                    <div className="grid grid-cols-3 gap-6">
                      <div className="col-span-1">
                        <h4 className="font-heading text-schol-coral mb-3">Popular in {cat.name}</h4>
                        <ul className="space-y-2">
                          {cat.subcategories?.map(sub => (
                            <li key={sub}>
                              <Link to={`/category/${cat.slug}`} className="text-gray-600 hover:text-schol-turquoise text-sm font-body hover:pl-2 transition-all">
                                {sub}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="col-span-2 bg-schol-green/20 rounded-xl p-4 flex items-center justify-between">
                         <div>
                            <span className="bg-schol-coral text-white text-xs font-bold px-2 py-1 rounded-full mb-2 inline-block">SALE</span>
                            <h3 className="font-heading text-lg mb-1">Back to School</h3>
                            <p className="text-xs text-gray-600 mb-2">Get 20% off all {cat.name} today!</p>
                            <Link to={`/category/${cat.slug}`} className="text-xs font-bold text-schol-coral underline">Shop Now</Link>
                         </div>
                         <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl">
                            🎒
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="hidden md:flex p-2 hover:bg-schol-green/20 rounded-full transition-colors text-schol-dark">
                <SearchIcon className="w-6 h-6" />
              </button>
              <Link to="/wishlist" className="hidden md:flex p-2 hover:bg-schol-pink/20 rounded-full transition-colors relative text-schol-dark">
                <HeartIcon className="w-6 h-6" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 bg-schol-coral text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2 hover:bg-schol-yellow/20 rounded-full transition-colors relative text-schol-dark"
              >
                <ShoppingCartIcon className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-schol-turquoise text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>
              <button 
                className="lg:hidden p-2 text-schol-dark"
                onClick={() => setMobileMenuOpen(true)}
              >
                <MenuIcon className="w-7 h-7" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setMobileMenuOpen(false)} />
      
      {/* Mobile Menu Panel */}
      <div className={`fixed top-0 right-0 w-[80%] max-w-[300px] h-full bg-white z-[70] transition-transform duration-300 shadow-2xl overflow-y-auto ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-2xl text-schol-dark">Menu</h2>
            <button onClick={() => setMobileMenuOpen(false)} className="text-gray-500">
              <XIcon className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="space-y-4">
            {CATEGORIES.map(cat => (
              <div key={cat.id} className="border-b border-gray-100 pb-2">
                <Link 
                  to={`/category/${cat.slug}`} 
                  className="font-sub text-lg text-schol-dark block mb-2"
                >
                  {cat.name}
                </Link>
                <div className="pl-4 space-y-2">
                  {cat.subcategories?.map(sub => (
                    <Link key={sub} to={`/category/${cat.slug}`} className="block text-sm text-gray-500 font-body">
                      {sub}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
