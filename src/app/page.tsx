'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ChevronDown, 
  CheckCircle2, 
  Terminal, 
  Users, 
  BookOpen, 
  Rocket, 
  Zap, 
  ShieldCheck, 
  Lock, 
  Star 
} from 'lucide-react';
import PaymentModal from '@/components/payment-modal';

// FAQ Item Data Type
interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What exactly is GETLead?",
    answer: "GETLead is a curated collective of developers, creators, and digital entrepreneurs. By joining, you get access to our private channels, hand-picked digital assets, templates, codebases, and a weekly digest of high-impact strategies."
  },
  {
    question: "Is the ₹39 fee a subscription?",
    answer: "No. This is a one-time payment of ₹39 for lifetime membership. There are no recurring subscriptions, hidden fees, or auto-renewals."
  },
  {
    question: "What payment methods are supported?",
    answer: "Our checkout supports all major Indian payment methods, including UPI (GPay, PhonePe, Paytm), QR Codes, Credit/Debit Cards, and Net Banking."
  },
  {
    question: "How do I access the club after payment?",
    answer: "Immediately after successful payment verification, you will be redirected to our welcome page, which contains the direct link to join our premium Telegram/Discord channel. You will also receive an email confirmation."
  },
  {
    question: "Can I get support if my payment fails?",
    answer: "Absolutely. If you experience any payment issues, our checkout will automatically redirect you to a payment failed page with a direct retry button. You can also reach out to support@getlead.co for help."
  }
];

