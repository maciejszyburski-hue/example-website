import React from 'react';
import { Leaf, Heart, Users, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1593005510329-8a4035a7238f?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Purpose</h1>
          <p className="text-xl md:text-2xl font-medium">
            To feed and foster communities. We believe in being a good neighbor and sourcing quality ingredients responsibly.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Stand For</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our values drive our actions. From our food to our planet, we're committed to doing the right thing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            {
              icon: Leaf,
              title: "Sustainability",
              desc: "We're working towards net zero emissions by 2050 and using 100% renewable packaging."
            },
            {
              icon: Heart,
              title: "Quality Food",
              desc: "100% fresh beef in our Quarter Pounders and cage-free eggs in our breakfast menu."
            },
            {
              icon: Users,
              title: "Community",
              desc: "Through Ronald McDonald House Charities, we support families when they need it most."
            },
            {
              icon: Globe,
              title: "Inclusion",
              desc: "We're committed to representing the diverse communities we serve at every level."
            }
          ].map((item, i) => (
            <div key={i} className="text-center group">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-100 transition-colors">
                <item.icon className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sourcing Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2669&auto=format&fit=crop" 
                alt="Farm field" 
                className="rounded-3xl shadow-xl"
              />
            </div>
            <div className="md:w-1/2">
              <span className="text-green-600 font-bold uppercase tracking-wide mb-2 block">Sourcing</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Farm to Fork</h2>
              <p className="text-gray-600 text-lg mb-6">
                We partner with thousands of farmers who share our commitment to quality and sustainability. 
                Our beef is 100% real beef with no fillers, additives, or preservatives.
              </p>
              <button className="text-mcd-red font-bold text-lg hover:underline">
                Learn more about our ingredients →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
