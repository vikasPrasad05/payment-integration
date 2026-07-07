import { NextResponse } from 'next/server';
import { razorpay } from '@/lib/razorpay';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, mobile } = body;

    // Validate inputs
    if (!name || !email || !mobile) {
      return NextResponse.json(
        { error: 'Name, email, and mobile number are required.' },
        { status: 400 }
      );
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // Simple mobile validation (10 digits minimum)
    const cleanMobile = mobile.replace(/\D/g, '');
    if (cleanMobile.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }
    if (!razorpay) {
      return NextResponse.json(
        { error: 'Razorpay API keys are not configured on the server.' },
        { status: 500 }
      );
    }

    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Supabase API keys are not configured on the server.' },
        { status: 500 }
      );
    }

    // Razorpay amount is in currency subunits (paise for INR). So ₹39 = 3900 paise.
    const amount = 3900; 
    const currency = 'INR';

    // 1. Create order in Razorpay
    const options = {
      amount,
      currency,
      receipt: `receipt_memb_${Date.now()}`,
      notes: {
        name,
        email,
        mobile: cleanMobile,
      },
    };

    const order = await razorpay.orders.create(options);

    if (!order || !order.id) {
      throw new Error('Failed to create order on Razorpay servers.');
    }

    // 2. Save the order in Supabase memberships table as 'pending'
    const { error: dbError } = await supabaseAdmin
      .from('memberships')
      .insert([
        {
          name,
          email,
          mobile: cleanMobile,
          razorpay_order_id: order.id,
          amount: 39.00,
          status: 'pending',
        },
      ]);

    if (dbError) {
      console.error('Supabase DB Error inserting pending membership:', dbError);
      // Note: We still return the order, but warning that DB insertion failed.
      // In production, we'd log this to an error tracking service.
    }

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error('Error in /api/create-order:', err);
    return NextResponse.json(
      { error: err.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
