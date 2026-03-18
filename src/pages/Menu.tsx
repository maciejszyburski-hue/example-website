import React, { useState, useMemo } from 'react';
import { menuItems, Category } from '../data/menu';
import MenuItemCard from '../components/MenuItemCard';
import SmartRecommendations from '../components/SmartRecommendations';
import { Filter } from 'lucide-react';
import { clsx } from 'clsx';

const CATEGORIES: Category[] = ['Burgers', 'Chicken', 'Sides', 'Drinks', 'Desserts', 'Breakfast'];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [filters, setFilters] = useState({
    vegetarian: false,
    vegan: false,
    glutenFree: false,
  });

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      // Category Filter
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;

      // Dietary Filters
      if (filters.vegetarian && !item.tags.includes('Vegetarian')) return false;
      if (filters.vegan && !item.tags.includes('Vegan')) return false;
      if (filters.glutenFree && !item.tags.includes('Gluten-Free')) return false;

      return true;
    });
  }, [activeCategory, filters]);

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Smart Recommendations Section */}
      <SmartRecommendations />

      <div className="flex flex-col md:flex-row gap-8 mt-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" /> Filters
              </h3>
              <div className="space-y-3">
                {[
                  { key: 'vegetarian', label: 'Vegetarian' },
                  { key: 'vegan', label: 'Vegan' },
                  { key: 'glutenFree', label: 'Gluten-Free' },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center space-x-3 cursor-pointer group">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        checked={filters[key as keyof typeof filters]}
                        onChange={() => toggleFilter(key as keyof typeof filters)}
                        className="peer sr-only"
                      />
                      <div className="w-5 h-5 border-2 border-gray-300 rounded transition-colors peer-checked:bg-mcd-red peer-checked:border-mcd-red"></div>
                      <svg className="absolute top-1 left-1 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span className="text-gray-700 group-hover:text-mcd-black transition-colors">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="hidden md:block">
              <h3 className="font-bold text-xl mb-4">Categories</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setActiveCategory('All')}
                  className={clsx(
                    "w-full text-left px-4 py-2 rounded-lg transition-colors",
                    activeCategory === 'All' ? "bg-mcd-red text-white font-bold" : "hover:bg-gray-100 text-gray-700"
                  )}
                >
                  All Items
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={clsx(
                      "w-full text-left px-4 py-2 rounded-lg transition-colors",
                      activeCategory === cat ? "bg-mcd-red text-white font-bold" : "hover:bg-gray-100 text-gray-700"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-grow">
          {/* Mobile Categories (Horizontal Scroll) */}
          <div className="md:hidden flex overflow-x-auto pb-4 mb-6 gap-2 no-scrollbar">
            <button
              onClick={() => setActiveCategory('All')}
              className={clsx(
                "flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors",
                activeCategory === 'All' ? "bg-mcd-red text-white" : "bg-gray-100 text-gray-700"
              )}
            >
              All Items
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={clsx(
                  "flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors",
                  activeCategory === cat ? "bg-mcd-red text-white" : "bg-gray-100 text-gray-700"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">{activeCategory === 'All' ? 'Full Menu' : activeCategory}</h1>
            <span className="text-gray-500">{filteredItems.length} items</span>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map(item => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl">
              <p className="text-xl text-gray-500 font-medium">No items match your filters.</p>
              <button 
                onClick={() => {
                  setFilters({ vegetarian: false, vegan: false, glutenFree: false });
                  setActiveCategory('All');
                }}
                className="mt-4 text-mcd-red font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
