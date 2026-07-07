import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Missing payment details for verification.' },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      console.error('RAZORPAY_KEY_SECRET is not configured on the server.');
      return NextResponse.json(
        { error: 'Server configuration error.' },
        { status: 500 }
      );
    }

    if (!supabaseAdmin) {
      console.error('Supabase client is not configured on the server.');
      return NextResponse.json(
        { error: 'Server configuration error: Database client is missing.' },
        { status: 500 }
      );
    }

    // 1. Verify Razorpay Signature
    // Signature format: HMAC-SHA256(order_id + "|" + payment_id, key_secret)
    const dataToSign = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(dataToSign)
      .digest('hex');

    const isSignatureValid = expectedSignature === razorpay_signature;

    if (!isSignatureValid) {
      console.warn('Payment signature verification failed.');
      
      // Update record status to failed in Supabase
      await supabaseAdmin
        .from('memberships')
        .update({
          status: 'failed',
          razorpay_payment_id,
          razorpay_signature,
          updated_at: new Date().toISOString(),
        })
        .eq('razorpay_order_id', razorpay_order_id);

      return NextResponse.json(
        { error: 'Invalid payment signature. Potential fraud detected.' },
        { status: 400 }
      );
    }

    // 2. Signature is valid - update the database status to 'paid'
    const { data, error: dbError } = await supabaseAdmin
      .from('memberships')
      .update({
        status: 'paid',
        razorpay_payment_id,
        razorpay_signature,
        updated_at: new Date().toISOString(),
      })
      .eq('razorpay_order_id', razorpay_order_id)
      .select();

    if (dbError) {
      console.error('Supabase DB Error updating paid membership:', dbError);
      return NextResponse.json(
        { error: 'Database update failed, but payment was verified.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Payment verified and recorded successfully.',
      membership: data?.[0] || null,
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error('Error in /api/verify-payment:', err);
    return NextResponse.json(
      { error: err.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
