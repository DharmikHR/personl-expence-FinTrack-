// frontend/src/components/Navbar.js
import React from 'react';
// === 1. Import Link from React Router ===
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-sm w-full border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="flex items-center gap-3">
          <div className="bg-teal-500 text-white p-2.5 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          {/* Make the logo clickable too! */}
          <Link to="/" className="text-2xl font-bold text-gray-950 tracking-tight">
            FinTrack
          </Link>
        </div>

        <div className="flex items-center gap-8">
          {/* === 2. Change <a> to <Link> === */}
          <Link to="/login" className="text-lg text-gray-700 hover:text-teal-600 font-medium transition duration-150">
            Login
          </Link>
          
          {/* === 3. Wrap button in Link or change button to Link === */}
          <Link to="/login" className="bg-teal-500 text-white text-lg font-semibold px-8 py-2.5 rounded-full hover:bg-teal-600 transition duration-150 shadow-md">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;