// frontend/src/components/Hero.js
import React from 'react';
// === 1. Import Link ===
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4 sm:px-6">
      
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-100 text-teal-600 text-sm font-medium mb-8">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Smart expense tracking made simple
      </div>

      <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
        <span className="block text-gray-900 mb-2">Master Your Finances,</span>
        <span className="block text-teal-500">One Transaction at a Time.</span>
      </h1>

      <p className="max-w-2xl text-lg md:text-xl text-gray-500 mb-10 leading-relaxed">
        Track expenses, visualize spending patterns, and generate detailed PDF
        reports—all in one beautifully crafted dashboard.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        
        {/* === 2. Change buttons to Links === */}
        <Link to="/signup" className="inline-flex justify-center items-center gap-2 bg-teal-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-teal-600 transition-colors shadow-sm text-lg w-full sm:w-auto">
          Get Started Free
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>

        <Link to="/login" className="inline-flex justify-center items-center bg-white text-gray-700 border border-gray-200 px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-sm text-lg w-full sm:w-auto">
          Login to Dashboard
        </Link>

      </div>
    </div>
  );
};

export default Hero;