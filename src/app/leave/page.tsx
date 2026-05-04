'use client';

import React from 'react';
import BottomNav from '@/components/BottomNav';

export default function LeavePage() {
  const [leaveType, setLeaveType] = React.useState<string>('');
  
  const pastLeaves = [
    { id: 1, type: "Paid Leave", from: "Apr 10, 2026", to: "Apr 12, 2026", days: 3, status: "Approved", reason: "Family Function" },
    { id: 2, type: "Unpaid Leave", from: "Mar 15, 2026", to: "Mar 15, 2026", days: 1, status: "Rejected", reason: "Personal Work" },
    { id: 3, type: "Paid Leave", from: "Feb 20, 2026", to: "Feb 22, 2026", days: 3, status: "Approved", reason: "Medical Emergency" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 md:pb-8 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header (Back button removed) */}
        <div className="flex items-center gap-4 mb-8 pl-2">
          <div>
            <h1 className="text-xl md:text-2xl font-black text-[#0F172A] tracking-tight">Apply Leave</h1>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">Request your time off</p>
          </div>
        </div>

        {/* Application Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 md:p-6 mb-8">
          <form className="space-y-5">
            {/* Leave Type Dropdown */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500">Leave Type</label>
              <div className="relative">
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0045ad]/20 focus:border-[#0045ad] transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select Leave Type</option>
                  <option value="paid">Paid Leave</option>
                  <option value="unpaid">Unpaid Leave</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
              </div>
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500">From Date</label>
                <input 
                  type="date" 
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0045ad]/20 focus:border-[#0045ad] transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500">To Date</label>
                <input 
                  type="date" 
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0045ad]/20 focus:border-[#0045ad] transition-all"
                />
              </div>
            </div>

            {/* Reason */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500">Reason for Leave</label>
              <textarea 
                rows={3}
                placeholder="Briefly explain your reason..."
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0045ad]/20 focus:border-[#0045ad] transition-all resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center mt-2">
              <button className="px-10 py-2.5 bg-[#0045ad] text-white rounded-xl font-bold text-sm shadow-sm hover:bg-[#00388c] active:scale-[0.98] transition-all">
                Submit Request
              </button>
            </div>
          </form>
        </div>

        {/* Past Records Section */}
        <div>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">Past Records</h2>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {pastLeaves.map((leave, index) => (
              <div key={leave.id} className={`p-4 flex items-center justify-between ${index !== pastLeaves.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-slate-800 text-sm">{leave.type}</h4>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs font-medium text-slate-500">{leave.days} Day(s)</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {leave.from} - {leave.to}
                  </p>
                </div>

                <div className="text-right">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide ${
                    leave.status === 'Approved' 
                    ? 'bg-emerald-50 text-emerald-600' 
                    : 'bg-rose-50 text-rose-500'
                  }`}>
                    {leave.status === 'Approved' 
                      ? <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      : <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                    }
                    {leave.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
