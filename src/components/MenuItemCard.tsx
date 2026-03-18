import React from 'react';
import { MenuItem } from '../data/menu';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full">
      <div className="h-48 overflow-hidden relative bg-gray-50">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {item.popular && (
          <span className="absolute top-3 left-3 bg-mcd-yellow text-mcd-black text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide shadow-sm">
            Popular
          </span>
        )}
        {item.tags.includes('Spicy') && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide shadow-sm">
            Spicy
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
          <span className="font-bold text-mcd-red ml-2">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-xs text-gray-500 mb-2">{item.calories} Cal</p>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">{item.description}</p>
        
        <div className="mt-auto pt-4 border-t border-gray-50">
          <button 
            onClick={() => addToCart(item)}
            className="w-full py-2.5 rounded-full bg-white border border-gray-200 font-bold text-mcd-black hover:bg-mcd-red hover:text-white hover:border-mcd-red transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-md"
          >
            <Plus className="w-4 h-4" />
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}
