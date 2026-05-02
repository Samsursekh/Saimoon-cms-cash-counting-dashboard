/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useMemo } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { INITIAL_WALLETS } from '../constants';
import { Transaction, WalletBalance } from '../types';
import Navbar from '../components/Navbar';
import WalletCard from '../components/WalletCard';
import FilterBar from '../components/FilterBar';
import TransactionTable from '../components/TransactionTable';
import TransactionForm from '../components/TransactionForm';
import { formatCurrency, handleFirestoreError, OperationType } from '../lib/utils';
import { Search } from 'lucide-react';

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedWalletId, setSelectedWalletId] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const q = query(
      collection(db, 'transactions'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const txs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Transaction[];
      setTransactions(txs);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'transactions');
    });

    return () => unsubscribe();
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      const matchWallet = selectedWalletId === 'all' || tx.walletId === selectedWalletId;
      const matchDate = (!fromDate || tx.date >= fromDate) && (!toDate || tx.date <= toDate);
      const matchSearch = !searchTerm || tx.companyName?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchWallet && matchDate && matchSearch;
    });
  }, [transactions, selectedWalletId, fromDate, toDate, searchTerm]);

  const walletBalances = useMemo(() => {
    return INITIAL_WALLETS.map(w => {
      const walletTxs = transactions.filter(tx => tx.walletId === w.walletId);
      const totalCredit = walletTxs.filter(tx => tx.type === 'credit').reduce((acc, tx) => acc + tx.amount, 0);
      const totalDebit = walletTxs.filter(tx => tx.type === 'debit').reduce((acc, tx) => acc + tx.amount, 0);
      
      return {
        ...w,
        currentBalance: w.openingBalance + totalCredit - totalDebit,
        totalCredit,
        totalDebit
      } as WalletBalance;
    });
  }, [transactions]);

  const overallStats = useMemo(() => {
    const funds = walletBalances.reduce((acc, b) => acc + b.currentBalance, 0);
    const today = new Date().toISOString().split('T')[0];
    const todayCredit = transactions.filter(tx => tx.type === 'credit' && tx.date === today).reduce((acc, tx) => acc + tx.amount, 0);
    const todayDebit = transactions.filter(tx => tx.type === 'debit' && tx.date === today).reduce((acc, tx) => acc + tx.amount, 0);
    return { funds, todayCredit, todayDebit };
  }, [walletBalances, transactions]);

  const handleExportCsv = () => {
    if (filteredTransactions.length === 0) return;
    const headers = ['Date', 'Wallet ID', 'Type', 'Amount', 'Company'];
    const rows = filteredTransactions.map(tx => [tx.date, tx.walletId, tx.type, tx.amount, tx.companyName || '']);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.setAttribute("href", URL.createObjectURL(blob));
    link.setAttribute("download", `cms_export.csv`);
    link.click();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1440px] mx-auto w-full">
        {/* Left Section: Dashboard Content */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Managed Funds</p>
              <h3 className="text-2xl font-bold text-slate-800">{formatCurrency(overallStats.funds)}</h3>
              <p className="text-xs text-emerald-600 font-medium mt-1">↑ Real-time update</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm text-center sm:text-left">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Credits (Today)</p>
              <h3 className="text-2xl font-bold text-emerald-600">{formatCurrency(overallStats.todayCredit)}</h3>
              <p className="text-xs text-slate-400 mt-1">Daily settlement active</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm text-center sm:text-left">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Debits (Today)</p>
              <h3 className="text-2xl font-bold text-rose-600">{formatCurrency(overallStats.todayDebit)}</h3>
              <p className="text-xs text-slate-400 mt-1">Real-time monitoring</p>
            </div>
          </div>

          {/* Wallet Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {walletBalances.map(wallet => (
              <WalletCard key={wallet.walletId} wallet={wallet} />
            ))}
          </div>

          {/* Filter & Table Section */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-0">
             <div className="p-4 border-b border-slate-100">
               <FilterBar 
                 selectedWalletId={selectedWalletId}
                 setSelectedWalletId={setSelectedWalletId}
                 fromDate={fromDate}
                 setFromDate={setFromDate}
                 onExport={handleExportCsv}
               />
             </div>
             <TransactionTable 
               transactions={filteredTransactions} 
             />
          </div>
        </div>

        {/* Right Section: Sidebar Form */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <TransactionForm onSuccess={() => {}} />

          {/* Search & Statistics */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-200">
            <h4 className="font-bold text-white text-base mb-4 flex items-center gap-2">
              <span className="p-1.5 bg-slate-800 text-slate-400 rounded-md text-xs">🔍</span>
              Advanced Filtering
            </h4>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-slate-400 font-bold uppercase mb-2 tracking-widest block pl-1">Search Company</label>
                <input 
                  type="text" 
                  placeholder="Search by company name..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-200 placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-2 tracking-widest">Filter Balance Run</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-slate-500">Period Total</p>
                    <p className="text-sm font-bold text-slate-300">
                      {formatCurrency(filteredTransactions.reduce((acc, tx) => acc + (tx.type === 'credit' ? tx.amount : -tx.amount), 0))}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Tx Count</p>
                    <p className="text-lg font-bold text-emerald-400">{filteredTransactions.length}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto hidden lg:block">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-blue-100 border-2 border-white"></div>
                  <div className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white"></div>
                  <div className="w-6 h-6 rounded-full bg-emerald-100 border-2 border-white text-[8px] flex items-center justify-center font-bold text-emerald-600">+3</div>
                </div>
                <p className="text-[10px] font-medium text-slate-500">System Activity: <b className="text-slate-800">Finance Lead, Audit Team</b></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
