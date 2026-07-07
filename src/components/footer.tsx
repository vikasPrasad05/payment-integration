'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-900 py-12 bg-neutral-950/80">
      <div className="max-w-6xl mx-auto px-6 space-y-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo/Name */}
          <div className="flex items-center">
            <Link href="/" className="font-semibold text-sm tracking-tight text-neutral-200 hover:text-neutral-100 transition-colors">
              MakeLead
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-xs text-neutral-500 text-center">
            &copy; {new Date().getFullYear()} MakeLead. All rights reserved. Made for creators & builders.
          </p>

          {/* Legal Links */}
          <div className="flex items-center gap-6 text-xs text-neutral-550">
            <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
            <a href="mailto:support@makelead.co" className="hover:text-neutral-400 transition-colors">Support</a>
          </div>
        </div>

        {/* Security & Trust Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6 border-t border-neutral-900/60 text-[10px] text-neutral-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Secured by Razorpay checkout</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-neutral-800" />
          <div className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-neutral-500" />
            <span>256-Bit SSL Encrypted Transactions</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
