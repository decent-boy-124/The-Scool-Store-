import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useStore } from '../store';
import { ShoppingCartIcon, HeartIcon, StarIcon, SearchIcon } from './Icons';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative bg-white rounded-3xl p-4 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isSale && (
          <span className="bg-schol-coral text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm animate-pulse">
            SALE
          </span>
        )}
        {product.isNew && (
          <span className="bg-schol-turquoise text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            NEW
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button 
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product.id);
        }}
        className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white text-schol-pink transition-all shadow-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
      >
        <HeartIcon className="w-5 h-5" fill={isWishlisted} />
      </button>

      {/* Image Area */}
      <Link to={`/product/${product.id}`} className="block relative aspect-square rounded-2xl overflow-hidden mb-4 bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        {/* Quick View Overlay */}
        <div className={`absolute inset-0 bg-black/20 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
           <button className="bg-white text-schol-dark font-bold py-2 px-4 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform shadow-lg hover:bg-schol-yellow">
             <SearchIcon className="w-4 h-4" /> Quick View
           </button>
        </div>
      </Link>

      {/* Content */}
      <div>
        <div className="text-xs text-gray-500 font-bold uppercase mb-1 tracking-wider">{product.category}</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-heading text-lg text-schol-dark leading-tight mb-2 hover:text-schol-coral transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <StarIcon 
              key={i} 
              className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-schol-yellow' : 'text-gray-300'}`} 
              fill={i < Math.floor(product.rating)} 
            />
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through decoration-red-400 decoration-2">${product.originalPrice.toFixed(2)}</span>
            )}
            <span className="font-sub text-xl text-schol-dark">${product.price.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={() => addToCart(product)}
            className="w-10 h-10 rounded-full bg-schol-dark text-white flex items-center justify-center hover:bg-schol-turquoise hover:scale-110 transition-all shadow-md group-hover:animate-bounce"
          >
            <ShoppingCartIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
