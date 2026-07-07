import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature');

    if (!signature) {
      console.warn('Webhook signature missing from request headers.');
      return NextResponse.json({ error: 'Signature missing' }, { status: 400 });
    }

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('RAZORPAY_WEBHOOK_SECRET is not configured on the server.');
      return NextResponse.json({ error: 'Server configuration missing' }, { status: 500 });
    }

    if (!supabaseAdmin) {
      console.error('Supabase client is not configured on the server.');
      return NextResponse.json({ error: 'Server configuration missing: Database client is missing' }, { status: 500 });
    }

    // 1. Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex');

    if (expectedSignature !== signature) {
      console.warn('Webhook signature verification failed.');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // 2. Parse the body payload
    const payload = JSON.parse(rawBody);
    const event = payload.event;
    const payment = payload.payload.payment?.entity;
    
    if (!payment) {
      return NextResponse.json({ success: true, message: 'No payment entity found' });
    }

    const razorpayOrderId = payment.order_id;
    const razorpayPaymentId = payment.id;

    if (!razorpayOrderId) {
      // Direct payments without orders (e.g. standard payment links) are ignored in this integration
      return NextResponse.json({ success: true, message: 'Payment has no associated order_id' });
    }

    console.log(`Received webhook event "${event}" for order: ${razorpayOrderId}`);

    // 3. Handle specific payment events
    if (event === 'payment.captured') {
      const { error } = await supabaseAdmin
        .from('memberships')
        .update({
          status: 'paid',
          razorpay_payment_id: razorpayPaymentId,
          updated_at: new Date().toISOString(),
        })
        .eq('razorpay_order_id', razorpayOrderId);

      if (error) {
        console.error('Webhook error updating paid status in Supabase:', error);
        return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
      }
      
      console.log(`Successfully updated order ${razorpayOrderId} to paid via Webhook.`);
    } else if (event === 'payment.failed') {
      const { error } = await supabaseAdmin
        .from('memberships')
        .update({
          status: 'failed',
          razorpay_payment_id: razorpayPaymentId,
          updated_at: new Date().toISOString(),
        })
        .eq('razorpay_order_id', razorpayOrderId);

      if (error) {
        console.error('Webhook error updating failed status in Supabase:', error);
        return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
      }

      console.log(`Successfully updated order ${razorpayOrderId} to failed via Webhook.`);
    }

    return NextResponse.json({ success: true, event });
  } catch (error: unknown) {
    const err = error as Error;
    console.error('Error in Webhook Route:', err);
    return NextResponse.json(
      { error: err.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
