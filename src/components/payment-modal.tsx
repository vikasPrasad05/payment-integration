'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Mail, User, Phone, ArrowRight, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const [errors, setErrors] = useState({ name: '', email: '', mobile: '' });
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validateForm = () => {
    let valid = true;
    const newErrors = { name: '', email: '', mobile: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
      valid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      valid = false;
    }

    const cleanMobile = formData.mobile.replace(/\D/g, '');
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
      valid = false;
    } else if (cleanMobile.length < 10) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  interface RazorpayResponse {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }

  interface RazorpayFailedResponse {
    error: {
      metadata: {
        order_id: string;
        payment_id?: string;
      };
      description: string;
    };
  }

  interface RazorpayInstance {
    open: () => void;
    on: (event: string, callback: (response: RazorpayFailedResponse) => void) => void;
  }

  interface CustomWindow extends Window {
    Razorpay?: new (options: unknown) => RazorpayInstance;
  }

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError('');

    if (!validateForm()) return;

    setLoading(true);

    try {
      // 1. Create order on the server
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData.success) {
        throw new Error(orderData.error || 'Failed to create payment order. Please try again.');
      }

      const { orderId, amount, currency, keyId } = orderData;

      // 2. Configure Razorpay options
      const options = {
        key: keyId,
        amount: amount,
        currency: currency,
        name: 'MakeLead',
        description: 'Exclusive Premium Membership',
        image: '/logo.png', // Add a fallback if needed
        order_id: orderId,
        handler: async function (response: RazorpayResponse) {
          try {
            setLoading(true);
            // 3. Send payment details to verification endpoint
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success) {
              // Redirect to Success Page
              window.location.href = `/payment-success?order_id=${response.razorpay_order_id}`;
            } else {
              throw new Error(verifyData.error || 'Payment verification failed.');
            }
          } catch (err: unknown) {
            const errorObj = err as Error;
            window.location.href = `/payment-failed?order_id=${response.razorpay_order_id}&error=${encodeURIComponent(errorObj.message || 'Signature failed')}`;
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.mobile,
        },
        notes: {
          address: 'MakeLead HQ',
        },
        theme: {
          color: '#6366f1', // Indigo
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      // 3. Open Razorpay Checkout modal
      const customWindow = window as unknown as CustomWindow;
      if (customWindow.Razorpay) {
        const rzp = new customWindow.Razorpay(options);
        
        rzp.on('payment.failed', function (response: RazorpayFailedResponse) {
          const order_id = response.error.metadata.order_id || orderId;
          const reason = response.error.description || 'Payment failed';
          window.location.href = `/payment-failed?order_id=${order_id}&reason=${encodeURIComponent(reason)}`;
        });

        rzp.open();
      } else {
        throw new Error('Razorpay Checkout SDK failed to load. Please refresh and try again.');
      }
    } catch (err: unknown) {
      const errorObj = err as Error;
      console.error('Payment Modal error:', errorObj);
      setApiError(errorObj.message || 'An unexpected error occurred.');
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl glass-card bg-neutral-900/90 shadow-2xl z-10 border border-neutral-800"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-indigo-500/10 blur-[60px] rounded-full pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4 border-b border-neutral-800/60 relative">
              <div>
                <h3 className="text-xl font-semibold text-neutral-100 flex items-center gap-2">
                  Join MakeLead <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-mono">v1.0</span>
                </h3>
                <p className="text-sm text-neutral-400 mt-1">Get instant premium access for just ₹39</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close dialog"
                className="text-neutral-400 hover:text-neutral-200 transition-colors p-1.5 hover:bg-neutral-800/50 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Content */}
            <form onSubmit={handlePay} className="p-6 space-y-4">
              {apiError && (
                <div className="p-3 text-xs bg-red-950/50 border border-red-800/50 text-red-200 rounded-lg">
                  {apiError}
                </div>
              )}

              {/* Name Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-neutral-400" /> Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={loading}
                    placeholder="John Doe"
                    className={`w-full px-4 py-2.5 bg-neutral-950 border rounded-xl text-sm focus:outline-none transition-all placeholder:text-neutral-600 ${
                      errors.name
                        ? 'border-red-500/60 focus:border-red-500/80 focus:ring-1 focus:ring-red-500/30'
                        : 'border-neutral-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/30'
                    }`}
                  />
                </div>
                {errors.name && <p className="text-[11px] text-red-400 font-medium">{errors.name}</p>}
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-neutral-400" /> Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={loading}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-2.5 bg-neutral-950 border rounded-xl text-sm focus:outline-none transition-all placeholder:text-neutral-600 ${
                      errors.email
                        ? 'border-red-500/60 focus:border-red-500/80 focus:ring-1 focus:ring-red-500/30'
                        : 'border-neutral-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/30'
                    }`}
                  />
                </div>
                {errors.email && <p className="text-[11px] text-red-400 font-medium">{errors.email}</p>}
              </div>

              {/* Mobile Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-neutral-400" /> Mobile Number
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    disabled={loading}
                    placeholder="9876543210"
                    maxLength={15}
                    className={`w-full px-4 py-2.5 bg-neutral-950 border rounded-xl text-sm focus:outline-none transition-all placeholder:text-neutral-600 ${
                      errors.mobile
                        ? 'border-red-500/60 focus:border-red-500/80 focus:ring-1 focus:ring-red-500/30'
                        : 'border-neutral-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/30'
                    }`}
                  />
                </div>
                {errors.mobile && <p className="text-[11px] text-red-400 font-medium">{errors.mobile}</p>}
              </div>

              {/* Secure Payment Note */}
              <div className="flex items-center gap-2 text-[11px] text-neutral-400 bg-neutral-950/60 p-3 rounded-xl border border-neutral-900">
                <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Secured by 256-bit SSL encryption. Supporting UPI, Cards, Netbanking, & QR.</span>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 px-4 rounded-xl text-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-indigo-600/20 mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Secure Connection...</span>
                  </>
                ) : (
                  <>
                    <span>Pay ₹39 & Join Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
