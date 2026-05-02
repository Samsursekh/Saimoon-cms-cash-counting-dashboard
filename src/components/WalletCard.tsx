/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WalletBalance } from '../types';
import { formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface Props {
  wallet: WalletBalance;
  key?: string | number;
}

export default function WalletCard({ wallet }: Props) {
  const isLowBalance = wallet.currentBalance < 1000;
  
  // Dynamic border mapping
  const borderColors: Record<string, string> = {
    '162752995': 'border-l-blue-500',
    '959611': 'border-l-indigo-500',
    '106762477': 'border-l-purple-500',
    '166652314': 'border-l-rose-500',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white p-4 rounded-2xl border-l-4 ${borderColors[wallet.walletId] || 'border-l-slate-300'} border border-slate-200 shadow-sm group hover:shadow-md transition-shadow`}
    >
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-bold text-slate-400">ID: {wallet.walletId}</span>
        <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase ${
          isLowBalance ? 'bg-rose-50 text-rose-700' : 'bg-blue-50 text-blue-700'
        }`}>
          {isLowBalance ? 'Low Balance' : 'Active'}
        </span>
      </div>
      
      <p className={`text-xl font-bold tracking-tight ${isLowBalance ? 'text-rose-600' : 'text-slate-800'}`}>
        {formatCurrency(wallet.currentBalance)}
      </p>
      
      <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-slate-50">
        <div>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Credit</p>
          <p className="text-xs font-bold text-emerald-600">{formatCurrency(wallet.totalCredit)}</p>
        </div>
        <div className="text-right">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Debit</p>
          <p className="text-xs font-bold text-rose-600">{formatCurrency(wallet.totalDebit)}</p>
        </div>
      </div>
    </motion.div>
  );
}
