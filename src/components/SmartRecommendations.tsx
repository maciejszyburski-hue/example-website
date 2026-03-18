import React, { useEffect, useState } from 'react';
import { MenuItem } from '../data/menu';
import { getGeminiRecommendations } from '../services/gemini';
import MenuItemCard from './MenuItemCard';
import { Sparkles } from 'lucide-react';

export default function SmartRecommendations() {
  const [recommendations, setRecommendations] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      const now = new Date();
      const context = {
        timeOfDay: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        dayOfWeek: now.toLocaleDateString([], { weekday: 'long' }),
        weather: 'Sunny' // Placeholder - in a real app we'd fetch this
      };

      const items = await getGeminiRecommendations(context);
      setRecommendations(items);
      setLoading(false);
    };

    fetchRecommendations();
  }, []);

  if (loading) return (
    <div className="py-8 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-64 bg-gray-200 rounded-2xl"></div>
        ))}
      </div>
    </div>
  );

  if (recommendations.length === 0) return null;

  return (
    <section className="py-12 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl my-8 px-6 border border-yellow-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-mcd-yellow p-2 rounded-full text-mcd-black">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-mcd-black">Picked for You</h2>
          <p className="text-sm text-gray-600">Based on the time of day and local trends</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map(item => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
