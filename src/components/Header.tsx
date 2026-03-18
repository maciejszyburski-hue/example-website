import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header() {
  const location = useLocation();
  const { cartCount, setIsCartOpen } = useCart();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <div className="w-10 h-10 bg-mcd-red rounded-md flex items-center justify-center mr-2">
              <span className="text-mcd-yellow font-bold text-2xl leading-none pb-1">M</span>
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">McDonald's</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {[
              { name: 'Home', path: '/' },
              { name: 'Menu', path: '/menu' },
              { name: 'Promotions', path: '/promotions' },
              { name: 'About', path: '/about' },
              { name: 'Book a Party', path: '/reservation' },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-mcd-red ${
                  isActive(item.path) ? 'text-mcd-red' : 'text-gray-700'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Link to="/locator" className="hidden sm:flex items-center text-sm font-medium text-gray-700 hover:text-mcd-red">
              <MapPin className="w-5 h-5 mr-1" />
              <span className="hidden lg:inline">Locate</span>
            </Link>
            
            <button className="p-2 text-gray-700 hover:text-mcd-red transition-colors">
              <Search className="w-6 h-6" />
            </button>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-700 hover:text-mcd-red transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-mcd-red rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="hidden sm:inline-flex items-center justify-center px-6 py-2 border border-transparent text-sm font-bold rounded-full text-mcd-black bg-mcd-yellow hover:bg-yellow-400 transition-colors shadow-sm"
            >
              Order Now
            </button>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-gray-700">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
