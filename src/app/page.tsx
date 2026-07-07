'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Star, Heart, CheckCircle2, Zap, Users } from 'lucide-react';
import { usePayment } from '@/context/payment-context';
import Link from 'next/link';

export default function Home() {
  const { openPaymentModal } = usePayment();

  const testimonials = [
    {
      name: "Ananya Sharma",
      role: "Freelance Frontend Dev",
      avatarBg: "bg-indigo-500/20 text-indigo-300",
      content: "I was skeptical about the ₹39 price point, but the Next.js templates in the resource section saved me at least 15 hours of setup time. Highly recommended for freelancers.",
      rating: 5,
    },
    {
      name: "Rohit Verma",
      role: "SaaS Builder",
      avatarBg: "bg-emerald-500/20 text-emerald-300",
      content: "The private Telegram community alone is worth much more than ₹39. I met my co-founder here. If you want to build in public, this is a no-brainer.",
      rating: 5,
    },
    {
      name: "Siddharth Sen",
      role: "Product Designer",
      avatarBg: "bg-amber-500/20 text-amber-300",
      content: "Very clean resource list. The checklists for SEO and product design are extremely practical and straight to the point. No fluff.",
      rating: 5,
    },
  ];

  return (
    <div className="relative min-y-screen bg-grid-pattern overflow-hidden py-12 md:py-20">
      
      {/* Background radial glows */}
      <div className="absolute top-[-10%] left-[5%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 space-y-24">
        
        {/* Hero Section */}
        <section className="text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-400 text-xs font-semibold"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Lifetime Premium Club Access</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-100 leading-[1.15]"
          >
            Take Your Builder Journey <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-500 bg-clip-text text-transparent">
              To The Next Level.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-neutral-450 max-w-2xl mx-auto leading-relaxed"
          >
            Join MakeLead to unlock curated production-ready codebases, design templates, and an exclusive network of developers. All for a simple one-time payment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={openPaymentModal}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-550 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 active:scale-[0.98]"
            >
              Get Instant Access — ₹39
            </button>
            <Link
              href="/what-we-do"
              className="w-full sm:w-auto px-8 py-4 bg-neutral-900/60 hover:bg-neutral-900 text-neutral-300 font-medium rounded-xl text-sm border border-neutral-800 transition-all text-center flex items-center justify-center gap-1.5"
            >
              <span>See What&apos;s Included</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Core Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-6 pt-6 text-neutral-500 text-xs font-semibold"
          >
            <div className="flex items-center gap-1">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-neutral-400">4.9/5 Rating</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span>15,000+ Members</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Razorpay Secured</span>
            </div>
          </motion.div>
        </section>

        {/* Feature Overview (Trust & Transparency) */}
        <section className="bg-neutral-900/40 border border-neutral-900 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-150">
                Simple value. Zero fluff.
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                We believe that learning to build products shouldn&apos;t require expensive courses. MakeLead provides exact code boilerplates, checklists, and access to a community of builders for less than the cost of a cup of coffee.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-200">One-Time Payment</h4>
                    <p className="text-xs text-neutral-450">Pay once, keep lifetime access. No auto-renewals or hidden fees.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-200">Verified Resources</h4>
                    <p className="text-xs text-neutral-450">All boilerplates and design resources are pre-tested and ready for production.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dashboard / Preview Widget */}
            <div className="border border-neutral-800 bg-neutral-950/80 rounded-2xl p-6 space-y-6 shadow-xl relative">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider font-semibold">MakeLead Dashboard</span>
                <span className="text-[10px] text-emerald-450 bg-emerald-500/10 px-2 py-0.5 rounded-full font-semibold">Active Member</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-neutral-900/50 rounded-xl border border-neutral-850">
                  <div className="space-y-0.5">
                    <div className="text-xs font-mono text-neutral-250">nextjs-supabase-boilerplate.zip</div>
                    <div className="text-[9px] text-neutral-500">v1.2.0 &bull; Main Branch</div>
                  </div>
                  <span className="text-xs text-indigo-400 font-semibold cursor-pointer hover:underline" onClick={openPaymentModal}>Download</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-neutral-900/50 rounded-xl border border-neutral-850">
                  <div className="space-y-0.5">
                    <div className="text-xs font-mono text-neutral-250">saas-landing-page-figma.fig</div>
                    <div className="text-[9px] text-neutral-500">Design System Included</div>
                  </div>
                  <span className="text-xs text-indigo-400 font-semibold cursor-pointer hover:underline" onClick={openPaymentModal}>Download</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-neutral-900/50 rounded-xl border border-neutral-850">
                  <div className="space-y-0.5">
                    <div className="text-xs font-mono text-neutral-250">Telegram Private Channel Link</div>
                    <div className="text-[9px] text-neutral-500">2,482 Active Members Online</div>
                  </div>
                  <span className="text-xs text-indigo-400 font-semibold cursor-pointer hover:underline" onClick={openPaymentModal}>Get Invite</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Real Testimonials (Social Proof / Trust-Building) */}
        <section className="space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5">
              <Heart className="w-3.5 h-3.5 fill-current" /> Wall of Love
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">Loved by Creators & Builders</h2>
            <p className="text-sm text-neutral-450 max-w-md mx-auto">See what other builders have to say about the MakeLead membership.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-card p-6 rounded-2xl border border-neutral-850 space-y-4 text-left">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${t.avatarBg} flex items-center justify-center text-xs font-bold font-mono`}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-200">{t.name}</h4>
                    <p className="text-[10px] text-neutral-500">{t.role}</p>
                  </div>
                  <div className="flex text-amber-500 ml-auto gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed italic">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final call to action */}
        <section className="text-center py-12 bg-indigo-900/5 border border-indigo-500/10 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
          <div className="space-y-6 max-w-xl mx-auto relative z-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-100">Ready to Join the Circle?</h2>
            <p className="text-xs sm:text-sm text-neutral-400">
              One-time payment of ₹39. Lifetime updates. Cancel/Refund support available within 24 hours of purchase if unsatisfied.
            </p>
            <button
              onClick={openPaymentModal}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-550 text-white font-bold rounded-xl text-sm transition-all duration-200 active:scale-[0.98] shadow-lg shadow-indigo-600/30"
            >
              Get Instant Access
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
