'use client';

import Link from 'next/link';
import React from 'react';
import BottomNav from '@/components/BottomNav';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Statistics and Actions Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          <StatCard
            title="Present"
            value="22"
            subText="24 Total Days"
            icon="present"
          />
          <StatCard
            title="Absent"
            value="02"
            subText="Month-to-date"
            icon="absent"
          />
          <StatCard
            title="Leave"
            value="01"
            subText="Approved"
            icon="leave"
          />

          {/* View Attendance Action Card */}
          <Link href="/attendance" className="group h-full">
            <div className="relative h-full overflow-hidden bg-gradient-to-br from-[#0045ad] to-[#003688] p-4 md:p-5 rounded-2xl md:rounded-[1.25rem] shadow-md shadow-[#0045ad]/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between border border-[#0045ad]/50">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>

              <div className="flex justify-between items-start z-10">
                <div className="p-1.5 md:p-2 bg-white/20 backdrop-blur-sm rounded-xl text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                </div>
                <div className="hidden sm:block bg-white/20 backdrop-blur-sm p-1 rounded-full text-white transform group-hover:translate-x-1 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </div>
              </div>

              <div className="z-10 mt-3 md:mt-4">
                <h3 className="text-white text-sm md:text-base font-bold tracking-wide"> My Attendance</h3>

              </div>
            </div>
          </Link>
        </div>

        {/* Quick Applications Section */}
        <div className="mt-8">
          <h2 className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-widest mb-4">Quick Applications</h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 md:gap-6">
            <ActionCard title="Leave Apply" icon="leave" href="/leave" />
            <ActionCard title="Outdoor Duty" icon="outdoor" href="/outdoor-duty" />
            <ActionCard title="Short Time Off" icon="timeoff" href="#" />
            <ActionCard title="Training Apply" icon="training" href="#" />
            <ActionCard title="Miss Punch Apply" icon="punch" href="#" />
            <ActionCard title="Upload Document" icon="document" href="#" />
          </div>
        </div>

        {/* Manager Approvals Section */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-widest">Manager Approvals</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            <ApprovalCard title="Leave Approval" count="3" icon="leave" href="#" />
            <ApprovalCard title="Outdoor Duty Approval" count="1" icon="outdoor" href="#" />
            <ApprovalCard title="Short Time Approval" count="0" icon="timeoff" href="#" />
            <ApprovalCard title="Training Approval" count="5" icon="training" href="#" />
          </div>
        </div>

        {/* Celebrations & Joinings Grid */}
        <div className="mt-8">
          <h2 className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-widest mb-4">Community</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            <BirthdaySection />
            <NewJoiningsSection />
            <AnniversarySection />
            <EventsSection />
          </div>
        </div>

        {/* Mobile Bottom Navigation Spacer */}
        <div className="h-24 md:hidden"></div>
      </div>

      {/* Premium Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

function StatCard({ title, value, subText, icon }: { title: string, value: string, subText: string, icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    present: (
      <div className="p-2 md:p-2.5 bg-[#0045ad]/10 rounded-xl text-[#0045ad]">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
      </div>
    ),
    absent: (
      <div className="p-2 md:p-2.5 bg-[#6db5f2]/10 rounded-xl text-[#6db5f2]">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
      </div>
    ),
    leave: (
      <div className="p-2 md:p-2.5 bg-[#F1F5F9] rounded-xl text-[#64748B]">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
      </div>
    )
  };

  return (
    <div className="bg-white p-3 md:p-5 rounded-2xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between h-full">
      <div className="flex justify-between items-start mb-3 md:mb-4">
        <div className="flex-shrink-0 group-hover:scale-110 transition-transform duration-300 scale-90 md:scale-100">
          {icons[icon]}
        </div>
        <span className="text-[9px] md:text-[10px] font-bold text-[#64748B] bg-[#F8FAFC] px-2 py-0.5 rounded-full whitespace-nowrap border border-slate-100">
          {subText}
        </span>
      </div>

      <div>
        <div className="flex items-end gap-1 mb-0.5">
          <span className="text-2xl md:text-3xl font-bold text-[#0F172A] leading-none tracking-tight">{value}</span>
          <span className="text-[#64748B] text-[10px] md:text-xs font-semibold mb-0.5">Days</span>
        </div>
        <h3 className="text-[10px] md:text-[11px] font-bold text-[#94A3B8] uppercase tracking-widest leading-tight">{title}</h3>
      </div>
    </div>
  );
}

function ActionCard({ title, icon, href }: { title: string, icon: string, href: string }) {
  const icons: Record<string, React.ReactNode> = {
    leave: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" /></svg>,
    outdoor: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>,
    timeoff: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
    training: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>,
    punch: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10" /><path d="M5 12c0-3.866 3.134-7 7-7s7 3.134 7 7" /><path d="M8 12c0-2.209 1.791-4 4-4s4 1.791 4 4" /><path d="M11 12c0-.552.448-1 1-1s1 .448 1 1v2" /><path d="M12 11c1.105 0 2 .895 2 2v2" /><path d="M12 21v-3" /><path d="M12 11c-1.105 0-2 .895-2 2v3" /><path d="M12 15c-2.209 0-4-1.791-4-4" /></svg>,
    document: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
  };

  return (
    <Link href={href} className="group h-full block">
      <div className="bg-white p-3 md:p-4 rounded-xl md:rounded-2xl border border-[#E2E8F0] shadow-sm hover:shadow-md hover:border-[#0045ad]/30 transition-all duration-300 flex flex-col md:flex-row items-center md:justify-between h-full text-center md:text-left gap-2 md:gap-3">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3">
          <div className="p-2 md:p-2.5 bg-[#F8FAFC] rounded-lg md:rounded-xl text-[#64748B] group-hover:bg-[#0045ad]/10 group-hover:text-[#0045ad] transition-colors duration-300">
            {icons[icon]}
          </div>
          <span className="text-[11px] md:text-[13px] font-bold text-[#0F172A] group-hover:text-[#0045ad] transition-colors leading-tight">{title}</span>
        </div>
        <div className="hidden md:block text-[#94A3B8] group-hover:text-[#0045ad] group-hover:translate-x-0.5 transition-all duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
        </div>
      </div>
    </Link>
  );
}

function ApprovalCard({ title, count, icon, href }: { title: string, count: string, icon: string, href: string }) {
  const icons: Record<string, React.ReactNode> = {
    leave: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    outdoor: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
    timeoff: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
    training: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
  };

  const hasPending = parseInt(count) > 0;

  return (
    <Link href={href} className="group h-full block">
      <div className={`bg-white p-3 md:p-4 rounded-xl md:rounded-2xl border ${hasPending ? 'border-indigo-100 shadow-sm shadow-indigo-50' : 'border-[#E2E8F0]'} hover:shadow-md hover:border-indigo-300 transition-all duration-300 flex flex-col items-center justify-center text-center gap-2 h-full relative overflow-hidden`}>
        <div className="relative mb-1">
          <div className={`p-2 md:p-2.5 rounded-xl transition-colors duration-300 ${hasPending ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'bg-slate-50 text-slate-400'}`}>
            {icons[icon]}
          </div>
          {hasPending && (
            <div className="absolute -top-1.5 -right-1.5 z-20">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-30"></span>
                <span className="relative inline-flex items-center justify-center px-1.5 min-w-[18px] h-[18px] rounded-full bg-gradient-to-br from-rose-500 to-red-600 text-[9px] font-black text-white shadow-[0_2px_8px_rgba(244,63,94,0.4)] border-2 border-white leading-none">
                  {count}
                </span>
              </div>
            </div>
          )}
        </div>
        <div>
          <span className={`text-[11px] md:text-[12px] font-bold transition-colors leading-tight block ${hasPending ? 'text-[#0F172A]' : 'text-[#94A3B8]'}`}>{title}</span>
          <p className="text-[9px] text-[#94A3B8] font-medium mt-0.5">{hasPending ? 'Pending Requests' : 'Clear'}</p>
        </div>
      </div>
    </Link>
  );
}

function BirthdaySection() {
  const birthdays = [
    { id: 1, name: "Shubham", code: "3419", dept: "Painter | Service | Renault" },
    { id: 2, name: "Priya Sharma", code: "2105", dept: "Executive | HR | Corporate" },
    { id: 3, name: "Rahul Verma", code: "8842", dept: "Manager | Operations | Logistics" },
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % birthdays.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [birthdays.length]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % birthdays.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + birthdays.length) % birthdays.length);

  const person = birthdays[currentIndex];

  return (
    <div className="w-full bg-white rounded-[2rem] border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] p-4 md:p-6 relative overflow-hidden group">
      {/* Subtle celebratory background */}
      <div className="absolute top-0 right-0 p-4 opacity-[0.03] rotate-12 pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
      </div>

      {/* Navigation Buttons - More subtle on the sides */}
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20">
        <button onClick={prevSlide} className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-slate-100 text-slate-300 hover:text-[#0045ad] hover:border-[#0045ad]/20 transition-all pointer-events-auto opacity-0 group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button onClick={nextSlide} className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-slate-100 text-slate-300 hover:text-[#0045ad] hover:border-[#0045ad]/20 transition-all pointer-events-auto opacity-0 group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      <div className="flex flex-col items-center text-center">
        {/* Modern Profile Image Area */}
        <div className="relative mb-4">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-slate-50 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-slate-200"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
          </div>
          <div className="absolute bottom-0 right-0 bg-[#0045ad] text-white p-1.5 rounded-full shadow-lg border-2 border-white scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
          </div>
        </div>

        {/* Simplified Info Area */}
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2">
            <h4 className="text-lg md:text-xl font-black text-[#0F172A] tracking-tight">
              {person.name} • {person.code}
            </h4>
          </div>
          <p className="text-[#64748B] font-semibold text-xs md:text-sm uppercase tracking-widest leading-relaxed">
            {person.dept}
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-emerald-100">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Birthday Today
            </span>
          </div>
        </div>

        {/* Minimal Progress indicator */}
        <div className="mt-5 flex gap-1.5">
          {birthdays.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${index === currentIndex ? 'w-6 bg-[#0045ad]' : 'w-2 bg-slate-100'
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function NewJoiningsSection() {
  const joiners = [
    { id: 1, name: "Amit Kumar", code: "4021", dept: "Technician | Service | Maruti" },
    { id: 2, name: "Sneha Roy", code: "4025", dept: "Advisor | Sales | Corporate" },
    { id: 3, name: "Vikram Singh", code: "4030", dept: "Specialist | IT | Backend" },
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % joiners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [joiners.length]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % joiners.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + joiners.length) % joiners.length);

  const person = joiners[currentIndex];

  return (
    <div className="w-full bg-white rounded-[2rem] border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] p-4 md:p-6 relative overflow-hidden group">
      {/* Subtle welcome background */}
      <div className="absolute top-0 right-0 p-4 opacity-[0.03] -rotate-12 pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20">
        <button onClick={prevSlide} className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-slate-100 text-slate-300 hover:text-[#0045ad] hover:border-[#0045ad]/20 transition-all pointer-events-auto opacity-0 group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button onClick={nextSlide} className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-slate-100 text-slate-300 hover:text-[#0045ad] hover:border-[#0045ad]/20 transition-all pointer-events-auto opacity-0 group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      <div className="flex flex-col items-center text-center">
        {/* Modern Profile Image Area */}
        <div className="relative mb-4">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-slate-50 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-slate-200"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
          </div>
          <div className="absolute bottom-0 right-0 bg-[#0045ad] text-white p-1.5 rounded-full shadow-lg border-2 border-white scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
          </div>
        </div>

        {/* Simplified Info Area */}
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2">
            <h4 className="text-lg md:text-xl font-black text-[#0F172A] tracking-tight">
              {person.name} • {person.code}
            </h4>
          </div>
          <p className="text-[#64748B] font-semibold text-xs md:text-sm uppercase tracking-widest leading-relaxed">
            {person.dept}
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-blue-100">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
              New Member
            </span>
          </div>
        </div>

        {/* Minimal Progress indicator */}
        <div className="mt-5 flex gap-1.5">
          {joiners.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${index === currentIndex ? 'w-6 bg-[#0045ad]' : 'w-2 bg-slate-100'
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function AnniversarySection() {
  const anniversaries = [
    { id: 1, name: "Sanjay Gupta", code: "1052", dept: "Senior Painter | 5 Years" },
    { id: 2, name: "Megha Singh", code: "2841", dept: "HR Manager | 2 Years" },
    { id: 3, name: "Karan Malhotra", code: "1105", dept: "Service Head | 10 Years" },
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % anniversaries.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [anniversaries.length]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % anniversaries.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + anniversaries.length) % anniversaries.length);

  const person = anniversaries[currentIndex];

  return (
    <div className="w-full bg-white rounded-[2rem] border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] p-4 md:p-6 relative overflow-hidden group">
      {/* Subtle celebratory background */}
      <div className="absolute top-0 right-0 p-4 opacity-[0.03] rotate-45 pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20">
        <button onClick={prevSlide} className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-slate-100 text-slate-300 hover:text-[#0045ad] hover:border-[#0045ad]/20 transition-all pointer-events-auto opacity-0 group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button onClick={nextSlide} className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-slate-100 text-slate-300 hover:text-[#0045ad] hover:border-[#0045ad]/20 transition-all pointer-events-auto opacity-0 group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      <div className="flex flex-col items-center text-center">
        {/* Modern Profile Image Area */}
        <div className="relative mb-4">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-slate-50 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-slate-200"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
          </div>
          <div className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1.5 rounded-full shadow-lg border-2 border-white scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
          </div>
        </div>

        {/* Simplified Info Area */}
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2">
            <h4 className="text-lg md:text-xl font-black text-[#0F172A] tracking-tight">
              {person.name} • {person.code}
            </h4>
          </div>
          <p className="text-[#64748B] font-semibold text-xs md:text-sm uppercase tracking-widest leading-relaxed">
            {person.dept}
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-indigo-100">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
              Work Anniversary
            </span>
          </div>
        </div>

        {/* Minimal Progress indicator */}
        <div className="mt-5 flex gap-1.5">
          {anniversaries.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${index === currentIndex ? 'w-6 bg-indigo-600' : 'w-2 bg-slate-100'
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function EventsSection() {
  const announcements = [
    { id: 1, title: "Annual General Meeting", date: "May 15", tag: "Corporate" },
    { id: 2, title: "New Leave Policy Update", date: "May 10", tag: "HR" },
    { id: 3, title: "Team Lunch & Celebration", date: "May 05", tag: "Social" },
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [announcements.length]);

  const announcement = announcements[currentIndex];

  return (
    <div className="w-full bg-[#0045ad] rounded-[2rem] shadow-[0_8px_30px_rgba(0,69,173,0.15)] p-4 md:p-6 relative overflow-hidden flex flex-col justify-between min-h-[220px]">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
        <div className="w-48 h-48 rounded-full border-[20px] border-white"></div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/20">
            Announcements
          </span>
          <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">
            {announcement.date}
          </span>
        </div>

        <div className="relative h-24 overflow-hidden">
          {announcements.map((item, index) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${index === currentIndex ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
            >
              <h3 className="text-xl md:text-2xl font-black text-white leading-tight mb-2 pr-12">
                {item.title}
              </h3>
              <p className="text-white/70 text-xs font-semibold uppercase tracking-[0.2em]">
                Category: {item.tag}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex gap-1.5">
          {announcements.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${index === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/30'
                }`}
            />
          ))}
        </div>
        <button className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
          View All
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
        </button>
      </div>
        <BottomNav />
    </div>
  );
}
