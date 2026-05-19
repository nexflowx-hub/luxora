'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useStore } from '@/lib/store';
import { getTranslation, type Language } from '@/lib/i18n';
import { formatPrice } from '@/lib/currencies';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Package,
  ArrowRight,
  Mail,
  MapPin,
  Clock,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { atlasApi, type AtlasOrderResponse } from '@/lib/atlas';

// ─── Localized strings ─────────────────────────────────────────────────────

const successLoc: Record<Language, Record<string, string>> = {
  pt: {
    title: 'Obrigado pela sua encomenda!',
    subtitle: 'O seu pagamento foi confirmado e a sua encomenda está a ser processada.',
    orderNumber: 'Número da Encomenda',
    orderStatus: 'Estado',
    estimatedDelivery: 'Entrega Estimada',
    deliveryTime: '3–7 dias úteis',
    whatsNext: 'O que acontece a seguir?',
    confirmationEmail: 'Email de Confirmação',
    confirmationEmailDesc: 'Receberá um email com os detalhes da encomenda e informação de rastreamento.',
    orderProcessing: 'Processamento da Encomenda',
    orderProcessingDesc: 'A sua encomenda será processada em 1–2 dias úteis.',
    delivery: 'Entrega',
    deliveryDesc: 'Entrega estimada em 3–7 dias úteis em toda a Europa.',
    continueShopping: 'Continuar a Comprar',
    backToHome: 'Voltar ao Início',
    loading: 'A carregar detalhes da encomenda...',
    noSession: 'Sessão de pagamento não encontrada.',
    paid: 'Pago',
    pending: 'Pendente',
    shipped: 'Enviado',
    delivered: 'Entregue',
    cancelled: 'Cancelado',
  },
  en: {
    title: 'Thank you for your order!',
    subtitle: 'Your payment has been confirmed and your order is being processed.',
    orderNumber: 'Order Number',
    orderStatus: 'Status',
    estimatedDelivery: 'Estimated Delivery',
    deliveryTime: '3–7 business days',
    whatsNext: 'What happens next?',
    confirmationEmail: 'Confirmation Email',
    confirmationEmailDesc: "You'll receive an email with your order details and tracking information.",
    orderProcessing: 'Order Processing',
    orderProcessingDesc: 'Your order will be processed within 1–2 business days.',
    delivery: 'Delivery',
    deliveryDesc: 'Estimated delivery in 3–7 business days across Europe.',
    continueShopping: 'Continue Shopping',
    backToHome: 'Back to Home',
    loading: 'Loading order details...',
    noSession: 'Payment session not found.',
    paid: 'Paid',
    pending: 'Pending',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  },
  es: {
    title: '¡Gracias por su pedido!',
    subtitle: 'Su pago ha sido confirmado y su pedido está siendo procesado.',
    orderNumber: 'Número de Pedido',
    orderStatus: 'Estado',
    estimatedDelivery: 'Entrega Estimada',
    deliveryTime: '3–7 días hábiles',
    whatsNext: '¿Qué pasa después?',
    confirmationEmail: 'Email de Confirmación',
    confirmationEmailDesc: 'Recibirá un correo electrónico con los detalles del pedido y la información de seguimiento.',
    orderProcessing: 'Procesamiento del Pedido',
    orderProcessingDesc: 'Su pedido será procesado en 1–2 días hábiles.',
    delivery: 'Entrega',
    deliveryDesc: 'Entrega estimada en 3–7 días hábiles en toda Europa.',
    continueShopping: 'Seguir Comprando',
    backToHome: 'Volver al Inicio',
    loading: 'Cargando detalles del pedido...',
    noSession: 'Sesión de pago no encontrada.',
    paid: 'Pagado',
    pending: 'Pendiente',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado',
  },
  fr: {
    title: 'Merci pour votre commande !',
    subtitle: 'Votre paiement a été confirmé et votre commande est en cours de traitement.',
    orderNumber: 'Numéro de Commande',
    orderStatus: 'Statut',
    estimatedDelivery: 'Livraison Estimée',
    deliveryTime: '3–7 jours ouvrables',
    whatsNext: 'Et maintenant ?',
    confirmationEmail: 'Email de Confirmation',
    confirmationEmailDesc: 'Vous recevrez un e-mail avec les détails de votre commande et les informations de suivi.',
    orderProcessing: 'Traitement de la Commande',
    orderProcessingDesc: 'Votre commande sera traitée sous 1–2 jours ouvrables.',
    delivery: 'Livraison',
    deliveryDesc: 'Livraison estimée en 3–7 jours ouvrables en Europe.',
    continueShopping: 'Continuer les Achats',
    backToHome: "Retour à l'Accueil",
    loading: 'Chargement des détails de la commande...',
    noSession: 'Session de paiement introuvable.',
    paid: 'Payé',
    pending: 'En attente',
    shipped: 'Expédié',
    delivered: 'Livré',
    cancelled: 'Annulé',
  },
};

