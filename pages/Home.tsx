import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';
import { RocketCountdown, PandaCountdown, BusCountdown } from '../components/Countdowns';
import { ArrowRightIcon } from '../components/Icons';

const Home = () => {
  // Target date for countdowns (24 hours from now)
  const targetDate = new Date(new Date().getTime() + 24 * 60 * 60 * 1000);

  return (
    <div className="min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="relative bg-schol-bg overflow-hidden py-12 md:py-20">
        {/* Decorative Background Elements */}
        <div className="absolute top-10 left-10 text-6xl opacity-10 animate-float">✏️</div>
        <div className="absolute bottom-20 right-10 text-6xl opacity-10 animate-wiggle">🎨</div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-schol-yellow/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-schol-turquoise/10 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6 text-center md:text-left">
            <span className="inline-block bg-schol-yellow text-schol-dark font-bold px-4 py-2 rounded-full transform -rotate-2">
              🎉 Back to School Specials!
            </span>
            <h1 className="font-heading text-5xl md:text-7xl leading-tight text-schol-dark">
              Make Learning <br/>
              <span className="text-schol-coral">Super Fun!</span>
            </h1>
            <p className="font-body text-xl text-gray-600 max-w-lg mx-auto md:mx-0">
              Discover the coolest toys, colorful stationery, and stylish bags for your little genius.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/category/bags" className="bg-schol-coral text-white font-sub text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                Shop Now <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link to="/category/toys" className="bg-white text-schol-dark border-2 border-schol-dark font-sub text-lg px-8 py-4 rounded-full shadow hover:bg-gray-50 transition-all">
                View Toys
              </Link>
            </div>
          </div>
          
          {/* Hero Right: Countdown Showcase */}
          <div className="relative">
             <div className="bg-white/50 backdrop-blur-xl p-8 rounded-[3rem] border border-white shadow-2xl relative">
                <div className="absolute -top-6 -right-6 bg-schol-turquoise text-white font-heading text-xl w-24 h-24 rounded-full flex items-center justify-center transform rotate-12 shadow-lg z-20 border-4 border-white">
                  50% <br/> OFF
                </div>
                <h3 className="font-heading text-2xl text-center mb-6 text-schol-dark">Offer Ends In...</h3>
                <div className="grid gap-6">
                  <RocketCountdown targetDate={targetDate} />
                  {/* Hidden on mobile, shown on larger screens for variety */}
                  <div className="hidden md:block">
                    <BusCountdown targetDate={targetDate} />
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Features Stripe */}
      <div className="bg-schol-dark py-8 transform -skew-y-2 origin-left scale-110 border-y-4 border-schol-yellow overflow-hidden">
        <div className="container mx-auto flex justify-around items-center text-white font-heading text-xl md:text-2xl transform skew-y-2">
          <div className="flex items-center gap-2"><span className="text-schol-yellow">🚚</span> Fast Shipping</div>
          <div className="hidden md:flex items-center gap-2"><span className="text-schol-turquoise">🛡️</span> Safe Materials</div>
          <div className="flex items-center gap-2"><span className="text-schol-pink">↩️</span> Easy Returns</div>
        </div>
      </div>

      {/* New Arrivals Grid */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-sub text-schol-coral text-lg mb-2 block">Fresh in Stock</span>
            <h2 className="font-heading text-4xl text-schol-dark">New Arrivals</h2>
          </div>
          <Link to="/category/new" className="hidden md:flex items-center gap-2 text-schol-dark font-bold hover:text-schol-turquoise transition-colors">
            See All Products <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="py-20 bg-schol-mint/30 relative overflow-hidden">
         <div className="container mx-auto px-4">
            <div className="bg-schol-coral rounded-[3rem] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
               {/* Pattern Overlay */}
               <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
               
               <div className="relative z-10 text-white max-w-lg text-center md:text-left">
                  <h2 className="font-heading text-4xl md:text-6xl mb-4">Mega Flash Sale!</h2>
                  <p className="font-body text-xl opacity-90 mb-8">Grab your favorites before the panda closes the box!</p>
                  <Link to="/category/sale" className="bg-white text-schol-coral font-bold py-4 px-10 rounded-full inline-block hover:scale-105 transition-transform shadow-lg">
                    Shop The Sale
                  </Link>
               </div>
               
               <div className="relative z-10 w-full md:w-auto min-w-[300px]">
                 <PandaCountdown targetDate={targetDate} />
               </div>
            </div>
         </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="font-heading text-4xl text-schol-dark text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
           {[
             { name: 'Bags', color: 'bg-schol-pink', icon: '🎒', slug: 'bags' },
             { name: 'Stationery', color: 'bg-schol-turquoise', icon: '✏️', slug: 'stationery' },
             { name: 'Lunch', color: 'bg-schol-yellow', icon: '🥪', slug: 'lunch' },
             { name: 'Toys', color: 'bg-schol-mint', icon: '🧸', slug: 'toys' },
             { name: 'Clothing', color: 'bg-schol-coral', icon: '👕', slug: 'clothing' },
             { name: 'Shoes', color: 'bg-schol-green', icon: '👟', slug: 'shoes' },
           ].map((cat, i) => (
             <Link key={i} to={`/category/${cat.slug}`} className="group relative rounded-2xl overflow-hidden aspect-[3/4] transition-transform hover:-translate-y-2">
                <div className={`absolute inset-0 ${cat.color} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                   <span className="text-4xl mb-4 transform group-hover:scale-125 transition-transform">{cat.icon}</span>
                   <span className="font-heading text-xl tracking-wider">{cat.name}</span>
                </div>
             </Link>
           ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
