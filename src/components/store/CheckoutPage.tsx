'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { formatPrice } from '@/lib/currencies';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  ShoppingBag,
  Lock,
  CreditCard,
  ShieldCheck,
  Loader2,
  Tag,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// ─── Helper ────────────────────────────────────────────────────────────────

const getLocalizedText = (jsonStr: string, lang: string): string => {
  try {
    const parsed = JSON.parse(jsonStr);
    return parsed[lang] || parsed.pt || jsonStr;
  } catch {
    return jsonStr;
  }
};

// ─── EU Countries ──────────────────────────────────────────────────────────

const euCountries = [
  { code: 'PT', name: 'Portugal' },
  { code: 'ES', name: 'Spain' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'IT', name: 'Italy' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'BE', name: 'Belgium' },
  { code: 'AT', name: 'Austria' },
  { code: 'IE', name: 'Ireland' },
  { code: 'LU', name: 'Luxembourg' },
  { code: 'FI', name: 'Finland' },
  { code: 'GR', name: 'Greece' },
  { code: 'PL', name: 'Poland' },
  { code: 'CZ', name: 'Czech Republic' },
  { code: 'RO', name: 'Romania' },
  { code: 'HU', name: 'Hungary' },
  { code: 'SE', name: 'Sweden' },
  { code: 'DK', name: 'Denmark' },
  { code: 'BG', name: 'Bulgaria' },
  { code: 'HR', name: 'Croatia' },
  { code: 'SK', name: 'Slovakia' },
  { code: 'SI', name: 'Slovenia' },
  { code: 'LT', name: 'Lithuania' },
  { code: 'LV', name: 'Latvia' },
  { code: 'EE', name: 'Estonia' },
  { code: 'CY', name: 'Cyprus' },
  { code: 'MT', name: 'Malta' },
];

// ─── Localized strings ─────────────────────────────────────────────────────

