'use client';

import React from 'react';
import BottomNav from '@/components/BottomNav';

export default function OutdoorDutyPage() {
  const pastDuties = [
    { id: 1, location: "Delhi Office", date: "Apr 15, 2026", status: "Approved", reason: "Client Meeting" },
    { id: 2, location: "Gurgaon Site", date: "Mar 22, 2026", status: "Approved", reason: "Project Inspection" },
    { id: 3, location: "Noida Branch", date: "Feb 10, 2026", status: "Rejected", reason: "Internal Audit" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 md:pb-8 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 pl-2">
          <div>
            <h1 className="text-xl md:text-2xl font-black text-[#0F172A] tracking-tight">Outdoor Duty</h1>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">Request on-site attendance</p>
          </div>
        </div>

        {/* Application Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 md:p-6 mb-8">
          <form className="space-y-5">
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

            {/* Location Field */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500">Location</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="e.g. Client Site, Branch Office"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0045ad]/20 focus:border-[#0045ad] transition-all"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
              </div>
            </div>

            {/* Reason Field */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500">Reason / Purpose</label>
              <textarea 
                rows={3}
                placeholder="Briefly explain the purpose of your visit..."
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
            {pastDuties.map((duty, index) => (
              <div key={duty.id} className={`p-4 flex items-center justify-between ${index !== pastDuties.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-slate-800 text-sm">{duty.location}</h4>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs font-medium text-slate-500">{duty.date}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 italic">"{duty.reason}"</p>
                </div>

                <div className="text-right">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide ${
                    duty.status === 'Approved' 
                    ? 'bg-emerald-50 text-emerald-600' 
                    : 'bg-rose-50 text-rose-500'
                  }`}>
                    {duty.status === 'Approved' 
                      ? <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      : <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                    }
                    {duty.status}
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
