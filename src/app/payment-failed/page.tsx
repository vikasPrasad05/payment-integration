'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function FailedPageContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id') || 'N/A';
  const reason = searchParams.get('reason') || searchParams.get('error') || 'The transaction was cancelled or declined.';

  return (
    <div className="relative min-h-screen bg-grid-pattern overflow-hidden flex items-center justify-center p-6">
      {/* Background radial glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-red-500/10 blur-[120px] pointer-events-none" />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-lg rounded-2xl glass-card bg-neutral-900/90 shadow-2xl p-8 border border-neutral-800 text-center space-y-6"
      >
        {/* Failure Icon Badge */}
        <div className="mx-auto w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/25">
          <AlertCircle className="w-8 h-8 text-red-400" />
        </div>

        {/* Text Headers */}
        <div className="space-y-2">
          <span className="text-xs font-mono text-red-400 uppercase tracking-widest font-semibold">
            Transaction Failed
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-100">Payment Unsuccessful</h1>
          <p className="text-sm text-neutral-400 max-w-xs mx-auto leading-relaxed">
            We couldn&apos;t process your ₹39 payment. No money was charged from your account.
          </p>
        </div>

        {/* Error Details */}
        <div className="bg-neutral-950/60 p-4 rounded-xl border border-red-950/20 space-y-2.5 text-xs text-left max-w-sm mx-auto">
          <div className="flex justify-between">
            <span className="text-neutral-500">Order ID:</span>
            <span className="font-mono text-neutral-300 font-semibold">{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Reason:</span>
            <span className="text-red-300 font-semibold text-right max-w-[200px] truncate">{reason}</span>
          </div>
        </div>

        <div className="w-full h-[1px] bg-neutral-800/80" />

        {/* Action Button */}
        <div className="space-y-3">
          <Link
            href="/?retry=true"
            className="w-full flex items-center justify-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-bold py-4 px-6 rounded-xl text-sm transition-all duration-200 shadow-lg active:scale-[0.98]"
          >
            <RefreshCw className="w-4 h-4 shrink-0" />
            <span>Retry Payment</span>
          </Link>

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

export default function FailedPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-neutral-950 text-neutral-200 flex items-center justify-center">
        <div className="animate-pulse font-mono text-xs">Loading payment details...</div>
      </div>
    }>
      <FailedPageContent />
    </Suspense>
  );
}
