'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { usePayment } from '@/context/payment-context';

export default function Navbar() {
  const pathname = usePathname();
  const { openPaymentModal } = usePayment();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'What We Do', href: '/what-we-do' },
    { name: 'Benefits', href: '/benefits' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'FAQs', href: '/faqs' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-900 bg-neutral-950/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Name */}
        <Link href="/" className="flex items-center hover:opacity-90 transition-opacity">
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-neutral-100 to-neutral-400 bg-clip-text text-transparent">
            MakeLead
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors py-1 relative ${
                  isActive ? 'text-indigo-400 font-semibold' : 'text-neutral-455 hover:text-neutral-100'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Call to Action Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={openPaymentModal}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-550 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.98]"
          >
            Join Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="md:hidden text-neutral-400 hover:text-neutral-200 transition-colors p-1.5 hover:bg-neutral-900 rounded-lg"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <nav className="md:hidden border-t border-neutral-900 bg-neutral-950 px-6 py-4 flex flex-col gap-4 shadow-xl">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm py-2 px-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-neutral-900 text-indigo-400 font-semibold border-l-2 border-indigo-500'
                    : 'text-neutral-400 hover:text-neutral-100 hover:bg-neutral-900/50'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <button
            onClick={() => {
              setIsOpen(false);
              openPaymentModal();
            }}
            className="w-full mt-2 py-3 bg-indigo-600 hover:bg-indigo-550 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 text-center transition-all"
          >
            Join Now
          </button>
        </nav>
      )}
    </header>
  );
}
