// components/layout/Footer.tsx

import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold text-red-500">ListingApp</h3>
            <p className="text-gray-600">Find your next perfect place with us.</p>
          </div>
          <div className="flex space-x-6 text-gray-700">
            <a href="#" className="hover:text-red-500">About</a>
            <a href="#" className="hover:text-red-500">Contact</a>
            <a href="#" className="hover:text-red-500">Terms of Service</a>
            <a href="#" className="hover:text-red-500">Privacy Policy</a>
          </div>
        </div>
        <div className="text-center text-gray-500 mt-8 pt-4 border-t">
          <p>&copy; {new Date().getFullYear()} ListingApp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;