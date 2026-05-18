# Task 9 — Store Page Components (ProductList, ProductDetail, CartDrawer, Checkout)

## Summary
Built 4 core e-commerce page components plus a ProductCard dependency for the LUXORA store frontend. All components are 'use client', use Zustand store for state, i18n for translations, and fetch from existing API routes.

## Files Created/Modified
1. `/src/components/store/ProductCard.tsx` — Supporting component (dependency for ProductListPage and ProductDetailPage)
   - Reusable product card with image, badges (discount/new/best-seller), rating stars, price, quick add, wishlist
   - Uses `getLocalizedText` for multilingual name parsing
   - `formatPrice` and `calculateDiscount` from currencies lib
   - Click navigates to product detail, Quick Add calls addToCart + openCart

2. `/src/components/store/ProductListPage.tsx` — Product listing with filters
   - Breadcrumb, page title (category name / All Products / search results)
   - Desktop filter sidebar (gender filter, sort by select, clear filters)
   - Mobile: Sheet-based filter drawer with SlidersHorizontal trigger
   - Responsive product grid: 2/3/4 cols (mobile/tablet/desktop)
   - Loading skeleton grid while fetching
   - Empty state with PackageOpen icon + Continue Shopping button
   - Pagination with page numbers and prev/next buttons
   - Fetches from GET /api/products with query params (category, gender, sort, search, page, limit)
   - Special category handling for new-arrivals, best-sellers, sale

3. `/src/components/store/ProductDetailPage.tsx` — Full product detail view
   - Breadcrumb: Home > Category > Product Name (clickable)
   - Two-column layout: images (left) + info (right), stacked on mobile
   - Image gallery: main image + clickable thumbnail strip
   - Product info: name, rating stars, price with discount badge, description
   - Color selector (clickable badges), Size selector (clickable buttons)
   - Quantity selector with +/- buttons
   - Add to Cart button (primary, calls addToCart + toast) and Buy Now button (adds + navigates to checkout)
   - Wishlist and Share buttons
   - Trust badges: Free Shipping, 30-Day Returns, Secure Payment
   - Tabs: Description, Specifications (material/SKU/gender table), Reviews (rating display)
   - Related Products: horizontal scrollable row with ProductCard, "You may also like" heading
   - Fetches from GET /api/products/{slug} (returns product + relatedProducts)

4. `/src/components/store/CartDrawer.tsx` — Slide-in cart drawer
   - Sheet component sliding from right, controlled by isCartOpen
   - Header: cart icon + title + item count badge
   - Cart items list (scrollable): image thumbnail, name, color/size badges, price, quantity +/-, remove button
   - Empty state: Package icon + "Your cart is empty" + Continue Shopping button
   - Footer: Subtotal, Shipping (free over €50 with notice), Total
   - "Proceed to Checkout" button navigates to checkout page

5. `/src/components/store/CheckoutPage.tsx` — Checkout with Stripe-ready integration
   - Breadcrumb: Home > Cart > Checkout
   - Two-column layout: form (left, 3/5) + order summary (right, 2/5)
   - Section 1 - Contact Info: email (required), phone (optional)
   - Section 2 - Shipping Address: firstName, lastName, address, city, country (EU select with 27 countries), postalCode
   - Section 3 - Payment Method: Mock Stripe card inputs with clear TODO comments:
     ```
     // TODO: Replace with Stripe Elements
     // In production, use: import { loadStripe } from '@stripe/stripe-js'
     // And create a PaymentElement instead of these mock inputs
     ```
   - Secure payment badge with ShieldCheck + Lock icons
   - Order Summary: cart items list (thumbnail, name, quantity, price), coupon code input (decorative), subtotal, shipping, total
   - Place Order button: desktop in order summary, mobile at bottom of form
   - Loading state with Loader2 spinner while processing
   - POST to /api/checkout with sessionId (from localStorage or generated UUID)
   - On success: clearCart + navigate to order-confirmation + success toast
   - On failure: error toast
   - Form validation with react-hook-form + zod (localized error messages per language)
   - Empty cart state with shopping bag icon

## Key Decisions
- All components follow existing patterns: 'use client', useStore(), getTranslation(), framer-motion animations
- ProductCard was created as a shared dependency since neither ProductListPage nor ProductDetailPage can function without it
- Checkout form uses zod v4 schema with localized validation messages (pt/en/es/fr)
- Stripe integration points are clearly marked with TODO comments
- Cart shipping calculation: free over €50, otherwise €4.99
- Session ID for anonymous carts stored in localStorage ('luxora-session-id')
- Category slug mapping handles special cases (new-arrivals, best-sellers, sale) as API flags rather than category slugs

## Lint: ✅ Clean
