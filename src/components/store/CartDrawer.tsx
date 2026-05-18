'use client';

import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { formatPrice } from '@/lib/currencies';
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Package,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';

const getLocalizedText = (jsonStr: string, lang: string): string => {
  try {
    const parsed = JSON.parse(jsonStr);
    return parsed[lang] || parsed.pt || jsonStr;
  } catch {
    return jsonStr;
  }
};

export default function CartDrawer() {
  const {
    language,
    cartItems,
    cartTotal,
    cartCount,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateCartQuantity,
    navigateTo,
  } = useStore();
  const t = getTranslation(language);

  const shipping = cartTotal >= 50 ? 0 : 4.99;
  const total = cartTotal + shipping;

  const handleContinueShopping = () => {
    closeCart();
  };

  const handleCheckout = () => {
    closeCart();
    navigateTo({ page: 'checkout' });
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => { if (!open) closeCart(); }}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        {/* Header */}
        <SheetHeader className="px-5 pt-5 pb-3 border-b shrink-0">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-lg">
              <ShoppingBag className="size-5" />
              {t('yourCart')}
              {cartCount > 0 && (
                <Badge className="bg-amber-700 text-white border-0 text-xs px-1.5 py-0">
                  {cartCount}
                </Badge>
              )}
            </SheetTitle>
          </div>
          <SheetDescription className="sr-only">
            Shopping cart items
          </SheetDescription>
        </SheetHeader>

        {/* Cart Items or Empty State */}
        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
            <div className="rounded-full bg-neutral-100 p-6 mb-4">
              <Package className="size-10 text-neutral-300" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
              {t('emptyCart')}
            </h3>
            <p className="text-sm text-neutral-500 mb-6 text-center">
              Discover our collection and add items to your cart.
            </p>
            <Button
              onClick={handleContinueShopping}
              className="gap-2 bg-neutral-900 hover:bg-neutral-800"
            >
              {t('continueShopping')}
            </Button>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-3 space-y-0">
              {cartItems.map((item, index) => (
                <div key={item.id}>
                  <div className="flex gap-3 py-4">
                    {/* Thumbnail */}
                    <div className="shrink-0 size-[72px] rounded-lg overflow-hidden bg-neutral-50 border border-neutral-100">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={getLocalizedText(item.name, language)}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <ShoppingBag className="size-5 text-neutral-300" />
                        </div>
                      )}
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-neutral-900 line-clamp-2 leading-snug">
                        {getLocalizedText(item.name, language)}
                      </h4>

                      {/* Color & Size badges */}
                      <div className="flex items-center gap-1.5 mt-1">
                        {item.color && (
                          <Badge
                            variant="outline"
                            className="text-[10px] px-1.5 py-0 font-normal"
                          >
                            {item.color}
                          </Badge>
                        )}
                        {item.size && (
                          <Badge
                            variant="outline"
                            className="text-[10px] px-1.5 py-0 font-normal"
                          >
                            {item.size}
                          </Badge>
                        )}
                      </div>

                      {/* Price & Quantity */}
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-semibold text-neutral-900">
                          {formatPrice(item.price * item.quantity, language)}
                        </span>

                        <div className="flex items-center gap-1">
                          {/* Decrease */}
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              updateCartQuantity(item.id, item.quantity - 1)
                            }
                            className="size-7 rounded-md"
                          >
                            <Minus className="size-3" />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium text-neutral-900">
                            {item.quantity}
                          </span>
                          {/* Increase */}
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              updateCartQuantity(item.id, item.quantity + 1)
                            }
                            className="size-7 rounded-md"
                          >
                            <Plus className="size-3" />
                          </Button>
                          {/* Remove */}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFromCart(item.id)}
                            className="size-7 rounded-md text-neutral-400 hover:text-red-500 ml-1"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </div>

                      {/* Per-unit price if quantity > 1 */}
                      {item.quantity > 1 && (
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          {formatPrice(item.price, language)} each
                        </p>
                      )}
                    </div>
                  </div>
                  {index < cartItems.length - 1 && (
                    <Separator className="bg-neutral-100" />
                  )}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="shrink-0 border-t bg-neutral-50/50 px-5 py-4 space-y-3">
              {/* Subtotal */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">{t('subtotal')}</span>
                <span className="font-medium text-neutral-900">
                  {formatPrice(cartTotal, language)}
                </span>
              </div>

              {/* Shipping */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">{t('shipping')}</span>
                <span className="font-medium text-neutral-900">
                  {shipping === 0 ? (
                    <span className="text-green-600">{t('free')}</span>
                  ) : (
                    formatPrice(shipping, language)
                  )}
                </span>
              </div>

              {/* Free shipping notice */}
              {shipping > 0 && (
                <p className="text-[11px] text-neutral-400">
                  Add {formatPrice(50 - cartTotal, language)} more for{' '}
                  {t('freeShipping').toLowerCase()}
                </p>
              )}

              <Separator />

              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-neutral-900">
                  {t('total')}
                </span>
                <span className="text-base font-bold text-neutral-900">
                  {formatPrice(total, language)}
                </span>
              </div>

              {/* Checkout Button */}
              <Button
                onClick={handleCheckout}
                size="lg"
                className="w-full gap-2 bg-neutral-900 hover:bg-neutral-800 text-white"
              >
                {t('proceedToCheckout')}
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
