import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';

export default function Promotions() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Exclusive Deals & Offers</h1>
        <p className="text-xl text-gray-600">Download the app to unlock even more savings.</p>
      </div>

      {/* Hero Deal */}
      <div className="relative rounded-3xl overflow-hidden bg-mcd-black text-white mb-16 shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=2669&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
        <div className="relative p-8 md:p-16 flex flex-col items-start max-w-2xl">
          <span className="bg-mcd-red text-white font-bold px-4 py-1 rounded-full text-sm mb-6 uppercase tracking-wide">
            Ending Soon
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Free Big Mac® with $1 purchase
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Join MyMcDonald's Rewards and get a free Big Mac with your first purchase of $1 or more. New members only.
          </p>
          <div className="flex items-center gap-4 mb-8 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
            <Clock className="w-6 h-6 text-mcd-yellow" />
            <div>
              <p className="text-xs text-gray-300 uppercase font-bold">Offer Expires In</p>
              <p className="text-xl font-mono font-bold">04 : 12 : 45</p>
            </div>
          </div>
          <button className="bg-mcd-yellow text-mcd-black px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-colors">
            Claim Offer in App
          </button>
        </div>
      </div>

      {/* Deal Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: "$0.99 Any Size Coffee",
            desc: "Start your morning right with a premium roast coffee.",
            img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2671&auto=format&fit=crop",
            color: "bg-orange-50"
          },
          {
            title: "20% Off Your Order",
            desc: "Valid on orders over $10. Mobile order and pay only.",
            img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=2671&auto=format&fit=crop",
            color: "bg-blue-50"
          },
          {
            title: "Free Fries Friday",
            desc: "Get free medium fries with any $1 purchase, every Friday.",
            img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=2525&auto=format&fit=crop",
            color: "bg-yellow-50"
          }
        ].map((deal, i) => (
          <div key={i} className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group ${deal.color}`}>
            <div className="h-48 overflow-hidden">
              <img src={deal.img} alt={deal.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-3">{deal.title}</h3>
              <p className="text-gray-600 mb-6">{deal.desc}</p>
              <button className="flex items-center gap-2 font-bold text-mcd-black hover:gap-3 transition-all">
                View Details <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
