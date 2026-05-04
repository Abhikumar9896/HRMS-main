'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white border-slate-200">
      <div className="px-4 sm:pl-16 sm:pr-6">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="transition-opacity hover:opacity-80">
            <Image
              src="/image.png"
              alt="Lohchab Logo"
              width={140}
              height={28}
              className="h-6 sm:h-8 w-auto object-contain"
              priority
            />
          </Link>

          {/* Notification Center */}
          <div className="relative group">
            <button className="relative p-2.5 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-100 text-slate-400 hover:text-[#0045ad] focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
