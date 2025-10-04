// components/layout/Header.tsx

import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        {/* Top Header Section */}
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="text-2xl font-bold text-red-500">
            <a href="/">ListingApp</a>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-grow max-w-xl mx-4">
            <input
              type="text"
              placeholder="Search for a place..."
              className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Sign In / Sign Up */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-red-500">Sign In</button>
            <button className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600">
              Sign Up
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-gray-700 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </button>
          </div>
        </div>

        {/* Bottom Navigation / Categories */}
        <nav className="hidden md:flex justify-center items-center space-x-8 mt-4 border-t pt-4">
          <a href="#" className="text-gray-600 hover:text-red-500">Rooms</a>
          <a href="#" className="text-gray-600 hover:text-red-500">Mansion</a>
          <a href="#" className="text-gray-600 hover:text-red-500">Countryside</a>
          <a href="#" className="text-gray-600 hover:text-red-500">Luxury Villa</a>
          <a href="#" className="text-gray-600 hover:text-red-500">Beachfront</a>
          <a href="#" className="text-gray-600 hover:text-red-500">Mountain View</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;