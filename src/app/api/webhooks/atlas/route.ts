import { NextRequest, NextResponse } from 'next/server';
import { atlasApi, type AtlasWebhookPayload } from '@/lib/atlas';

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('X-Atlas-Signature') ?? '';

    // Verify webhook signature if present
    if (signature && !atlasApi.verifyWebhookSignature(rawBody, signature)) {
      console.warn('[Atlas Webhook] Invalid signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    let payload: AtlasWebhookPayload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      console.warn('[Atlas Webhook] Invalid JSON payload');
      return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }

    // Validate required fields
    if (!payload.event || !payload.orderId) {
      console.warn('[Atlas Webhook] Missing required fields: event, orderId');
      return NextResponse.json(
        { error: 'Missing required fields: event, orderId' },
        { status: 400 }
      );
    }

    // Handle events — respond 200 quickly, process asynchronously
    switch (payload.event) {
      case 'payment.success':
        console.log(
          `[Atlas Webhook] Payment SUCCESS — Order: ${payload.orderId}, ` +
          `Amount: ${payload.amountPaid ?? 'N/A'} ${payload.currency ?? ''}, ` +
          `Session: ${payload.sessionId ?? 'N/A'}`
        );
        // In production: update order status to 'paid', send confirmation email, etc.
        break;

      case 'payment.failed':
        console.warn(
          `[Atlas Webhook] Payment FAILED — Order: ${payload.orderId}, ` +
          `Session: ${payload.sessionId ?? 'N/A'}`
        );
        // In production: update order status to 'cancelled', notify customer, etc.
        break;

      case 'order.shipped':
        console.log(
          `[Atlas Webhook] Order SHIPPED — Order: ${payload.orderId}`
        );
        // In production: update order status to 'shipped', send tracking email, etc.
        break;

      case 'order.delivered':
        console.log(
          `[Atlas Webhook] Order DELIVERED — Order: ${payload.orderId}`
        );
        // In production: update order status to 'delivered', send review request, etc.
        break;

      default:
        console.warn(
          `[Atlas Webhook] Unknown event: ${(payload as Record<string, unknown>).event}`
        );
    }

    // Always return 200 quickly — webhooks must respond fast
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('[Atlas Webhook] Error processing webhook:', error);
    // Still return 200 so Atlas doesn't retry unnecessarily
    return NextResponse.json({ received: true });
  }
}