const loc: Record<string, Record<string, string>> = {
  pt: {
    contactInfo: 'Informações de Contacto',
    shippingAddress: 'Endereço de Envio',
    paymentMethod: 'Método de Pagamento',
    placeOrder: 'Finalizar Pedido',
    processing: 'A processar...',
    cardNumber: 'Número do Cartão',
    expiry: 'Validade',
    cvc: 'CVC',
    securePayment: 'Pagamento Seguro',
    yourInfo: 'As suas informações',
    emailRequired: 'Email é obrigatório',
    invalidEmail: 'Email inválido',
    firstNameRequired: 'Primeiro nome é obrigatório',
    lastNameRequired: 'Apelido é obrigatório',
    addressRequired: 'Endereço é obrigatório',
    cityRequired: 'Cidade é obrigatória',
    countryRequired: 'País é obrigatório',
    postalCodeRequired: 'Código postal é obrigatório',
    couponPlaceholder: 'Código de cupão',
    apply: 'Aplicar',
    orderPlaced: 'Pedido realizado com sucesso!',
    orderFailed: 'Erro ao processar o pedido. Tente novamente.',
    emptyCart: 'O seu carrinho está vazio',
    addItems: 'Adicione itens ao carrinho antes de finalizar.',
    cartEmpty: 'Carrinho Vazio',
  },
  en: {
    contactInfo: 'Contact Information',
    shippingAddress: 'Shipping Address',
    paymentMethod: 'Payment Method',
    placeOrder: 'Place Order',
    processing: 'Processing...',
    cardNumber: 'Card Number',
    expiry: 'Expiry',
    cvc: 'CVC',
    securePayment: 'Secure Payment',
    yourInfo: 'Your Information',
    emailRequired: 'Email is required',
    invalidEmail: 'Invalid email',
    firstNameRequired: 'First name is required',
    lastNameRequired: 'Last name is required',
    addressRequired: 'Address is required',
    cityRequired: 'City is required',
    countryRequired: 'Country is required',
    postalCodeRequired: 'Postal code is required',
    couponPlaceholder: 'Coupon code',
    apply: 'Apply',
    orderPlaced: 'Order placed successfully!',
    orderFailed: 'Error processing order. Please try again.',
    emptyCart: 'Your cart is empty',
    addItems: 'Add items to your cart before checking out.',
    cartEmpty: 'Empty Cart',
  },
  es: {
    contactInfo: 'Información de Contacto',
    shippingAddress: 'Dirección de Envío',
    paymentMethod: 'Método de Pago',
    placeOrder: 'Realizar Pedido',
    processing: 'Procesando...',
    cardNumber: 'Número de Tarjeta',
    expiry: 'Caducidad',
    cvc: 'CVC',
    securePayment: 'Pago Seguro',
    yourInfo: 'Su Información',
    emailRequired: 'El correo electrónico es obligatorio',
    invalidEmail: 'Correo electrónico inválido',
    firstNameRequired: 'El nombre es obligatorio',
    lastNameRequired: 'El apellido es obligatorio',
    addressRequired: 'La dirección es obligatoria',
    cityRequired: 'La ciudad es obligatoria',
    countryRequired: 'El país es obligatorio',
    postalCodeRequired: 'El código postal es obligatorio',
    couponPlaceholder: 'Código de cupón',
    apply: 'Aplicar',
    orderPlaced: '¡Pedido realizado con éxito!',
    orderFailed: 'Error al procesar el pedido. Inténtelo de nuevo.',
    emptyCart: 'Tu carrito está vacío',
    addItems: 'Añade artículos a tu carrito antes de finalizar.',
    cartEmpty: 'Carrito Vacío',
  },
  fr: {
    contactInfo: 'Informations de Contact',
    shippingAddress: 'Adresse de Livraison',
    paymentMethod: 'Mode de Paiement',
    placeOrder: 'Confirmer la Commande',
    processing: 'En cours...',
    cardNumber: 'Numéro de Carte',
    expiry: 'Expiration',
    cvc: 'CVC',
    securePayment: 'Paiement Sécurisé',
    yourInfo: 'Vos Informations',
    emailRequired: "L'e-mail est obligatoire",
    invalidEmail: 'E-mail invalide',
    firstNameRequired: 'Le prénom est obligatoire',
    lastNameRequired: 'Le nom est obligatoire',
    addressRequired: "L'adresse est obligatoire",
    cityRequired: 'La ville est obligatoire',
    countryRequired: 'Le pays est obligatoire',
    postalCodeRequired: 'Le code postal est obligatoire',
    couponPlaceholder: 'Code promo',
    apply: 'Appliquer',
    orderPlaced: 'Commande confirmée avec succès !',
    orderFailed: 'Erreur lors du traitement. Veuillez réessayer.',
    emptyCart: 'Votre panier est vide',
    addItems: 'Ajoutez des articles à votre panier avant de commander.',
    cartEmpty: 'Panier Vide',
  },
};

// ─── Component ─────────────────────────────────────────────────────────────

