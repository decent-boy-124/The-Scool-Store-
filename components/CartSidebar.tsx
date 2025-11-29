import React from 'react';
import { useStore } from '../store';
import { XIcon } from './Icons';

const CartSidebar = () => {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, cartTotal } = useStore();

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transform transition-transform duration-300 flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-schol-bg">
          <h2 className="font-heading text-2xl text-schol-dark">Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <XIcon className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
             <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                <span className="text-6xl mb-4">🛒</span>
                <p className="font-heading text-xl">Your cart is empty!</p>
                <button onClick={() => setIsCartOpen(false)} className="mt-4 text-schol-coral font-bold hover:underline">Start Shopping</button>
             </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 border border-gray-200">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-schol-dark line-clamp-1">{item.name}</h3>
                  <p className="text-schol-coral font-sub mb-2">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold"
                    >-</button>
                    <span className="font-sub w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold"
                    >+</button>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto text-xs text-red-400 hover:text-red-600 underline"
                    >Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500 font-bold">Total</span>
              <span className="font-heading text-2xl text-schol-dark">${cartTotal.toFixed(2)}</span>
            </div>
            <button className="w-full bg-schol-dark text-white font-heading py-4 rounded-xl hover:bg-schol-turquoise transition-colors shadow-lg">
              Checkout Now
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">Free shipping on orders over $50!</p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
