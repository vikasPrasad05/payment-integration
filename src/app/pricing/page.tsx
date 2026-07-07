'use client';

import React from 'react';
import { CheckCircle2, Lock, ShieldCheck, RefreshCw } from 'lucide-react';
import { usePayment } from '@/context/payment-context';

export default function Pricing() {
  const { openPaymentModal } = usePayment();

  const pricingFeatures = [
    "Full access to all current Next.js/Supabase boilerplates",
    "Immediate entry to the private Discord/Telegram channels",
    "Monthly updates on templates and digital assets",
    "Exclusive discounts on premium APIs and developer tools",
    "Zero recurring monthly fees or annual subscriptions",
    "Direct support at support@makelead.co"
  ];

  return (
    <div className="relative min-h-screen bg-grid-pattern py-16 md:py-24">
      {/* glows */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold">
            Simple Billing
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-100 tracking-tight">
            One-time tiny investment
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Get lifetime membership access immediately. No recurring subscriptions or automatic upgrades.
          </p>
        </div>

        {/* Pricing Card Section */}
        <div className="max-w-md mx-auto relative rounded-3xl border border-indigo-500/25 bg-neutral-900/60 p-8 shadow-2xl overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-bl-xl uppercase">
            Special Launch Offer
          </div>
          
          <div className="space-y-6 text-center">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold">Lifetime Membership</span>
            <h3 className="text-xl font-bold text-neutral-100">MakeLead Club</h3>
            
            <div className="flex items-baseline justify-center gap-2 py-4">
              <span className="text-5xl font-extrabold text-white">₹39</span>
              <span className="text-sm text-neutral-500 line-through">₹999</span>
              <span className="text-xs text-neutral-400">one-time</span>
            </div>

            <div className="w-full h-[1px] bg-neutral-800" />

            <ul className="text-left space-y-3.5 py-4">
              {pricingFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={openPaymentModal}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-550 text-white font-bold rounded-xl text-sm transition-all duration-200 active:scale-[0.98] shadow-lg shadow-indigo-600/30"
            >
              Get Instant Access
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-500 pt-2 border-t border-neutral-900">
              <Lock className="w-3.5 h-3.5" />
              <span>100% Secure checkout via Razorpay</span>
            </div>
          </div>
        </div>

        {/* Security & Trust Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="p-5 rounded-2xl border border-neutral-900 bg-neutral-900/20 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-neutral-200">Razorpay Verified</h4>
            <p className="text-[10px] text-neutral-450 leading-relaxed">Transactions are processed securely through Razorpay payment gateway.</p>
          </div>

          <div className="p-5 rounded-2xl border border-neutral-900 bg-neutral-900/20 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/20">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-neutral-200">SSL Encrypted</h4>
            <p className="text-[10px] text-neutral-450 leading-relaxed">All operations are covered with 256-bit SSL network encryption protocols.</p>
          </div>

          <div className="p-5 rounded-2xl border border-neutral-900 bg-neutral-900/20 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-violet-500/10 text-violet-400 flex items-center justify-center mx-auto border border-violet-500/20">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-neutral-200">24-Hour Refund</h4>
            <p className="text-[10px] text-neutral-450 leading-relaxed">Not happy with the templates? Contact support within 24 hours for a full refund.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
