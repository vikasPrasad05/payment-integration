'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, ShieldCheck, Sparkles, Send, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function SuccessPageContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id') || 'N/A';

  return (
    <div className="relative min-h-screen bg-grid-pattern overflow-hidden flex items-center justify-center p-6">
      {/* Background radial glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-lg rounded-2xl glass-card bg-neutral-900/90 shadow-2xl p-8 border border-neutral-800 text-center space-y-6"
      >
        {/* Success Icon Badge */}
        <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/25 relative">
          <CheckCircle className="w-8 h-8 text-emerald-400" />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 rounded-full border border-emerald-500/20"
          />
        </div>

        {/* Text Headers */}
        <div className="space-y-2">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Payment Successful
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-100">Welcome to MakeLead!</h1>
          <p className="text-sm text-neutral-400 max-w-xs mx-auto leading-relaxed">
            Your transaction has been securely verified and recorded. You are now a lifetime member.
          </p>
        </div>

        {/* Details Panel */}
        <div className="bg-neutral-950/60 p-4 rounded-xl border border-neutral-850 space-y-2.5 text-xs text-left max-w-sm mx-auto">
          <div className="flex justify-between">
            <span className="text-neutral-500">Order ID:</span>
            <span className="font-mono text-neutral-300 font-semibold">{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Amount Paid:</span>
            <span className="text-neutral-300 font-bold">₹39.00 INR</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Membership Status:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              Active <ShieldCheck className="w-3 h-3" />
            </span>
          </div>
        </div>

        <div className="w-full h-[1px] bg-neutral-800/80" />

        {/* Direct Action Link */}
        <div className="space-y-3">
          <a
            href="https://t.me/your_premium_channel_link" // Replace with actual channel link
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-6 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
          >
            <Send className="w-4 h-4 fill-current shrink-0" />
            <span>Join Our Telegram Channel</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-300 transition-colors pt-2"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Homepage
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-neutral-950 text-neutral-200 flex items-center justify-center">
        <div className="animate-pulse font-mono text-xs">Loading membership details...</div>
      </div>
    }>
      <SuccessPageContent />
    </Suspense>
  );
}
