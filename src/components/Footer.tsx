import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-bold text-lg mb-4">Our Menu</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/menu" className="hover:text-mcd-red">Burgers</Link></li>
              <li><Link to="/menu" className="hover:text-mcd-red">Chicken & Sandwiches</Link></li>
              <li><Link to="/menu" className="hover:text-mcd-red">Breakfast</Link></li>
              <li><Link to="/menu" className="hover:text-mcd-red">Desserts & Shakes</Link></li>
              <li><Link to="/menu" className="hover:text-mcd-red">McCafé</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Careers</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-mcd-red">Education</a></li>
              <li><a href="#" className="hover:text-mcd-red">Employee Perks</a></li>
              <li><a href="#" className="hover:text-mcd-red">Meet Our People</a></li>
              <li><a href="#" className="hover:text-mcd-red">Apply Now</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">About Us</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/about" className="hover:text-mcd-red">Our History</Link></li>
              <li><Link to="/about" className="hover:text-mcd-red">Leadership Team</Link></li>
              <li><Link to="/about" className="hover:text-mcd-red">Values In Action</Link></li>
              <li><Link to="/about" className="hover:text-mcd-red">Investor Relations</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-mcd-red">Contact Us</a></li>
              <li><a href="#" className="hover:text-mcd-red">Donations</a></li>
              <li><a href="#" className="hover:text-mcd-red">Employment</a></li>
              <li><a href="#" className="hover:text-mcd-red">Restaurant Feedback</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-6 mb-4 md:mb-0">
            {/* Social Icons Placeholder */}
            <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
            <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
            <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500">
            <a href="#" className="hover:underline">Privacy (Updated)</a>
            <a href="#" className="hover:underline">Terms & Conditions</a>
            <a href="#" className="hover:underline">Accessibility</a>
            <a href="#" className="hover:underline">Do Not Sell My Personal Information</a>
            <span>© 2026 McDonald's. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
