// frontend/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 1. Ensure these paths correctly point to your new 'pages' folder
import Home from './pages/Home'; 
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import Overview from './pages/dashboard/Overview';
import Reports from './pages/dashboard/Reports';
import Transactions from './pages/dashboard/Transactions';
import Profile from './pages/dashboard/Profile';

function App() {
  return (
    <Router>
      <Routes>
        {/* 2. This is the missing route the error is complaining about */}
        {/* Ensure path is exactly "/" */}
        <Route path="/" element={<Home />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="reports" element={<Reports />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* 3. OPTIONAL: Add a catch-all for 404s */}
        <Route path="*" element={<div className="p-10">404 - Page Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;