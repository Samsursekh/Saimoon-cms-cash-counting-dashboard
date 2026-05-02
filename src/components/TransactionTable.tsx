/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Transaction } from '../types';
import { formatCurrency } from '../lib/utils';
import { format } from 'date-fns';

interface Props {
  transactions: Transaction[];
}

export default function TransactionTable({ transactions }: Props) {
  return (
    <div className="overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50/50 text-[10px] uppercase tracking-widest text-slate-500 font-bold border-b border-slate-100">
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Wallet ID</th>
            <th className="px-4 py-3">Company</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-12 text-center text-slate-400 font-medium italic">
                No transactions found for the selected period.
              </td>
            </tr>
          ) : (
            transactions.map((tx) => (
              <tr key={tx.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-2.5 text-xs text-slate-500 whitespace-nowrap">
                  {format(new Date(tx.date), 'dd MMM yyyy')}
                </td>
                <td className="px-4 py-2.5 font-medium text-slate-700">{tx.walletId}</td>
                <td className="px-4 py-2.5 text-slate-600 truncate max-w-[150px]" title={tx.companyName}>
                  {tx.companyName || '—'}
                </td>
                <td className="px-4 py-2.5">
                  <span className={`font-bold ${tx.type === 'credit' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-right font-bold text-slate-800">
                  {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
