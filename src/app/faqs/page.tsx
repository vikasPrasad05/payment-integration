'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Mail } from 'lucide-react';
import { usePayment } from '@/context/payment-context';

export default function FAQs() {
  const { openPaymentModal } = usePayment();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "What exactly is MakeLead?",
      answer: "MakeLead is a premium curated community and resource library for developers, creators, and digital entrepreneurs. By joining, you get lifetime access to verified codebase templates, UI packages, product guides, and our private Telegram and Discord networking channels."
    },
    {
      question: "Is the ₹39 fee a recurring subscription?",
      answer: "No. This is a strict one-time payment of ₹39 for lifetime access. There are absolutely no recurring monthly or annual bills, auto-renewals, or surprise upsells."
    },
    {
      question: "What payment methods are supported?",
      answer: "Our checkout integrates with Razorpay, supporting all major payment networks in India including UPI (Google Pay, PhonePe, Paytm, BHIM), QR Codes, Credit/Debit cards (Visa, Mastercard, RuPay), and major Net Banking banks."
    },
    {
      question: "How do I access the resources after successful payment?",
      answer: "Immediately after the Razorpay gateway verifies the payment, the checkout modal will redirect you to a payment success welcome page containing the direct link to join our private channels. You will also receive a registration email with all resource download links."
    },
    {
      question: "What if my payment fails or gets stuck?",
      answer: "If you experience any issues, you will automatically be redirected to a payment-failed retry page. You can try the payment again or reach out directly to support@makelead.co for swift manual verification and assistance."
    },
    {
      question: "Can I request a refund if I'm not satisfied?",
      answer: "Yes, we offer a 24-hour refund window. If you check out the materials and feel they are not suited for your projects, simply drop us an email at support@makelead.co within 24 hours of purchase, and we will issue a full refund."
    }
  ];

  return (
    <div className="relative min-h-screen bg-grid-pattern py-16 md:py-24">
      {/* glows */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold">
            Common Questions
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-100 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Everything you need to know about MakeLead, payments, resources, and membership support.
          </p>
        </div>

        {/* FAQs Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index} 
                className="rounded-xl border border-neutral-900 bg-neutral-900/10 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm sm:text-base text-neutral-250 hover:text-neutral-100 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className={`w-4.5 h-4.5 shrink-0 ${isOpen ? 'text-indigo-400' : 'text-neutral-500'}`} />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown 
                    className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-indigo-400' : ''}`} 
                  />
                </button>
                
                {isOpen && (
                  <div className="px-5 pb-5 pl-12 text-xs sm:text-sm text-neutral-400 leading-relaxed border-t border-neutral-900/30 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="bg-neutral-900/20 border border-neutral-900 rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <h3 className="text-base font-bold text-neutral-200">Still have questions?</h3>
          <p className="text-xs sm:text-sm text-neutral-450 max-w-md mx-auto">
            Our support desk is always active. Get in touch directly and we will respond within 4 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="mailto:support@makelead.co"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-850 text-neutral-350 text-xs font-semibold border border-neutral-800 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Email: support@makelead.co</span>
            </a>
            <button
              onClick={openPaymentModal}
              className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 hover:bg-indigo-550 text-white font-bold rounded-xl text-xs transition-all duration-200 shadow-lg shadow-indigo-600/30 active:scale-[0.98]"
            >
              Join MakeLead Club
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
