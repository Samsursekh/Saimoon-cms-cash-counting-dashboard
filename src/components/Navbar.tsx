/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LogOut } from 'lucide-react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

export default function Navbar() {
  return (
    <nav className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between shadow-sm sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-indigo-200 shadow-lg text-white font-bold">C</div>
        <span className="text-lg font-bold tracking-tight text-slate-800">CMS Fund Manager</span>
      </div>
      
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[10px] font-semibold uppercase tracking-wider">Live Sync Active</span>
        </div>
        
        <div className="flex items-center gap-3 sm:gap-4 border-l border-slate-100 pl-4 sm:pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold leading-tight">Admin User</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{auth.currentUser?.email?.split('@')[0]}</p>
          </div>
          <button 
            onClick={() => signOut(auth)}
            className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-red-50 hover:border-red-100 hover:text-red-600 transition-all group"
          >
            <LogOut className="w-5 h-5 opacity-70 group-hover:opacity-100" />
          </button>
        </div>
      </div>
    </nav>
  );
}
