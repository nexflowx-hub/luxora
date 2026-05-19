import { NextRequest, NextResponse } from 'next/server';
import { atlasApi, type CheckoutItem } from '@/lib/atlas';

function getBaseUrl(): string {
  // In production, prefer an explicit env var
  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL;
  }
  // Fallback: Vercel provides this
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  // Default to localhost for development
  return 'http://localhost:3000';
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, customerEmail, customerName } = body as {
      items: CheckoutItem[];
      customerEmail?: string;
      customerName?: string;
    };

    // Validate items
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Items array is required and must not be empty' },
        { status: 400 }
      );
    }

    // Validate each item has productId and quantity
    for (const item of items) {
      if (!item.productId || !item.quantity || item.quantity < 1) {
        return NextResponse.json(
          { error: 'Each item must have a productId and quantity >= 1' },
          { status: 400 }
        );
      }
    }

    const baseUrl = getBaseUrl();
    const storeSlug = process.env.NEXT_PUBLIC_STORE_SLUG ?? 'luxora';

    const session = await atlasApi.createCheckoutSession({
      storeSlug,
      items,
      successUrl: `${baseUrl}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${baseUrl}/cart`,
      customerEmail: customerEmail || undefined,
      customerName: customerName || undefined,
    });

    return NextResponse.json({
      checkoutUrl: session.checkoutUrl,
      sessionId: session.sessionId,
    });
  } catch (error) {
    console.error('[Checkout API] Error creating checkout session:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session. Please try again.' },
      { status: 500 }
    );
  }
}
