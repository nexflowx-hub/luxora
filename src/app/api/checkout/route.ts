import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      sessionId,
      email,
      firstName,
      lastName,
      address,
      city,
      country,
      postalCode,
      phone,
    } = body

    // Validate required fields
    if (!sessionId || !email || !firstName || !lastName || !address || !city || !country || !postalCode) {
      return NextResponse.json(
        { error: 'Missing required fields: sessionId, email, firstName, lastName, address, city, country, postalCode' },
        { status: 400 }
      )
    }

    // Get cart
    const cart = await db.cart.findUnique({
      where: { sessionId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty or not found' },
        { status: 400 }
      )
    }

    // Calculate totals
    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
    const shipping = subtotal >= 50 ? 0 : 4.99 // Free shipping over €50
    const total = subtotal + shipping

    // Create order
    const order = await db.order.create({
      data: {
        email,
        firstName,
        lastName,
        address,
        city,
        country,
        postalCode,
        phone: phone || null,
        subtotal,
        shipping,
        total,
        status: 'pending',
        // TODO: Integrate with Stripe for real payment processing
        // stripeSessionId will be set after Stripe checkout session is created
        stripeSessionId: `mock_session_${Date.now()}`,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            productName: item.product.name,
            productImage: (() => {
              try {
                const images = JSON.parse(item.product.images)
                return images[0] || ''
              } catch {
                return item.product.images
              }
            })(),
            quantity: item.quantity,
            price: item.product.price,
            color: item.color,
            size: item.size,
          })),
        },
      },
      include: {
        items: true,
      },
    })

    // Clear the cart after order creation
    await db.cartItem.deleteMany({ where: { cartId: cart.id } })

    // TODO: Replace with real Stripe integration
    // const stripeSession = await stripe.checkout.sessions.create({
    //   payment_method_types: ['card'],
    //   line_items: cart.items.map(item => ({
    //     price_data: {
    //       currency: 'eur',
    //       product_data: { name: item.product.name },
    //       unit_amount: Math.round(item.product.price * 100),
    //     },
    //     quantity: item.quantity,
    //   })),
    //   mode: 'payment',
    //   success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    //   cancel_url: `${origin}/checkout/cancel`,
    // })
    // await db.order.update({ where: { id: order.id }, data: { stripeSessionId: stripeSession.id } })

    return NextResponse.json({
      orderId: order.id,
      clientSecret: `mock_stripe_secret_${order.id}`,
      stripeSessionId: order.stripeSessionId,
      order: {
        id: order.id,
        email: order.email,
        firstName: order.firstName,
        lastName: order.lastName,
        subtotal: order.subtotal,
        shipping: order.shipping,
        total: order.total,
        status: order.status,
        items: order.items,
        createdAt: order.createdAt,
      },
    })
  } catch (error) {
    console.error('Error creating checkout:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
