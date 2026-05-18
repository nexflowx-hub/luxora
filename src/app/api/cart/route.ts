import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/cart?sessionId=xxx - Get cart with items and product details
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('sessionId')

    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId is required' },
        { status: 400 }
      )
    }

    let cart = await db.cart.findUnique({
      where: { sessionId },
      include: {
        items: {
          include: {
            product: {
              include: {
                category: {
                  select: { id: true, name: true, slug: true },
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    })

    if (!cart) {
      cart = await db.cart.create({
        data: { sessionId },
        include: {
          items: {
            include: {
              product: {
                include: {
                  category: {
                    select: { id: true, name: true, slug: true },
                  },
                },
              },
            },
            orderBy: { createdAt: 'desc' },
          },
        },
      })
    }

    // Calculate totals
    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
    const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0)

    return NextResponse.json({
      cart: {
        id: cart.id,
        sessionId: cart.sessionId,
        items: cart.items,
        subtotal,
        itemCount,
        createdAt: cart.createdAt,
        updatedAt: cart.updatedAt,
      },
    })
  } catch (error) {
    console.error('Error fetching cart:', error)
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    )
  }
}

// POST /api/cart - Add item to cart
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, productId, quantity = 1, color, size } = body

    if (!sessionId || !productId) {
      return NextResponse.json(
        { error: 'sessionId and productId are required' },
        { status: 400 }
      )
    }

    // Validate product exists and is in stock
    const product = await db.product.findUnique({ where: { id: productId } })
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    if (product.stock < quantity) {
      return NextResponse.json(
        { error: 'Insufficient stock' },
        { status: 400 }
      )
    }

    // Get or create cart
    let cart = await db.cart.findUnique({ where: { sessionId } })
    if (!cart) {
      cart = await db.cart.create({ data: { sessionId } })
    }

    // Check if item already exists in cart with same color/size
    const existingItem = await db.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
        color: color || null,
        size: size || null,
      },
    })

    if (existingItem) {
      // Update quantity
      await db.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      })
    } else {
      // Create new cart item
      await db.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity,
          color: color || null,
          size: size || null,
        },
      })
    }

    // Return updated cart
    const updatedCart = await db.cart.findUnique({
      where: { sessionId },
      include: {
        items: {
          include: {
            product: {
              include: {
                category: {
                  select: { id: true, name: true, slug: true },
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    })

    const subtotal = updatedCart!.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
    const itemCount = updatedCart!.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    )

    return NextResponse.json({
      cart: {
        id: updatedCart!.id,
        sessionId: updatedCart!.sessionId,
        items: updatedCart!.items,
        subtotal,
        itemCount,
        createdAt: updatedCart!.createdAt,
        updatedAt: updatedCart!.updatedAt,
      },
    })
  } catch (error) {
    console.error('Error adding to cart:', error)
    return NextResponse.json(
      { error: 'Failed to add item to cart' },
      { status: 500 }
    )
  }
}

// PUT /api/cart - Update cart item quantity
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, cartItemId, quantity } = body

    if (!sessionId || !cartItemId || quantity === undefined) {
      return NextResponse.json(
        { error: 'sessionId, cartItemId, and quantity are required' },
        { status: 400 }
      )
    }

    // Verify cart belongs to session
    const cart = await db.cart.findUnique({ where: { sessionId } })
    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 })
    }

    // Verify item belongs to this cart
    const cartItem = await db.cartItem.findUnique({
      where: { id: cartItemId },
    })
    if (!cartItem || cartItem.cartId !== cart.id) {
      return NextResponse.json(
        { error: 'Cart item not found' },
        { status: 404 }
      )
    }

    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      await db.cartItem.delete({ where: { id: cartItemId } })
    } else {
      await db.cartItem.update({
        where: { id: cartItemId },
        data: { quantity },
      })
    }

    // Return updated cart
    const updatedCart = await db.cart.findUnique({
      where: { sessionId },
      include: {
        items: {
          include: {
            product: {
              include: {
                category: {
                  select: { id: true, name: true, slug: true },
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    })

    const subtotal = updatedCart!.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
    const itemCount = updatedCart!.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    )

    return NextResponse.json({
      cart: {
        id: updatedCart!.id,
        sessionId: updatedCart!.sessionId,
        items: updatedCart!.items,
        subtotal,
        itemCount,
        createdAt: updatedCart!.createdAt,
        updatedAt: updatedCart!.updatedAt,
      },
    })
  } catch (error) {
    console.error('Error updating cart item:', error)
    return NextResponse.json(
      { error: 'Failed to update cart item' },
      { status: 500 }
    )
  }
}

// DELETE /api/cart - Remove item from cart
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('sessionId')
    const cartItemId = searchParams.get('cartItemId')

    if (!sessionId || !cartItemId) {
      return NextResponse.json(
        { error: 'sessionId and cartItemId are required' },
        { status: 400 }
      )
    }

    // Verify cart belongs to session
    const cart = await db.cart.findUnique({ where: { sessionId } })
    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 })
    }

    // Verify item belongs to this cart
    const cartItem = await db.cartItem.findUnique({
      where: { id: cartItemId },
    })
    if (!cartItem || cartItem.cartId !== cart.id) {
      return NextResponse.json(
        { error: 'Cart item not found' },
        { status: 404 }
      )
    }

    await db.cartItem.delete({ where: { id: cartItemId } })

    // Return updated cart
    const updatedCart = await db.cart.findUnique({
      where: { sessionId },
      include: {
        items: {
          include: {
            product: {
              include: {
                category: {
                  select: { id: true, name: true, slug: true },
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    })

    const subtotal = updatedCart!.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
    const itemCount = updatedCart!.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    )

    return NextResponse.json({
      cart: {
        id: updatedCart!.id,
        sessionId: updatedCart!.sessionId,
        items: updatedCart!.items,
        subtotal,
        itemCount,
        createdAt: updatedCart!.createdAt,
        updatedAt: updatedCart!.updatedAt,
      },
    })
  } catch (error) {
    console.error('Error removing cart item:', error)
    return NextResponse.json(
      { error: 'Failed to remove cart item' },
      { status: 500 }
    )
  }
}
