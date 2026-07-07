'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Users, BookOpen, CheckCircle, Code } from 'lucide-react';
import { usePayment } from '@/context/payment-context';

export default function WhatWeDo() {
  const { openPaymentModal } = usePayment();

  const services = [
    {
      icon: <Terminal className="w-6 h-6 text-indigo-400" />,
      title: "Production Boilerplates & Codebases",
      description: "Get full-featured boilerplates built with modern tech stacks like Next.js, TailwindCSS, and Supabase. Features include pre-configured OAuth authentication, database connection wrappers, and responsive UI components.",
      features: ["Next.js App Router template", "Supabase authentication & database helpers", "TailwindCSS pre-styled components", "Fully typed with TypeScript"],
    },
    {
      icon: <Users className="w-6 h-6 text-indigo-400" />,
      title: "Interactive Maker Network",
      description: "Access our private Telegram and Discord channels. Connect directly with other indie developers, designers, and software entrepreneurs. Co-work virtually, get code reviews, and launch products together.",
      features: ["24/7 digital co-working spaces", "Monthly product feedback rounds", "Direct access to SaaS founder networks", "Collaborative launch support"],
    },
    {
      icon: <BookOpen className="w-6 h-6 text-indigo-400" />,
      title: "Actionable Premium Playbooks",
      description: "Practical, step-by-step guides explaining how to set up server caching, deploy sites to edge networks, optimize SQL schemas, configure metadata for SEO, and structure pricing modals for high conversions.",
      features: ["Step-by-step SEO checklists", "SaaS pricing optimization playbooks", "Supabase RLS security policies setup", "Server Action optimization tips"],
    },
  ];

  return (
    <div className="relative min-h-screen bg-grid-pattern py-16 md:py-24">
      {/* Glows */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold">
            Services & Resources
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-100 tracking-tight">
            What we build & deliver
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
            MakeLead provides high-value components, blueprints, and networks to speed up your development and shipping speed.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-neutral-900/30 border border-neutral-900 rounded-2xl p-8 flex flex-col md:flex-row gap-6 items-start"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shrink-0">
                {service.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-neutral-200">{service.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{service.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                      <CheckCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* High Trust Callout */}
        <div className="bg-neutral-900/50 border border-neutral-850 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-neutral-200 flex items-center gap-2 justify-center sm:justify-start">
              <Code className="w-4 h-4 text-indigo-400" />
              <span>Built for modern developers</span>
            </h4>
            <p className="text-xs text-neutral-450 max-w-sm">
              All codes and guides are documented clearly and updated regularly. No complex abstractions.
            </p>
          </div>
          <button
            onClick={openPaymentModal}
            className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 hover:bg-indigo-550 text-white font-bold rounded-xl text-xs transition-all duration-200 shadow-lg shadow-indigo-600/30 active:scale-[0.98]"
          >
            Unlock All Now
          </button>
        </div>

      </div>
    </div>
  );
}
