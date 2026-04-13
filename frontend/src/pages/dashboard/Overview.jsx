// frontend/src/pages/dashboard/Overview.jsx
import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts';

const Overview = () => {
  const { toggleSidebar } = useOutletContext();
  
  // --- States ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState([]); // Raw data from DB
  const [filteredTransactions, setFilteredTransactions] = useState([]); // Filtered by time
  const [stats, setStats] = useState({ income: 0, expense: 0, balance: 0 });
  const [timeRange, setTimeRange] = useState('1'); // Default to 1 Month
  
  const [formData, setFormData] = useState({
    type: 'Expense',
    title: '',
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  // --- Logic: Fetch Data ---
  const fetchTransactions = async () => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (!savedUser) return;

    try {
      // Points to your correct project folder: my-project
      const response = await fetch(`http://localhost/my-project/backend/api/get_transaction.php?user_id=${savedUser.id}`);
      const result = await response.json();
      if (result.status === 'success') {
        setTransactions(result.data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // --- Logic: Time Range Filtering ---
  useEffect(() => {
    const now = new Date();
    const startDate = new Date();
    
    // Calculate the start date based on the selected months (1, 3, 6, 12)
    startDate.setMonth(now.getMonth() - parseInt(timeRange));

    const filtered = transactions.filter(t => {
      const tDate = new Date(t.transaction_date);
      return tDate >= startDate;
    });

    setFilteredTransactions(filtered);
    calculateStats(filtered);
  }, [timeRange, transactions]);

  const calculateStats = (data) => {
    let income = 0;
    let expense = 0;
    data.forEach(t => {
      const val = parseFloat(t.amount);
      if (t.type === 'Income') income += val;
      else expense += val;
    });
    setStats({ income, expense, balance: income - expense });
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // --- Chart Data Preparation ---
  const getCategoryData = () => {
    const categoryMap = {};
    filteredTransactions.filter(t => t.type === 'Expense').forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + parseFloat(t.amount);
    });
    return Object.keys(categoryMap).map(name => ({ name, value: categoryMap[name] }));
  };

  const getComparisonData = [
    { name: 'Income', amount: stats.income },
    { name: 'Expenses', amount: stats.expense }
  ];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  // --- Handlers ---
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem('user'));
    const payload = { ...formData, user_id: savedUser.id };

    try {
      const response = await fetch('http://localhost/my-project/backend/api/add_transaction.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.status === 'success') {
        setIsModalOpen(false);
        fetchTransactions(); // Re-fetch to update the dashboard
        setFormData({ type: 'Expense', title: '', description: '', amount: '', category: '', date: new Date().toISOString().split('T')[0] });
      } else {
        alert(result.message);
      }
    } catch (err) {
      alert("Failed to connect to server.");
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. Header Section with Time Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="p-2.5 bg-white rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 shadow-sm transition-all active:scale-95">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h2>
            <p className="text-slate-500 text-sm">Hello, {JSON.parse(localStorage.getItem('user'))?.name || 'Dharmik'}!</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* --- TIME RANGE SELECTOR (Matches your image) --- */}
          <div className="bg-slate-100/80 p-1 rounded-2xl border border-slate-200 flex items-center gap-1">
            {[
              { label: '1 Month', val: '1', active: 'bg-indigo-500' },
              { label: '3 Months', val: '3', active: 'bg-indigo-500' },
              { label: '6 Months', val: '6', active: 'bg-indigo-500' },
              { label: '1 Year', val: '12', active: 'bg-indigo-500' }
            ].map(range => (
              <button 
                key={range.val} 
                onClick={() => setTimeRange(range.val)} 
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${timeRange === range.val ? `${range.active} text-white shadow-md` : 'text-slate-500 hover:bg-white'}`}
              >
                {range.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            Add Transaction
          </button>
        </div>
      </div>

      {/* 2. Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Total Income" value={stats.income} color="emerald" icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        <StatCard label="Total Spend" value={stats.expense} color="red" icon="M13 17H5m0 0V9m0 8l8-8 4 4 6-6" />
        <StatCard label="Balance" value={stats.balance} color="indigo" icon="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </div>

      {/* 3. Search Bar */}
      {/* <div className="relative max-w-md">
        <input type="text" placeholder="Search transactions..." className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm" />
        <svg className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </div> */}

      {/* 4. Charts and Table Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
        
        {/* Spending Pie Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm min-h-[350px] flex flex-col">
          <h4 className="font-bold text-slate-800 mb-4">Spending by Category</h4>
          <div className="flex-1">
            {getCategoryData().length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={getCategoryData()} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {getCategoryData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 italic">No expense data for this period</div>
            )}
          </div>
        </div>

        {/* Income vs Spending Bar Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm min-h-[350px] flex flex-col">
          <h4 className="font-bold text-slate-800 mb-4">Income vs Spending</h4>
          <div className="flex-1">
            {(stats.income > 0 || stats.expense > 0) ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getComparisonData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip cursor={{fill: '#f8fafc'}} />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]} barSize={40}>
                    <Cell fill="#10b981" />
                    <Cell fill="#ef4444" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 italic">No data for this period</div>
            )}
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm min-h-[350px] flex flex-col">
          <h4 className="font-bold text-slate-800 mb-4">Recent Transactions</h4>
          <div className="flex-1 overflow-auto">
            {filteredTransactions.length > 0 ? (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 uppercase border-b border-slate-50">
                    <th className="pb-3">Date</th>
                    <th className="pb-3">Title</th>
                    <th className="pb-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredTransactions.slice(0, 6).map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 text-slate-500">{t.transaction_date}</td>
                      <td className="py-3 font-medium text-slate-800">{t.title}</td>
                      <td className={`py-3 text-right font-bold ${t.type === 'Income' ? 'text-emerald-600' : 'text-red-600'}`}>
                        ${parseFloat(t.amount).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 italic">No transactions found</div>
            )}
          </div>
        </div>
      </div>

      {/* 5. Add Transaction Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 z-10 border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-slate-950">Add Transaction</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-red-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Type</label>
                <div className="flex bg-slate-100 border border-slate-200 rounded-xl p-1 shadow-inner">
                  {['Income', 'Expense'].map(t => (
                    <button key={t} type="button" onClick={() => setFormData({...formData, type: t})} className={`w-1/2 py-2.5 rounded-lg text-sm font-bold transition-all ${formData.type === t ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600'}`}>{t}</button>
                  ))}
                </div>
              </div>
              <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="Title (e.g., Salary, Rent)" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm" required />
              <textarea name="description" value={formData.description} onChange={handleInputChange} rows="2" placeholder="Description (optional)" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none shadow-sm" />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" name="amount" value={formData.amount} onChange={handleInputChange} placeholder="0.00" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm" required />
                <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-600 font-medium shadow-sm" required>
                  <option value="" disabled>Category</option>
                  {['Food', 'Fuel', 'Cloth', 'Rent', 'Personal', 'Recharge'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none shadow-sm" required />
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold shadow-md hover:bg-indigo-700 active:scale-95 transition-all">Add Transaction</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Reusable StatCard Sub-component
const StatCard = ({ label, value, color, icon }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
    <div className={`w-14 h-14 bg-${color}-50 text-${color}-600 rounded-2xl flex items-center justify-center`}>
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon} /></svg>
    </div>
    <div>
      <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">{label}</p>
      <h3 className={`text-3xl font-black text-${color}-600 tracking-tight`}>${parseFloat(value).toLocaleString()}</h3>
    </div>
  </div>
);

export default Overview;