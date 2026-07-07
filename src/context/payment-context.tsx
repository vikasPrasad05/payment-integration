'use client';

import React, { createContext, useContext, useState } from 'react';
import PaymentModal from '@/components/payment-modal';

interface PaymentContextType {
  openPaymentModal: () => void;
  closePaymentModal: () => void;
  isModalOpen: boolean;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export function PaymentProvider({ children }: { children: React.ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openPaymentModal = () => setIsModalOpen(true);
  const closePaymentModal = () => setIsModalOpen(false);

  return (
    <PaymentContext.Provider value={{ openPaymentModal, closePaymentModal, isModalOpen }}>
      {children}
      <PaymentModal isOpen={isModalOpen} onClose={closePaymentModal} />
    </PaymentContext.Provider>
  );
}

export function usePayment() {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  return context;
}
