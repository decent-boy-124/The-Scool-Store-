import React from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data';
import ProductCard from '../components/ProductCard';

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  
  // Basic filtering logic
  const categoryName = slug === 'new' ? 'New Arrivals' : slug === 'sale' ? 'Super Sale' : CATEGORIES.find(c => c.slug === slug)?.name || 'All Products';
  
  const filteredProducts = PRODUCTS.filter(p => {
    if (slug === 'new') return p.isNew;
    if (slug === 'sale') return p.isSale;
    if (!slug) return true;
    // Map slug to category name in data (simplified matching)
    const catObj = CATEGORIES.find(c => c.slug === slug);
    return catObj ? p.category === catObj.name : true;
  });

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      {/* Header */}
      <div className="bg-schol-yellow/10 rounded-3xl p-8 mb-12 text-center border-2 border-schol-yellow border-dashed">
        <h1 className="font-heading text-4xl md:text-5xl text-schol-dark mb-4">{categoryName}</h1>
        <p className="text-gray-600 font-body">Found {filteredProducts.length} fun items for you!</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar (Simple) */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-8">
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="font-heading text-lg mb-4">Price Range</h3>
             <div className="space-y-2">
               <label className="flex items-center gap-2 text-sm text-gray-600">
                 <input type="checkbox" className="rounded text-schol-coral focus:ring-schol-coral" /> Under $20
               </label>
               <label className="flex items-center gap-2 text-sm text-gray-600">
                 <input type="checkbox" className="rounded text-schol-coral focus:ring-schol-coral" /> $20 - $50
               </label>
               <label className="flex items-center gap-2 text-sm text-gray-600">
                 <input type="checkbox" className="rounded text-schol-coral focus:ring-schol-coral" /> $50+
               </label>
             </div>
           </div>

           <div className="bg-schol-turquoise/10 p-6 rounded-2xl border border-schol-turquoise/20">
              <h3 className="font-heading text-lg mb-2 text-schol-dark">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">Our friendly support team is here!</p>
              <button className="w-full bg-white text-schol-turquoise font-bold py-2 rounded-lg text-sm hover:bg-schol-turquoise hover:text-white transition-colors">Chat Now</button>
           </div>
        </div>

        {/* Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl">
              <span className="text-4xl block mb-4">🕵️‍♀️</span>
              <h3 className="font-heading text-xl text-gray-400">No products found here.</h3>
              <p className="text-gray-400">Try checking back later!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
