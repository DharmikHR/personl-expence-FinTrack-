// frontend/src/pages/dashboard/Transactions.jsx
import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';

const Transactions = () => {
  const { toggleSidebar } = useOutletContext();
  const [transactions, setTransactions] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  
  // --- States for Filtering ---
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [timeRange, setTimeRange] = useState('1'); // Default to 1 Month as per your image

  // 1. Fetch data from your my-project backend
  const fetchTransactions = async () => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (!savedUser) return;

    try {
      const response = await fetch(`http://localhost/my-project/backend/api/get_transaction.php?user_id=${savedUser.id}`);
      const result = await response.json();
      if (result.status === 'success') {
        setTransactions(result.data);
        setFilteredData(result.data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // 2. LOGIC: Time Range & Filter Logic
  useEffect(() => {
    let result = transactions;

    // A. Apply Time Range Filter
    const now = new Date();
    const startDate = new Date();
    
    // Set start date based on selection (1, 3, 6, or 12 months ago)
    startDate.setMonth(now.getMonth() - parseInt(timeRange));

    result = result.filter(t => {
      const transactionDate = new Date(t.transaction_date);
      return transactionDate >= startDate;
    });

    // B. Apply Search Filter
    if (searchTerm) {
      result = result.filter(t => 
        t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // C. Apply Type Filter
    if (typeFilter !== 'All') {
      result = result.filter(t => t.type === typeFilter);
    }

    setFilteredData(result);
  }, [searchTerm, typeFilter, timeRange, transactions]);

  return (
    <div className="space-y-8">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="p-2.5 bg-white rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-all shadow-sm">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Transactions</h2>
            <p className="text-slate-500">View and manage history for {JSON.parse(localStorage.getItem('user'))?.name}</p>
          </div>
        </div>

        {/* --- TIME RANGE SELECTOR (Matches your image) --- */}
        <div className="bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200 flex items-center gap-1 shadow-sm">
          {[
            { label: '1 Month', value: '1', color: 'bg-indigo-500' },
            { label: '3 Months', value: '3', color: 'bg-indigo-500' },
            { label: '6 Months', value: '6', color: 'bg-indigo-500' },
            { label: '1 Year', value: '12', color: 'bg-indigo-500' }
          ].map((range) => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                timeRange === range.value 
                ? `${range.color} text-white shadow-md scale-105` 
                : 'text-slate-500 hover:text-slate-700 hover:bg-white'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <input 
            type="text" 
            placeholder="Search by title..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
          />
        </div>
        <select 
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-6 py-3 bg-white rounded-xl border border-slate-200 text-slate-600 outline-none shadow-sm font-bold"
        >
          <option value="All">All Types</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
      </div>

      {/* Full Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-widest font-bold">
              <th className="px-6 py-4 border-b border-slate-100">Date</th>
              <th className="px-6 py-4 border-b border-slate-100">Description</th>
              <th className="px-6 py-4 border-b border-slate-100">Category</th>
              <th className="px-6 py-4 border-b border-slate-100">Amount</th>
              <th className="px-6 py-4 border-b border-slate-100 text-right">Type</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredData.length > 0 ? (
              filteredData.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-500">{t.transaction_date}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-800 text-sm">{t.title}</p>
                    <p className="text-xs text-slate-400 truncate max-w-[200px]">{t.description}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase">{t.category}</span>
                  </td>
                  <td className={`px-6 py-4 font-black ${t.type === 'Income' ? 'text-emerald-600' : 'text-red-600'}`}>
                    ${parseFloat(t.amount).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${t.type === 'Income' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                      {t.type}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-24 text-center text-slate-400 italic">
                  No transactions found for the selected {timeRange} month(s).
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;