// pages/dashboard/Sidebar.jsx
import React from 'react'; // Removed useState
import { NavLink, useNavigate } from 'react-router-dom';

// 1. Sidebar now receives isExpanded as a prop from the parent
const Sidebar = ({ isExpanded }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    
    // 2. Optional: If you use a token, remove that too
    // localStorage.removeItem('token');

    // 3. Redirect to the login or home page
    navigate('/login');
  };

  return (
    <aside 
      className={`bg-white border-r border-slate-200 transition-all duration-300 ease-in-out flex flex-col h-screen ${
        isExpanded ? 'w-64' : 'w-20'
      }`}
    >
      
      {/* Logo Area */}
      <div className="h-20 flex items-center px-4 border-b border-slate-50">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="min-w-[40px] h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            F
          </div>
          {/* Brand Name hides smoothly when retracted */}
          <span className={`text-xl font-bold text-slate-900 whitespace-nowrap transition-opacity duration-300 ${
            isExpanded ? 'opacity-100' : 'opacity-0 hidden'
          }`}>
            FinTrack
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-2 overflow-hidden">
        <NavLink 
          to="/dashboard" 
          end
          className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
        >
          <svg className="min-w-[24px] w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
          <span className={`whitespace-nowrap transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 hidden'}`}>
            Dashboard
          </span>
        </NavLink>

        <NavLink 
          to="/dashboard/transactions" 
          className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
        >
          <svg className="min-w-[24px] w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
          <span className={`whitespace-nowrap transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 hidden'}`}>
            Transactions
          </span>
        </NavLink>

        <NavLink 
          to="/dashboard/reports" 
          className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
        >
          <svg className="min-w-[24px] w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <span className={`whitespace-nowrap transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 hidden'}`}>
            Reports
          </span>
        </NavLink>

        <NavLink 
          to="/dashboard/profile" 
          className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
        >
          <svg className="min-w-[24px] w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span className={`whitespace-nowrap transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 hidden'}`}>
            Profile
          </span>
        </NavLink>
      </nav>

      <div className="p-3 border-t border-slate-100">
        <button 
          onClick={handleLogout} 
          className="flex items-center gap-3 w-full px-3 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-xl font-medium transition-colors"
        >
          <svg className="min-w-[24px] w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          <span className={`whitespace-nowrap transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 hidden'}`}>
            Logout
          </span>
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;