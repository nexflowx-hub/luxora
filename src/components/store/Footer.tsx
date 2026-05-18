'use client';

import { useState, useCallback } from 'react';
import { useStore } from '@/lib/store';
import { getTranslation, languages } from '@/lib/i18n';
import { type Language } from '@/lib/i18n';
import { motion } from 'framer-motion';
import {
  Instagram,
  Facebook,
  Twitter,
  CreditCard,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { Globe } from 'lucide-react';

// ─── Category data ──────────────────────────────────────────────────────────

const shopCategories = [
  { key: 'mensWatches' as const, slug: 'mens-watches' },
  { key: 'womensWatches' as const, slug: 'womens-watches' },
  { key: 'jewelry' as const, slug: 'jewelry' },
  { key: 'bags' as const, slug: 'bags' },
  { key: 'shoes' as const, slug: 'shoes-sandals' },
  { key: 'hats' as const, slug: 'hats-caps' },
  { key: 'accessories' as const, slug: 'accessories' },
];

const customerServiceLinks = [
  { key: 'faq' as const, page: 'faq' as const },
  { key: 'shippingPolicy' as const, page: 'shipping' as const },
  { key: 'returnsPolicy' as const, page: 'returns' as const },
  { key: 'contact' as const, page: 'contact' as const },
];

const legalLinks = [
  { key: 'aboutUs' as const, page: 'about' as const },
  { key: 'termsConditions' as const, page: 'terms' as const },
  { key: 'privacyPolicy' as const, page: 'privacy' as const },
];

// ─── Footer Component ───────────────────────────────────────────────────────

export default function Footer() {
  const { language, setLanguage, navigateTo } = useStore();
  const t = getTranslation(language);
  const currentLang = languages.find((l) => l.code === language) ?? languages[0];

  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!email.trim()) return;

      setIsSubmitting(true);
      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.trim() }),
        });

        if (res.ok) {
          toast.success(
            language === 'pt'
              ? 'Subscricao realizada com sucesso!'
              : language === 'es'
              ? 'Suscripcion realizada con exito!'
              : language === 'fr'
              ? 'Inscription reussie!'
              : 'Subscription successful!'
          );
          setEmail('');
        } else {
          toast.error(
            language === 'pt'
              ? 'Erro ao subscrever. Tente novamente.'
              : language === 'es'
              ? 'Error al suscribirse. Intente de nuevo.'
              : language === 'fr'
              ? 'Erreur lors de inscription. Reessayez.'
              : 'Error subscribing. Please try again.'
          );
        }
      } catch {
        toast.error(
          language === 'pt'
            ? 'Erro ao subscrever. Tente novamente.'
            : language === 'es'
            ? 'Error al suscribirse. Intente de nuevo.'
            : language === 'fr'
            ? 'Erreur lors de inscription. Reessayez.'
            : 'Error subscribing. Please try again.'
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [email, language]
  );

  const handleNavClick = (page: string, category?: string) => {
    navigateTo({ page: page as any, category: category ?? null });
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300">
      {/* ─── Newsletter Section ────────────────────────────────────────── */}
      <div className="bg-neutral-900">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12">
          <div className="flex flex-col items-center text-center">
            <Mail className="size-8 text-amber-600 mb-3" />
            <h3 className="text-lg font-semibold text-white sm:text-xl">
              {t('newsletter')}
            </h3>
            <p className="mt-2 max-w-md text-sm text-neutral-400">
              {t('newsletterDesc')}
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-5 flex w-full max-w-md flex-col gap-2 sm:flex-row"
            >
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={language === 'pt' ? 'O seu email' : language === 'es' ? 'Su correo' : language === 'fr' ? 'Votre e-mail' : 'Your email'}
                required
                className="h-11 flex-1 border-neutral-700 bg-neutral-800 text-white placeholder:text-neutral-500 focus-visible:border-amber-600 focus-visible:ring-amber-600/30"
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 bg-amber-700 text-white hover:bg-amber-800 px-6 gap-2"
              >
                {t('subscribe')}
                <ArrowRight className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Separator className="bg-neutral-800" />

      {/* ─── Main Footer Content ───────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 - About LUXORA */}
          <div>
            <h4
              className="text-lg font-bold tracking-[0.15em] text-white mb-4"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              LUXORA
            </h4>
            <p className="text-sm leading-relaxed text-neutral-400 mb-5">
              {t('companyInfo')}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="flex size-9 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 hover:bg-amber-700 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="#"
                className="flex size-9 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 hover:bg-amber-700 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href="#"
                className="flex size-9 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 hover:bg-amber-700 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="size-4" />
              </a>
            </div>
          </div>

          {/* Column 2 - Shop */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t('shop')}
            </h4>
            <ul className="space-y-2.5">
              {shopCategories.map((cat) => (
                <li key={cat.slug}>
                  <button
                    onClick={() => handleNavClick('products', cat.slug)}
                    className="text-sm text-neutral-400 hover:text-amber-500 transition-colors"
                  >
                    {t(cat.key)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Customer Service */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t('customerService')}
            </h4>
            <ul className="space-y-2.5">
              {customerServiceLinks.map((link) => (
                <li key={link.key}>
                  <button
                    onClick={() => handleNavClick(link.page)}
                    className="text-sm text-neutral-400 hover:text-amber-500 transition-colors"
                  >
                    {t(link.key)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Legal */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {language === 'pt' ? 'Legal' : language === 'es' ? 'Legal' : language === 'fr' ? 'Juridique' : 'Legal'}
            </h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.key}>
                  <button
                    onClick={() => handleNavClick(link.page)}
                    className="text-sm text-neutral-400 hover:text-amber-500 transition-colors"
                  >
                    {t(link.key)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Separator className="bg-neutral-800" />

      {/* ─── Bottom Bar ────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Copyright */}
          <p className="text-xs text-neutral-500">
            &copy; 2024 LUXORA. {t('allRightsReserved')}
          </p>

          {/* Payment Methods */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-neutral-500 mr-1">{t('paymentMethods')}:</span>
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center rounded bg-neutral-800 px-2 py-1 text-[10px] font-bold text-neutral-300">
                VISA
              </span>
              <span className="flex items-center justify-center rounded bg-neutral-800 px-2 py-1 text-[10px] font-bold text-neutral-300">
                MC
              </span>
              <span className="flex items-center justify-center rounded bg-neutral-800 px-2 py-1 text-[10px] font-bold text-neutral-300">
                PayPal
              </span>
              <span className="flex items-center justify-center rounded bg-neutral-800 px-2 py-1 text-[10px] font-bold text-neutral-300">
                Pay
              </span>
            </div>
          </div>

          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 text-xs text-neutral-400 hover:text-neutral-200 h-7 px-2"
              >
                <Globe className="size-3.5" />
                <span>{currentLang.flag}</span>
                <span>{currentLang.label}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className="cursor-pointer gap-2"
                >
                  <span>{lang.flag}</span>
                  <span>{lang.label}</span>
                  {language === lang.code && (
                    <span className="ml-auto text-primary text-xs">&#10003;</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </footer>
  );
}
