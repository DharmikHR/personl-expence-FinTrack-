import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';

const Profile = () => {
  const { toggleSidebar } = useOutletContext();
  
  // 1. Create state to hold the logged-in user's info
  const [userInfo, setUserInfo] = useState({
    name: 'User',
    email: 'Not available',
    memberSince: 'January 2024' // Placeholder for now
  });

  useEffect(() => {
    // 2. Retrieve the 'user' string from localStorage
    const savedUser = localStorage.getItem('user');
    
    if (savedUser) {
      // 3. Parse the JSON string back into a JavaScript object
      const userObj = JSON.parse(savedUser);
      
      setUserInfo({
        ...userInfo,
        name: userObj.name || 'User',
        email: userObj.email || 'No email found'
      });
    }
  }, []);

  // 4. Helper to get initials for the avatar (e.g., "Dharmik Rajodiya" -> "DR")
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="space-y-8 max-w-4xl">
      
      {/* === HEADER SECTION === */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2.5 bg-white rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all shadow-sm active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Profile</h2>
      </div>

      {/* === PRIMARY PROFILE CARD === */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 flex items-center gap-8">
        {/* Dynamic Avatar Initials */}
        <div className="w-24 h-24 bg-indigo-500 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-indigo-100 uppercase">
          {getInitials(userInfo.name)}
        </div>
        
        <div>
          {/* Dynamic Name */}
          <h3 className="text-2xl font-bold text-slate-900">{userInfo.name}</h3>
          <p className="text-slate-500 font-medium">Premium Member</p>
        </div>
      </div>

      {/* === PERSONAL INFO CARD === */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <h4 className="text-lg font-bold text-slate-800 mb-8 uppercase tracking-wider text-sm">Personal Info</h4>
        
        <div className="space-y-8">
          {/* Dynamic Email Row */}
          <div className="flex items-start gap-5">
            <div className="mt-1 text-slate-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email</p>
              <p className="text-slate-700 font-medium text-lg">{userInfo.email}</p>
            </div>
          </div>

          {/* Location Row */}
          <div className="flex items-start gap-5">
            <div className="mt-1 text-slate-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
              <p className="text-slate-700 font-medium text-lg">Surat, Gujarat</p>
            </div>
          </div>

          {/* Member Since Row */}
          <div className="flex items-start gap-5">
            <div className="mt-1 text-slate-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Member Since</p>
              <p className="text-slate-700 font-medium text-lg">{userInfo.memberSince}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;