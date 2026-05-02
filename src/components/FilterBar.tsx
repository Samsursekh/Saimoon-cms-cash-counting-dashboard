/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { INITIAL_WALLETS } from '../constants';

interface Props {
  selectedWalletId: string;
  setSelectedWalletId: (id: string) => void;
  fromDate: string;
  setFromDate: (date: string) => void;
  onExport: () => void;
}

export default function FilterBar({
  selectedWalletId,
  setSelectedWalletId,
  fromDate,
  setFromDate,
  onExport
}: Props) {
  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      <h4 className="font-bold text-slate-800 text-sm">Recent Transactions</h4>
      <div className="flex gap-2 items-center">
        <select
          value={selectedWalletId}
          onChange={(e) => setSelectedWalletId(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none font-medium text-slate-600"
        >
          <option value="all">All Wallets</option>
          {INITIAL_WALLETS.map(w => (
            <option key={w.walletId} value={w.walletId}>{w.walletId}</option>
          ))}
        </select>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none text-slate-600"
        />
        <button
          onClick={onExport}
          className="px-3 py-1 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors"
        >
          Export CSV
        </button>
      </div>
    </div>
  );
}
