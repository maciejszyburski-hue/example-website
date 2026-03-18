import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { MenuItem } from '../data/menu';
import { getUpsellRecommendations } from '../services/gemini';
import MenuItemCard from '../components/MenuItemCard';
import { Minus, Plus, Trash2, CreditCard, MapPin, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Order() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [upsells, setUpsells] = useState<MenuItem[]>([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    if (cart.length > 0) {
      getUpsellRecommendations(cart).then(setUpsells);
    }
  }, [cart.length]); // Only re-run if item count changes to avoid thrashing

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate API call
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      clearCart();
    }, 2000);
  };

  if (orderComplete) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-xl text-gray-600 mb-8">Your order #12345 has been placed successfully.</p>
        <div className="bg-gray-50 p-6 rounded-2xl max-w-md mx-auto mb-8">
          <p className="font-bold text-lg mb-2">Estimated Time</p>
          <p className="text-3xl font-bold text-mcd-black">15-20 mins</p>
        </div>
        <Link to="/" className="inline-block bg-mcd-yellow text-mcd-black font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Your basket is empty</h1>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/menu" className="inline-block bg-mcd-red text-white font-bold px-8 py-3 rounded-full hover:bg-red-700 transition-colors">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Column: Order Details */}
        <div className="flex-grow space-y-8">
          
          {/* Order Type Toggle */}
          <div className="bg-white p-1 rounded-xl border border-gray-200 flex">
            <button
              onClick={() => setOrderType('pickup')}
              className={`flex-1 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                orderType === 'pickup' ? 'bg-mcd-black text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <MapPin className="w-5 h-5" /> Pickup
            </button>
            <button
              onClick={() => setOrderType('delivery')}
              className={`flex-1 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                orderType === 'delivery' ? 'bg-mcd-black text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <Clock className="w-5 h-5" /> Delivery
            </button>
          </div>

          {/* Cart Items */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold">Your Items</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {cart.map(item => (
                <div key={item.id} className="p-6 flex gap-4 sm:gap-6">
                  <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-4">{item.calories} Cal</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-gray-200 rounded-full">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upsells */}
          {upsells.length > 0 && (
            <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <span className="bg-mcd-yellow px-2 py-1 rounded text-xs uppercase tracking-wide">Recommended</span>
                Complete your meal
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {upsells.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex gap-4 items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="flex-grow">
                      <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-mcd-red">${item.price}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)} // Add to cart
                          className="bg-gray-100 hover:bg-mcd-yellow p-1.5 rounded-full transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Summary & Payment */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (8%)</span>
                <span>${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
              {orderType === 'delivery' && (
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>$3.99</span>
                </div>
              )}
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${(cartTotal * 1.08 + (orderType === 'delivery' ? 3.99 : 0)).toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                  <CreditCard className="w-5 h-5 text-gray-500" />
                  <span className="font-bold text-sm">Payment Method</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-black text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1">
                     Apple Pay
                  </button>
                  <button className="flex-1 bg-white border border-gray-300 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1">
                     Card
                  </button>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-mcd-yellow text-mcd-black font-bold py-4 rounded-xl shadow-lg hover:bg-yellow-400 transition-all transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isCheckingOut ? (
                  <span className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  `Place Order - $${(cartTotal * 1.08 + (orderType === 'delivery' ? 3.99 : 0)).toFixed(2)}`
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
