// frontend/src/components/CTA.js
import React from 'react';
// === 1. Import Link ===
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-slate-900 rounded-[2rem] p-12 md:p-16 text-center flex flex-col items-center shadow-2xl">
          
          <div className="mb-6">
            <svg className="w-10 h-10 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Start tracking today
          </h2>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10">
            Join thousands of users who've taken control of their finances with FinTrack.
          </p>

          {/* === 2. Change button to Link === */}
          <Link to="/signup" className="inline-flex justify-center items-center gap-2 bg-teal-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-600 transition-colors shadow-lg text-lg">
            Create Free Account
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

        </div>
      </div>
    </section>
  );
};

export default CTA;