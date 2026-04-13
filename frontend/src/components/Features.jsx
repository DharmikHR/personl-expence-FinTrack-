// frontend/src/components/Features.js
import React from 'react';

const Features = () => {
  return (
    // Main wrapper with padding for breathing room
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* === Header Section === */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Everything you need to stay on track
          </h2>
          <p className="text-lg text-gray-500">
            Powerful features wrapped in a clean, intuitive interface.
          </p>
        </div>

        {/* === Features Grid === */}
        {/* CSS Grid: 1 column on mobile, 3 columns on medium/large screens */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Feature Card 1: Categorized Spending */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] flex flex-col items-start transition-transform hover:-translate-y-1 duration-300">
            {/* Icon Wrapper */}
            <div className="bg-emerald-50 text-emerald-700 p-3.5 rounded-2xl mb-6">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Categorized Spending</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              Organize transactions into Food, Fuel, Rent, and more. See exactly where your money goes with visual breakdowns.
            </p>
          </div>

          {/* Feature Card 2: Visual Analytics */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] flex flex-col items-start transition-transform hover:-translate-y-1 duration-300">
            <div className="bg-emerald-50 text-emerald-700 p-3.5 rounded-2xl mb-6">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Visual Analytics</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              Toggle between 1, 3, 6, or 12-month views. Compare spending patterns with interactive charts and graphs.
            </p>
          </div>

          {/* Feature Card 3: PDF Reports */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] flex flex-col items-start transition-transform hover:-translate-y-1 duration-300">
            <div className="bg-emerald-50 text-emerald-700 p-3.5 rounded-2xl mb-6">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">PDF Reports</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              Export detailed financial reports in one click. Share with your accountant or keep for your records.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;