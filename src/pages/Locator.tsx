import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

const STORES = [
  {
    id: 1,
    address: "123 Main Street, San Francisco, CA",
    distance: "0.5 miles",
    status: "Open Now",
    closes: "11:00 PM",
    features: ["Drive-Thru", "Mobile Order & Pay", "Indoor Dining"],
    coords: { x: 40, y: 30 }
  },
  {
    id: 2,
    address: "450 Market St, San Francisco, CA",
    distance: "1.2 miles",
    status: "Open Now",
    closes: "24 Hours",
    features: ["24/7", "McDelivery", "WiFi"],
    coords: { x: 60, y: 50 }
  },
  {
    id: 3,
    address: "789 Mission St, San Francisco, CA",
    distance: "1.8 miles",
    status: "Open Now",
    closes: "10:00 PM",
    features: ["PlayPlace", "Indoor Dining"],
    coords: { x: 20, y: 70 }
  }
];

export default function Locator() {
  const [selectedStore, setSelectedStore] = useState<number | null>(null);

  return (
    <div className="flex flex-col h-[calc(100vh-80px)]">
      <div className="flex-grow flex flex-col md:flex-row">
        {/* Sidebar List */}
        <div className="w-full md:w-96 bg-white border-r border-gray-200 flex flex-col h-full overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold mb-4">Find a McDonald's</h1>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Zip code or city" 
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-full border-none focus:ring-2 focus:ring-mcd-yellow outline-none"
              />
              <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
            </div>
            <button className="mt-3 text-mcd-red font-bold text-sm flex items-center gap-1">
              <Navigation className="w-4 h-4" /> Use my current location
            </button>
          </div>
          
          <div className="flex-grow overflow-y-auto">
            {STORES.map(store => (
              <div 
                key={store.id}
                onClick={() => setSelectedStore(store.id)}
                className={`p-6 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${selectedStore === store.id ? 'bg-yellow-50 border-l-4 border-l-mcd-yellow' : ''}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900">{store.address}</h3>
                  <span className="text-sm font-medium text-gray-500">{store.distance}</span>
                </div>
                <div className="flex items-center gap-2 text-sm mb-3">
                  <span className="text-green-600 font-bold">{store.status}</span>
                  <span className="text-gray-500">• Closes {store.closes}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {store.features.map(feat => (
                    <span key={feat} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {feat}
                    </span>
                  ))}
                </div>
                {selectedStore === store.id && (
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 bg-mcd-black text-white py-2 rounded-lg text-sm font-bold">Order Here</button>
                    <button className="flex-1 border border-gray-300 py-2 rounded-lg text-sm font-bold">Directions</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Map Area */}
        <div className="flex-grow bg-gray-100 relative">
          {/* Simulated Map */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop')] bg-cover bg-center opacity-50 grayscale"></div>
          
          {/* Pins */}
          {STORES.map(store => (
            <button
              key={store.id}
              onClick={() => setSelectedStore(store.id)}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-110 ${
                selectedStore === store.id ? 'z-10 scale-125' : 'z-0'
              }`}
              style={{ left: `${store.coords.x}%`, top: `${store.coords.y}%` }}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                selectedStore === store.id ? 'bg-mcd-red text-white' : 'bg-white text-mcd-black'
              }`}>
                <span className="font-bold text-lg">M</span>
              </div>
              {selectedStore === store.id && (
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded shadow-md whitespace-nowrap text-xs font-bold">
                  {store.distance}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
