import React from 'react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-mcd-red text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2565&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-start">
          <span className="bg-mcd-yellow text-mcd-black font-bold px-4 py-1 rounded-full text-sm mb-6 uppercase tracking-wide">
            Limited Time Offer
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            The New <br/>
            <span className="text-mcd-yellow">Smoky BLT</span> <br/>
            Quarter Pounder
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl font-medium">
            100% fresh beef, applewood smoked bacon, and our signature smoky sauce.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-mcd-yellow text-mcd-black hover:bg-white transition-colors px-8 py-4 rounded-full font-bold text-lg shadow-lg transform hover:scale-105 duration-200">
              Order Now
            </button>
            <button className="bg-white/10 backdrop-blur-md border-2 border-white text-white hover:bg-white hover:text-mcd-red transition-colors px-8 py-4 rounded-full font-bold text-lg">
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Featured Favorites */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Trending Now</h2>
              <p className="text-gray-600">Customers in your area are loving these.</p>
            </div>
            <a href="/menu" className="text-mcd-red font-bold hover:underline hidden md:block">View Full Menu →</a>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Big Mac", price: "$5.99", cal: "550", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop" },
              { name: "World Famous Fries", price: "$3.49", cal: "220", img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=2525&auto=format&fit=crop" },
              { name: "Spicy McCrispy", price: "$6.29", cal: "530", img: "https://images.unsplash.com/photo-1619250907688-64673d328327?q=80&w=2600&auto=format&fit=crop" },
              { name: "Oreo McFlurry", price: "$4.19", cal: "510", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=987&auto=format&fit=crop" }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100">
                <div className="h-48 overflow-hidden relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-mcd-yellow transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                  </button>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <span className="font-bold text-mcd-red">{item.price}</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">{item.cal} Cal</p>
                  <button className="w-full py-2 rounded-full border border-gray-200 font-semibold hover:bg-mcd-red hover:text-white hover:border-mcd-red transition-colors text-sm">
                    Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <a href="/menu" className="text-mcd-red font-bold hover:underline">View Full Menu →</a>
          </div>
        </div>
      </section>

      {/* App Download Banner */}
      <section className="bg-mcd-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Get exclusive deals in the app</h2>
              <p className="text-gray-300 text-lg mb-8">
                Download the McDonald's app for mobile ordering, exclusive daily deals, and rewards points on every purchase.
              </p>
              <div className="flex gap-4">
                <button className="bg-white text-black px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 12.6c-.2-2.3 2.1-3.4 2.2-3.5-.1-.4-2.8-9.6-9.4-9.6-2.4 0-4.7 1.4-5.9 1.4-1.3 0-3.3-1.4-5.4-1.4-5.6 0-8.6 4.1-8.6 9.9 0 7.9 4.9 16.5 10.7 16.5 2.1 0 2.9-1.3 5.5-1.3 2.5 0 3.2 1.3 5.4 1.3 2.2 0 4.5-4 5.7-8.9-.1 0-3.3-1.2-3.2-4.4zM15.3 2.4c1.1-1.3 1.8-3.2 1.6-4.8-1.5.1-3.4 1-4.4 2.3-1 1.2-1.8 3.1-1.6 4.8 1.7.1 3.6-.9 4.4-2.3z"/></svg>
                  App Store
                </button>
                <button className="bg-white text-black px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/></svg>
                  Google Play
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
               {/* Placeholder for App Image */}
               <div className="w-64 h-96 bg-gray-800 rounded-3xl border-8 border-gray-700 flex items-center justify-center shadow-2xl rotate-[-5deg]">
                  <span className="text-gray-500 font-mono">App Preview</span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
