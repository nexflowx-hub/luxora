'use client';

import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { formatPrice } from '@/lib/currencies';
import { motion } from 'framer-motion';
import { CheckCircle, Package, ArrowRight, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function OrderConfirmationPage() {
  const { language, cartTotal, navigateTo } = useStore();
  const t = getTranslation(language);

  // Generate a mock order number
  const orderNumber = `LX-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        {/* Success Icon */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 mb-6"
          >
            <CheckCircle className="w-12 h-12 text-emerald-600" />
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t.orderConfirmed}!
          </h1>
          <p className="text-muted-foreground text-lg">
            {t.thankYouMessage}
          </p>
        </div>

        {/* Order Details Card */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  {t.orderTotal}
                </p>
                <p className="text-2xl font-bold">
                  {formatPrice(cartTotal, language)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Order #</p>
                <p className="font-mono font-semibold">{orderNumber}</p>
              </div>
            </div>

            <Separator className="my-4" />

            {/* What's Next */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">What&apos;s Next?</h3>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="font-medium">Confirmation Email</p>
                  <p className="text-sm text-muted-foreground">
                    You&apos;ll receive an email with your order details and tracking information.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                  <Package className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="font-medium">Order Processing</p>
                  <p className="text-sm text-muted-foreground">
                    Your order will be processed within 1-2 business days.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="font-medium">Delivery</p>
                  <p className="text-sm text-muted-foreground">
                    Estimated delivery: 3-7 business days across Europe.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigateTo({ page: 'home' })}
          >
            {t.home}
          </Button>
          <Button
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white"
            onClick={() => navigateTo({ page: 'products' })}
          >
            {t.continueShopping}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
