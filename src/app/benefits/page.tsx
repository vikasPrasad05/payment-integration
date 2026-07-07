'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock } from 'lucide-react';
import { usePayment } from '@/context/payment-context';

export default function Benefits() {
  const { openPaymentModal } = usePayment();

  const benefits = [
    {
      title: "Private Discord & Telegram Access",
      description: "Join over 15,000 active developers, founders, and creators. We have dedicated channels for code reviews, sharing designs, marketing experiments, and finding freelance clients.",
    },
    {
      title: "Monthly Digital Asset Updates",
      description: "Download verified templates and boilerplates every month. This includes clean HTML/CSS components, Next.js setups, Supabase configurations, and UI design files.",
    },
    {
      title: "Founder Networks & Matchmaking",
      description: "Meet potential co-founders, collaborators, or early users for your products. We organize monthly networking calls and virtual meetups to keep the community active.",
    },
    {
      title: "Exclusive Partner Discounts",
      description: "Get verified discounts and deals on hosting services, database plans, analytics tools, and domain names negotiated specifically for MakeLead members.",
    },
    {
      title: "Lifetime Access, Zero Subscriptions",
      description: "No monthly or yearly recurring billing. Pay once (just ₹39) and get all current resources plus all future updates forever. Completely risk-free.",
    },
    {
      title: "Premium Weekly Playbooks",
      description: "A compact weekly digest containing step-by-step guides on product launches, database tuning, SEO optimization, and conversions.",
    },
  ];

  return (
    <div className="relative min-h-screen bg-grid-pattern py-16 md:py-24">
      {/* glows */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold">
            Membership Privileges
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-100 tracking-tight">
            Why join MakeLead?
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
            A comprehensive list of benefits designed to help you build, design, and launch products faster.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-neutral-900/30 border border-neutral-900 rounded-2xl p-6 space-y-3"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" />
                <h3 className="text-base font-bold text-neutral-200">{benefit.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed pl-7">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table / Trust Box */}
        <div className="border border-neutral-900 bg-neutral-900/10 rounded-2xl p-6 md:p-8 space-y-6">
          <h3 className="text-lg font-bold text-neutral-200 text-center md:text-left">
            How we compare to other memberships
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="space-y-2 p-4 rounded-xl bg-neutral-900/40 border border-neutral-900">
              <h4 className="text-xs font-mono text-neutral-400 uppercase font-semibold">Traditional Courses</h4>
              <p className="text-lg font-extrabold text-neutral-350">₹2,999 - ₹9,999</p>
              <p className="text-[10px] text-neutral-550">Usually contains pre-recorded videos that quickly go out of date, with no active community support.</p>
            </div>
            <div className="space-y-2 p-4 rounded-xl bg-neutral-900/40 border border-neutral-900">
              <h4 className="text-xs font-mono text-neutral-400 uppercase font-semibold">Premium Masterminds</h4>
              <p className="text-lg font-extrabold text-neutral-350">₹999 / month</p>
              <p className="text-[10px] text-neutral-550">Expensive monthly recurring fees that pile up. Easy to forget to cancel when busy.</p>
            </div>
            <div className="space-y-2 p-4 rounded-xl border border-indigo-500/35 bg-indigo-900/10 relative overflow-hidden">
              <span className="absolute top-0 right-0 bg-indigo-650 text-[8px] font-bold text-white uppercase tracking-wider px-2 py-0.5 rounded-bl-lg">Best Value</span>
              <h4 className="text-xs font-mono text-indigo-400 uppercase font-semibold">MakeLead Club</h4>
              <p className="text-lg font-extrabold text-white">₹39 / Lifetime</p>
              <p className="text-[10px] text-neutral-300">A tiny, one-time payment for perpetual access. No hidden billing or upsells.</p>
            </div>
          </div>
        </div>

        {/* CTA section */}
        <div className="text-center space-y-4">
          <button
            onClick={openPaymentModal}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-550 text-white font-bold rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/30 active:scale-[0.98]"
          >
            Unlock All Benefits
          </button>
          <div className="flex justify-center items-center gap-1.5 text-[10px] text-neutral-500">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure connection & instant activation</span>
          </div>
        </div>

      </div>
    </div>
  );
}