export default function CheckoutPage() {
  const {
    language,
    cartItems,
    cartTotal,
    navigateTo,
    removeFromCart,
    updateCartQuantity,
    clearCart,
  } = useStore();
  const t = getTranslation(language);
  const l = loc[language] ?? loc.en;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [couponCode, setCouponCode] = useState('');

  const shipping = cartTotal >= 50 ? 0 : 4.99;
  const total = cartTotal + shipping;

  // Form schema with localized error messages
  const checkoutSchema = z.object({
    email: z.string().min(1, l.emailRequired).email(l.invalidEmail),
    phone: z.string().optional(),
    firstName: z.string().min(1, l.firstNameRequired),
    lastName: z.string().min(1, l.lastNameRequired),
    address: z.string().min(1, l.addressRequired),
    city: z.string().min(1, l.cityRequired),
    country: z.string().min(1, l.countryRequired),
    postalCode: z.string().min(1, l.postalCodeRequired),
  });

  const form = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: '',
      phone: '',
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      country: '',
      postalCode: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof checkoutSchema>) => {
    if (cartItems.length === 0) {
      toast.error(l.emptyCart);
      return;
    }

    setIsSubmitting(true);
    try {
      // Get or generate sessionId for anonymous carts
      let sessionId = '';
      if (typeof window !== 'undefined') {
        sessionId = localStorage.getItem('luxora-session-id') || '';
        if (!sessionId) {
          sessionId = `session-${Date.now()}-${Math.random().toString(36).slice(2)}`;
          localStorage.setItem('luxora-session-id', sessionId);
        }
      }

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          email: values.email,
          phone: values.phone || undefined,
          firstName: values.firstName,
          lastName: values.lastName,
          address: values.address,
          city: values.city,
          country: values.country,
          postalCode: values.postalCode,
        }),
      });

      if (response.ok) {
        toast.success(l.orderPlaced);
        clearCart();
        navigateTo({ page: 'order-confirmation' });
      } else {
        const data = await response.json();
        toast.error(data.error || l.orderFailed);
      }
    } catch {
      toast.error(l.orderFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-5xl mx-auto px-4 pt-6 pb-2">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <button
              onClick={() => navigateTo({ page: 'home' })}
              className="hover:text-foreground transition-colors"
            >
              {t('home')}
            </button>
            <ChevronRight className="size-3.5" />
            <button
              onClick={() => navigateTo({ page: 'products' })}
              className="hover:text-foreground transition-colors"
            >
              {t('cart')}
            </button>
            <ChevronRight className="size-3.5" />
            <span className="text-foreground font-medium">{t('checkout')}</span>
          </nav>
        </div>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="rounded-full bg-neutral-100 p-6 mb-4">
            <ShoppingBag className="size-12 text-neutral-300" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-2">
            {l.cartEmpty}
          </h3>
          <p className="text-sm text-neutral-500 mb-6">{l.addItems}</p>
          <Button
            onClick={() => navigateTo({ page: 'products' })}
            className="gap-2 bg-neutral-900 hover:bg-neutral-800"
          >
            {t('continueShopping')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 pt-6 pb-2">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <button
            onClick={() => navigateTo({ page: 'home' })}
            className="hover:text-foreground transition-colors"
          >
            {t('home')}
          </button>
          <ChevronRight className="size-3.5" />
          <button
            onClick={() => navigateTo({ page: 'products' })}
            className="hover:text-foreground transition-colors"
          >
            {t('cart')}
          </button>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground font-medium">{t('checkout')}</span>
        </nav>
      </div>

      {/* Page Header */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-2xl md:text-3xl font-bold text-neutral-900">
          {t('checkout')}
        </h1>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid lg:grid-cols-5 gap-8">
              {/* ─── Form Column ──────────────────────────────────── */}
              <div className="lg:col-span-3 space-y-8">
                {/* Contact Information */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-full bg-neutral-900 text-white text-xs font-bold">
                          1
                        </span>
                        {l.contactInfo}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('email')}</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="name@example.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {t('phone')}{' '}
                              <span className="text-neutral-400 font-normal">
                                (optional)
                              </span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder="+351 912 345 678"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Shipping Address */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-full bg-neutral-900 text-white text-xs font-bold">
                          2
                        </span>
                        {l.shippingAddress}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('firstName')}</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('lastName')}</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('address')}</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Rua Augusta, 123"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid sm:grid-cols-3 gap-4">
                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('city')}</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="country"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('country')}</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder={t('country')} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {euCountries.map((c) => (
                                    <SelectItem key={c.code} value={c.code}>
                                      {c.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="postalCode"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('postalCode')}</FormLabel>
                              <FormControl>
                                <Input placeholder="1000-001" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Payment Method */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-full bg-neutral-900 text-white text-xs font-bold">
                          3
                        </span>
                        {l.paymentMethod}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* TODO: Replace with Stripe Elements
                          In production, use: import { loadStripe } from '@stripe/stripe-js'
                          And create a PaymentElement instead of these mock inputs */}
                      <div className="rounded-lg border border-neutral-200 p-4 space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                          <CreditCard className="size-5 text-neutral-600" />
                          <span className="text-sm font-medium text-neutral-900">
                            Credit / Debit Card
                          </span>
                          <div className="ml-auto flex gap-1.5">
                            <Badge
                              variant="outline"
                              className="text-[9px] px-1 py-0 font-mono"
                            >
                              VISA
                            </Badge>
                            <Badge
                              variant="outline"
                              className="text-[9px] px-1 py-0 font-mono"
                            >
                              MC
                            </Badge>
                          </div>
                        </div>

                        {/* Card Number - Mock Input */}
                        <div>
                          <label className="text-xs text-neutral-500 mb-1 block">
                            {l.cardNumber}
                          </label>
                          {/* TODO: Replace with Stripe Elements
                              In production, use: import { loadStripe } from '@stripe/stripe-js'
                              And create a PaymentElement instead of these mock inputs */}
                          <Input
                            placeholder="4242 4242 4242 4242"
                            maxLength={19}
                            className="font-mono"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {/* Expiry - Mock Input */}
                          <div>
                            <label className="text-xs text-neutral-500 mb-1 block">
                              {l.expiry}
                            </label>
                            {/* TODO: Replace with Stripe Elements
                                In production, use: import { loadStripe } from '@stripe/stripe-js'
                                And create a PaymentElement instead of these mock inputs */}
                            <Input
                              placeholder="MM/YY"
                              maxLength={5}
                              className="font-mono"
                            />
                          </div>

                          {/* CVC - Mock Input */}
                          <div>
                            <label className="text-xs text-neutral-500 mb-1 block">
                              {l.cvc}
                            </label>
                            {/* TODO: Replace with Stripe Elements
                                In production, use: import { loadStripe } from '@stripe/stripe-js'
                                And create a PaymentElement instead of these mock inputs */}
                            <Input
                              placeholder="123"
                              maxLength={4}
                              className="font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Secure payment badge */}
                      <div className="flex items-center gap-2 text-xs text-neutral-500">
                        <ShieldCheck className="size-4 text-green-600" />
                        <Lock className="size-3" />
                        <span>{l.securePayment} — 256-bit SSL encryption</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Place Order Button - Mobile */}
                <div className="lg:hidden">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full gap-2 bg-neutral-900 hover:bg-neutral-800 text-white h-12 text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        {l.processing}
                      </>
                    ) : (
                      <>
                        <Lock className="size-4" />
                        {l.placeOrder} — {formatPrice(total, language)}
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* ─── Order Summary Column ──────────────────────────── */}
              <div className="lg:col-span-2">
                <div className="sticky top-24">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">
                        {t('orderSummary')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Cart Items */}
                      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                        {cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex gap-3"
                          >
                            {/* Item Thumbnail */}
                            <div className="relative shrink-0 size-14 rounded-lg overflow-hidden bg-neutral-50 border border-neutral-100">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={getLocalizedText(item.name, language)}
                                  className="h-full w-full object-cover"
                                  loading="lazy"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center">
                                  <ShoppingBag className="size-4 text-neutral-300" />
                                </div>
                              )}
                              {/* Quantity badge on image */}
                              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-neutral-900 text-white text-[10px] font-bold">
                                {item.quantity}
                              </span>
                            </div>

                            {/* Item Info */}
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium text-neutral-900 line-clamp-1">
                                {getLocalizedText(item.name, language)}
                              </h4>
                              <div className="flex items-center gap-1 mt-0.5">
                                {item.color && (
                                  <span className="text-[10px] text-neutral-400">
                                    {item.color}
                                  </span>
                                )}
                                {item.size && (
                                  <span className="text-[10px] text-neutral-400">
                                    / {item.size}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Item Price */}
                            <span className="text-sm font-medium text-neutral-900 shrink-0">
                              {formatPrice(item.price * item.quantity, language)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Separator />

                      {/* Coupon Code */}
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-neutral-400" />
                          <Input
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            placeholder={l.couponPlaceholder}
                            className="pl-9 h-9 text-sm"
                          />
                        </div>
                        <Button variant="outline" size="sm" className="h-9 shrink-0">
                          {l.apply}
                        </Button>
                      </div>

                      <Separator />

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
                        <span className="font-medium">
                          {shipping === 0 ? (
                            <span className="text-green-600">{t('free')}</span>
                          ) : (
                            <span className="text-neutral-900">
                              {formatPrice(shipping, language)}
                            </span>
                          )}
                        </span>
                      </div>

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
                        <span className="text-lg font-bold text-neutral-900">
                          {formatPrice(total, language)}
                        </span>
                      </div>

                      {/* Place Order Button - Desktop */}
                      <div className="hidden lg:block">
                        <Button
                          type="submit"
                          size="lg"
                          disabled={isSubmitting}
                          className="w-full gap-2 bg-neutral-900 hover:bg-neutral-800 text-white h-12 text-base"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="size-4 animate-spin" />
                              {l.processing}
                            </>
                          ) : (
                            <>
                              <Lock className="size-4" />
                              {l.placeOrder}
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