function getStatusLabel(status: string, l: Record<string, string>): string {
  switch (status) {
    case 'paid': return l.paid;
    case 'pending': return l.pending;
    case 'shipped': return l.shipped;
    case 'delivered': return l.delivered;
    case 'cancelled': return l.cancelled;
    default: return status;
  }
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'paid': return 'text-green-600 bg-green-50';
    case 'pending': return 'text-amber-600 bg-amber-50';
    case 'shipped': return 'text-blue-600 bg-blue-50';
    case 'delivered': return 'text-green-600 bg-green-50';
    case 'cancelled': return 'text-red-600 bg-red-50';
    default: return 'text-neutral-600 bg-neutral-50';
  }
}

// ─── Inner component (needs useSearchParams, must be wrapped in Suspense) ──

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const { language, navigateTo } = useStore();
  const t = getTranslation(language);
  const l = successLoc[language] ?? successLoc.en;

  const [order, setOrder] = useState<AtlasOrderResponse | null>(null);
  const [isLoadingOrder, setIsLoadingOrder] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      setIsLoadingOrder(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const data = await atlasApi.getOrderBySessionId(sessionId);
        setOrder(data);
      } catch {
        // silently fail — still show the success page
      } finally {
        setIsLoadingOrder(false);
      }
    };

    fetchOrder();
  }, [sessionId]);

  // Display order number: from API or from session_id
  const orderNumber = order?.id ?? (sessionId ? sessionId.slice(0, 12).toUpperCase() : '—');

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
            <CheckCircle2 className="w-12 h-12 text-emerald-600" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-bold text-foreground mb-2"
          >
            {l.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground text-lg"
          >
            {l.subtitle}
          </motion.p>
        </div>

        {/* Order Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="mb-8">
            <CardContent className="p-6">
              {isLoadingOrder ? (
                <div className="flex items-center justify-center py-8 gap-3">
                  <Loader2 className="size-5 animate-spin text-neutral-400" />
                  <span className="text-sm text-neutral-500">{l.loading}</span>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {l.orderNumber}
                      </p>
                      <p className="font-mono font-semibold text-lg">
                        {orderNumber}
                      </p>
                    </div>
                    {order && (
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">
                          {l.orderStatus}
                        </p>
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {getStatusLabel(order.status, l)}
                        </span>
                      </div>
                    )}
                  </div>

                  {order && (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground">{t('total')}</p>
                          <p className="text-2xl font-bold">
                            {formatPrice(order.amount, language)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">{l.estimatedDelivery}</p>
                          <p className="text-sm font-medium flex items-center gap-1 justify-end">
                            <Clock className="size-3.5" />
                            {l.deliveryTime}
                          </p>
                        </div>
                      </div>

                      {/* Order Items */}
                      {order.items.length > 0 && (
                        <>
                          <Separator className="my-4" />
                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex items-center justify-between text-sm">
                                <span className="text-neutral-700">
                                  {item.name} × {item.quantity}
                                </span>
                                <span className="font-medium text-neutral-900">
                                  {formatPrice(item.price * item.quantity, language)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  )}

                  <Separator className="my-4" />

                  {/* What's Next */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">{l.whatsNext}</h3>

                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                        <Mail className="w-4 h-4 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium">{l.confirmationEmail}</p>
                        <p className="text-sm text-muted-foreground">
                          {l.confirmationEmailDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                        <Package className="w-4 h-4 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium">{l.orderProcessing}</p>
                        <p className="text-sm text-muted-foreground">
                          {l.orderProcessingDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium">{l.delivery}</p>
                        <p className="text-sm text-muted-foreground">
                          {l.deliveryDesc}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigateTo({ page: 'home' })}
          >
            {l.backToHome}
          </Button>
          <Button
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white"
            onClick={() => navigateTo({ page: 'products' })}
          >
            {l.continueShopping}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}

// ─── Main export with Suspense boundary ─────────────────────────────────────

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-3 border-amber-200 border-t-amber-600 rounded-full animate-spin" />
            <p className="text-muted-foreground text-sm">Loading...</p>
          </div>
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
