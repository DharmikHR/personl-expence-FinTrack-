// frontend/src/pages/dashboard/DashboardLayout.js
import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

const DashboardLayout = () => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = React.useState(true);

  useEffect(() => {
    // Check if user exists in localStorage
    const user = localStorage.getItem('user');
    
    // If no user is found, kick them back to login
    if (!user) {
      navigate('/login');
    }
  }, [navigate]);

  const toggleSidebar = () => setIsExpanded(!isExpanded);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar isExpanded={isExpanded} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-8">
          <Outlet context={{ toggleSidebar }} /> 
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;