// frontend/src/pages/dashboard/Reports.jsx
import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell,
  PieChart, Pie
} from 'recharts';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable'; // FIXED: Import as a function

const Reports = () => {
  const { toggleSidebar } = useOutletContext();
  
  // --- States ---
  const [allTransactions, setAllTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [reportData, setReportData] = useState({ income: 0, expense: 0, balance: 0, count: 0 });
  const [timeRange, setTimeRange] = useState('1'); 

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  // 1. Fetch data from your backend
  const fetchAllTransactions = async () => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (!savedUser) return;
    try {
      const response = await fetch(`http://localhost/my-project/backend/api/get_transaction.php?user_id=${savedUser.id}`);
      const result = await response.json();
      if (result.status === 'success') {
        setAllTransactions(result.data);
      }
    } catch (err) { console.error("Error fetching reports:", err); }
  };

  useEffect(() => { fetchAllTransactions(); }, []);

  // 2. Logic: Filter and Calculate stats for the selected time range
  useEffect(() => {
    const now = new Date();
    const startDate = new Date();
    startDate.setMonth(now.getMonth() - parseInt(timeRange));

    const filtered = allTransactions.filter(t => new Date(t.transaction_date) >= startDate);
    setFilteredTransactions(filtered);

    let inc = 0, exp = 0;
    filtered.forEach(t => {
      const val = parseFloat(t.amount);
      t.type === 'Income' ? inc += val : exp += val;
    });

    setReportData({ income: inc, expense: exp, balance: inc - exp, count: filtered.length });
  }, [timeRange, allTransactions]);

  // --- DATA TRANSFORMATION LOGIC FOR CHARTS ---

  // A. Logic for Monthly Bar Chart
  const getMonthlyData = () => {
    const monthData = {};
    filteredTransactions.forEach(t => {
      const date = new Date(t.transaction_date);
      const monthYear = date.toLocaleString('default', { month: 'short', year: '2-digit' });
      
      if (!monthData[monthYear]) monthData[monthYear] = { name: monthYear, income: 0, expense: 0 };
      if (t.type === 'Income') monthData[monthYear].income += parseFloat(t.amount);
      else monthData[monthYear].expense += parseFloat(t.amount);
    });
    return Object.values(monthData).sort((a, b) => new Date(a.name) - new Date(b.name));
  };

  // --- PDF GENERATION LOGIC ---
  const generatePDF = () => {
    const doc = new jsPDF();
    const user = JSON.parse(localStorage.getItem('user'));
    const dateStr = new Date().toLocaleDateString();

    // 1. Set Document Header
    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229); // Indigo color
    doc.text("FinTrack Financial Report", 14, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated for: ${user?.name || 'Dharmik Rajodiya'}`, 14, 28);
    doc.text(`Date: ${dateStr}`, 14, 33);
    doc.text(`Period: Last ${timeRange} Month(s)`, 14, 38);

    // 2. Summary Section
    doc.setDrawColor(226, 232, 240);
    doc.line(14, 45, 196, 45); 

    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text("Financial Summary", 14, 55);
    
    doc.setFontSize(10);
    doc.text(`Total Income: $${reportData.income.toLocaleString()}`, 14, 65);
    doc.text(`Total Expenses: $${reportData.expense.toLocaleString()}`, 14, 72);
    doc.text(`Net Balance: $${reportData.balance.toLocaleString()}`, 14, 79);
    doc.text(`Total Transactions: ${reportData.count}`, 14, 86);

    // 3. Transactions Table
    const tableColumn = ["Date", "Title", "Category", "Type", "Amount"];
    const tableRows = filteredTransactions.map(t => [
      t.transaction_date,
      t.title,
      t.category,
      t.type,
      `$${parseFloat(t.amount).toLocaleString()}`
    ]);

    // FIXED: Use autoTable(doc, {...}) instead of doc.autoTable({...})
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 95,
      theme: 'grid',
      headStyles: { fillColor: [79, 70, 229] }, 
      columnStyles: {
        4: { halign: 'right' } 
      },
      didParseCell: function (data) {
        if (data.column.index === 3) {
          if (data.cell.raw === 'Income') data.cell.styles.textColor = [16, 185, 129]; 
          if (data.cell.raw === 'Expense') data.cell.styles.textColor = [239, 68, 68]; 
        }
      }
    });

    // 4. Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.text(`FinTrack - Page ${i} of ${pageCount}`, 14, 285);
    }

    doc.save(`FinTrack_Report_${new Date().getTime()}.pdf`);
  };

  // B. Logic for Category Pie Charts
  const getCategoryData = (type) => {
    const map = {};
    filteredTransactions.filter(t => t.type === type).forEach(t => {
      map[t.category] = (map[t.category] || 0) + parseFloat(t.amount);
    });
    return Object.keys(map).map(name => ({ name, value: map[name] }));
  };

  const summaryCards = [
    { label: 'Total Income', val: reportData.income, color: 'emerald', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
    { label: 'Total Expenses', val: reportData.expense, color: 'red', icon: 'M13 17H5m0 0V9m0 8l8-8 4 4 6-6' },
    { label: 'Net Balance', val: reportData.balance, color: 'indigo', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
    { label: 'Transactions', val: reportData.count, color: 'emerald', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', isCurrency: false }
  ];

  const downloadCSV = () => {
    if (filteredTransactions.length === 0) {
      alert("No data available to export for this period.");
      return;
    }
    const headers = ["Date", "Title", "Description", "Category", "Type", "Amount"];
    const rows = filteredTransactions.map(t => [
      t.transaction_date,
      `"${t.title.replace(/"/g, '""')}"`, 
      `"${(t.description || "").replace(/"/g, '""')}"`,
      t.category,
      t.type,
      t.amount
    ]);
    const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `FinTrack_Report_${timeRange}mo_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="p-2.5 bg-white rounded-xl border border-slate-200"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg></button>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Reports</h2>
            <p className="text-slate-500 text-sm">Financial analysis for Dharmik Rajodiya</p>
          </div>
        </div>

        <div className="bg-slate-100/80 p-1 rounded-xl border border-slate-200 flex items-center gap-1">
          {['1', '3', '6', '12'].map(val => (
            <button key={val} onClick={() => setTimeRange(val)} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${timeRange === val ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:bg-white'}`}>
              {val === '12' ? '1 Year' : `${val} Month${val > 1 ? 's' : ''}`}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((s, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 bg-${s.color}-50 text-${s.color}-600 rounded-xl flex items-center justify-center`}><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={s.icon} /></svg></div>
            <div>
              <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">{s.label}</p>
              <h3 className={`text-xl font-black ${s.color === 'red' ? 'text-red-600' : s.color === 'emerald' ? 'text-emerald-600' : 'text-indigo-600'}`}>{s.isCurrency === false ? s.val : `$${s.val.toLocaleString()}`}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Export Buttons */}
      <div className="flex items-center gap-3">
        <button onClick={downloadCSV} className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white text-emerald-700 border border-emerald-200 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 shadow-sm transition-all active:scale-95">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          Download CSV
        </button>
        <button onClick={generatePDF} className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 shadow-md transition-all active:scale-95">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          Download PDF
        </button>
      </div>

      {/* Pie Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-10">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-[400px] flex flex-col">
          <h4 className="font-bold text-slate-800 mb-6">Income by Category</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={getCategoryData('Income')} innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value" label>
                {getCategoryData('Income').map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-[400px] flex flex-col">
          <h4 className="font-bold text-slate-800 mb-6">Expenses by Category</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={getCategoryData('Expense')} innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value" label>
                {getCategoryData('Expense').map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;