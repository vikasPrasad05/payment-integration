import Razorpay from 'razorpay';

const keyId = process.env.RAZORPAY_KEY_ID || '';
const keySecret = process.env.RAZORPAY_KEY_SECRET || '';

if (typeof window !== 'undefined') {
  throw new Error('Razorpay SDK can only be initialized on the server side.');
}

if (!keyId || !keySecret) {
  console.warn('Warning: Razorpay API keys (RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET) are missing.');
}

export const razorpay = keyId && keySecret
  ? new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    })
  : null;