function SearchParamsHandler({ onRetry }: { onRetry: () => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    if (searchParams.get('retry') === 'true') {
      onRetry();
    }
  }, [searchParams, onRetry]);
  return null;
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleCTA = React.useCallback(() => {
    setIsModalOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-grid-pattern overflow-hidden">
      <Suspense fallback={null}>
        <SearchParamsHandler onRetry={handleCTA} />
      </Suspense>
      {/* Background radial glows */}
      <div className="absolute top-[-10%] left-[5%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[130px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-900 bg-neutral-950/60 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-neutral-100 to-neutral-400 bg-clip-text text-transparent">
              GETLead
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-400 font-medium">
            <a href="#features" className="hover:text-neutral-100 transition-colors">What We Do</a>
            <a href="#benefits" className="hover:text-neutral-100 transition-colors">Benefits</a>
            <a href="#pricing" className="hover:text-neutral-100 transition-colors">Pricing</a>
            <a href="#faqs" className="hover:text-neutral-100 transition-colors">FAQs</a>
          </nav>

          <button
            onClick={handleCTA}
            className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-semibold border border-neutral-800 transition-all active:scale-[0.98]"
          >
            Join Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 text-xs font-medium"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Premium Membership Launch</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-100 leading-[1.1]"
          >
            Accelerate Your Digital Journey <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-500 bg-clip-text text-transparent">
              For Just ₹39
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
          >
            Skip the trial-and-error. Join a premium collective of builders and get lifetime access to verified starter kits, UI templates, and a network that moves you forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={handleCTA}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 active:scale-[0.98]"
            >
              Get Instant Access — ₹39
            </button>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 bg-neutral-900/60 hover:bg-neutral-900 text-neutral-300 font-medium rounded-xl text-sm border border-neutral-800 transition-all"
            >
              Learn More
            </a>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-6 pt-8 text-neutral-500 text-xs font-medium"
          >
            <div className="flex items-center gap-1">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-neutral-400 font-semibold">4.9/5 Rating</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span>15,000+ Members</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Razorpay Verified</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Do / Features Section */}
      <section id="features" className="py-20 border-t border-neutral-900 bg-neutral-950/20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">Everything You Need To Grow</h2>
            <p className="text-sm text-neutral-400">We package high-value resources and networks into a micro-membership that fits your budget.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass-card glass-card-hover p-8 rounded-2xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                <Terminal className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-100">Ready-To-Use Codebases</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Unlock fully responsive boilerplates (Next.js, Tailwind, Supabase) and custom components designed to save you hundreds of dev hours.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card glass-card-hover p-8 rounded-2xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                <Users className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-100">Vibrant Community</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Connect with like-minded creators, software developers, and founders. Exchange feedback, discover partners, and co-work digitally.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card glass-card-hover p-8 rounded-2xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                <BookOpen className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-100">Premium Playbooks</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Access step-by-step guides on product design, database optimization, SEO setup, and marketing for micro-startups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 border-t border-neutral-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Visual Panel */}
            <div className="relative rounded-2xl border border-neutral-800 bg-neutral-900/40 p-8 overflow-hidden space-y-6">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-600/10 blur-[50px] rounded-full" />
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <span className="text-xs font-mono text-neutral-400">GETLEAD RESOURCES</span>
                <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full font-semibold">UPDATED TODAY</span>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-neutral-950/60 rounded-xl border border-neutral-800/50">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-xs font-mono text-neutral-200">nextjs-supabase-saas-template.zip</span>
                  <span className="text-[10px] text-neutral-500 ml-auto font-mono">1.2 MB</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-neutral-950/60 rounded-xl border border-neutral-800/50">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-xs font-mono text-neutral-200">seo-checklist-checklist-v2.pdf</span>
                  <span className="text-[10px] text-neutral-500 ml-auto font-mono">820 KB</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-neutral-950/60 rounded-xl border border-neutral-800/50">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0 animate-pulse" />
                  <span className="text-xs font-mono text-neutral-200">Weekly Digest #47.md</span>
                  <span className="text-[10px] text-indigo-400 ml-auto font-mono">24 KB</span>
                </div>
              </div>
              <div className="bg-neutral-950/60 p-4 rounded-xl border border-neutral-850 space-y-2">
                <div className="flex justify-between text-xs text-neutral-400 font-medium">
                  <span>Regular Value</span>
                  <span className="line-through">₹4,999</span>
                </div>
                <div className="flex justify-between text-sm text-neutral-200 font-bold">
                  <span>Elite Member Price</span>
                  <span className="text-indigo-400">₹39</span>
                </div>
              </div>
            </div>

            {/* List Panel */}
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">Why Pay Thousands? Get It For ₹39.</h2>
              <p className="text-sm text-neutral-400">
                We believe premium education and network access shouldn&apos;t cost you a fortune. We curate, build, and negotiate resources so you can skip the paywalls.
              </p>

              <ul className="space-y-3">
                {[
                  "Lifetime entry to private Discord & Telegram channels",
                  "Direct access to active SaaS founder networks",
                  "Monthly downloads of HTML, CSS, React templates",
                  "Exclusive discounts on premium SaaS tools and APIs",
                  "Zero recurring subscriptions. Pay once, use forever",
                  "Premium weekly newsletters detailing modern growth engines"
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-neutral-300">
                    <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleCTA}
                className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 font-semibold group transition-all"
              >
                <span>Unlock all benefits today</span>
                <Rocket className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 border-t border-neutral-900 bg-neutral-950/20 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">Unbeatable Micro-pricing</h2>
            <p className="text-sm text-neutral-400">Join the circle today. High value, tiny investment.</p>
          </div>

          <div className="relative max-w-md mx-auto rounded-3xl border border-indigo-500/25 bg-neutral-900/60 p-8 shadow-xl overflow-hidden">
            <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-bl-xl uppercase">
              Limited Offer
            </div>
            
            <div className="space-y-4 text-center">
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold">Lifetime Access</span>
              <h3 className="text-lg font-bold text-neutral-200">GETLead Membership</h3>
              
              <div className="flex items-baseline justify-center gap-2 py-4">
                <span className="text-5xl font-extrabold text-white">₹39</span>
                <span className="text-sm text-neutral-500 line-through">₹999</span>
                <span className="text-xs text-neutral-400">one-time</span>
              </div>

              <div className="w-full h-[1px] bg-neutral-800" />

              <ul className="text-left space-y-3.5 py-4">
                {[
                  "No credit card required to start",
                  "Instantly active account dashboard",
                  "Includes templates and channel link",
                  "Secure billing verified by Razorpay"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleCTA}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-all duration-200 active:scale-[0.98] shadow-lg shadow-indigo-600/30"
              >
                Unlock Access Now
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-500 pt-2">
                <Lock className="w-3.5 h-3.5" />
                <span>100% Secure Transaction. 256-bit SSL encryption.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-20 border-t border-neutral-900">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">Frequently Asked Questions</h2>
            <p className="text-sm text-neutral-400">Got questions? We&apos;ve got answers.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index} 
                  className="rounded-xl border border-neutral-850 bg-neutral-900/30 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm sm:text-base text-neutral-200 hover:text-neutral-100 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown 
                      className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-indigo-400' : ''}`} 
                    />
                  </button>
                  
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-neutral-400 leading-relaxed border-t border-neutral-850/30 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 border-t border-neutral-900 bg-neutral-950/40 relative">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to Elevate Your Network?</h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            Join 15,000+ creators, builders, and developers who have upgraded their journey. One-time payment. Lifetime value.
          </p>
          <button
            onClick={handleCTA}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-all duration-200 active:scale-[0.98] shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40"
          >
            Unlock Lifetime Access — ₹39
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-900 py-10 bg-neutral-950/80">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-sm tracking-tight text-neutral-200">
              GETLead
            </span>
          </div>

          <p className="text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} GETLead. All rights reserved. Made for creators & builders.
          </p>

          <div className="flex items-center gap-6 text-xs text-neutral-500">
            <a href="#" className="hover:text-neutral-400">Terms of Service</a>
            <a href="#" className="hover:text-neutral-400">Privacy Policy</a>
            <a href="mailto:support@getlead.co" className="hover:text-neutral-400">Support</a>
          </div>
        </div>
      </footer>

      {/* Payment Modal Popup */}
      <PaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
