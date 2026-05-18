'use client';

import { useState, useEffect, useCallback } from 'react';
import { useStore } from '@/lib/store';
import { type Language } from '@/lib/i18n';
import { getTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Gem,
  Sparkles,
  HeartHandshake,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import ProductCard from './ProductCard';

// ─── Types ───────────────────────────────────────────────────────────────────

interface ProductData {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  images: string;
  gender: string;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  rating: number;
  reviewCount: number;
  colors?: string;
}

interface CategoryData {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  productCount: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getLocalizedName(nameJson: string, lang: string): string {
  try {
    const parsed = JSON.parse(nameJson);
    return parsed[lang] || parsed.pt || nameJson;
  } catch {
    return nameJson;
  }
}

// ─── Animation variants ──────────────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ─── Section Wrapper (fade in on scroll) ─────────────────────────────────────

function AnimatedSection({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// ─── Product Grid Skeleton ───────────────────────────────────────────────────

function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-xl overflow-hidden">
          <Skeleton className="aspect-[4/5] w-full rounded-none" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Category Card Skeleton ──────────────────────────────────────────────────

function CategoryGridSkeleton({ count = 7 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-xl overflow-hidden">
          <Skeleton className="aspect-[4/3] w-full rounded-none" />
        </div>
      ))}
    </div>
  );
}

// ─── Main HomePage Component ─────────────────────────────────────────────────

export default function HomePage() {
  const { language, navigateTo } = useStore();
  const t = getTranslation(language);

  const [featuredProducts, setFeaturedProducts] = useState<ProductData[]>([]);
  const [bestSellerProducts, setBestSellerProducts] = useState<ProductData[]>([]);
  const [newArrivalProducts, setNewArrivalProducts] = useState<ProductData[]>([]);
  const [categories, setCategories] = useState<CategoryData[]>([]);

  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [loadingBestSellers, setLoadingBestSellers] = useState(true);
  const [loadingNewArrivals, setLoadingNewArrivals] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // ─── Fetch data ────────────────────────────────────────────────────────

  const fetchFeatured = useCallback(async () => {
    try {
      const res = await fetch('/api/products?featured=true&limit=8');
      if (res.ok) {
        const data = await res.json();
        setFeaturedProducts(data.products || []);
      }
    } catch {
      // silently fail
    } finally {
      setLoadingFeatured(false);
    }
  }, []);

  const fetchBestSellers = useCallback(async () => {
    try {
      const res = await fetch('/api/products?bestSeller=true&limit=8');
      if (res.ok) {
        const data = await res.json();
        setBestSellerProducts(data.products || []);
      }
    } catch {
      // silently fail
    } finally {
      setLoadingBestSellers(false);
    }
  }, []);

  const fetchNewArrivals = useCallback(async () => {
    try {
      const res = await fetch('/api/products?newArrival=true&limit=8');
      if (res.ok) {
        const data = await res.json();
        setNewArrivalProducts(data.products || []);
      }
    } catch {
      // silently fail
    } finally {
      setLoadingNewArrivals(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch('/api/categories');
      if (res.ok) {
        const data = await res.json();
        setCategories(data.categories || []);
      }
    } catch {
      // silently fail
    } finally {
      setLoadingCategories(false);
    }
  }, []);

  useEffect(() => {
    fetchFeatured();
    fetchBestSellers();
    fetchNewArrivals();
    fetchCategories();
  }, [fetchFeatured, fetchBestSellers, fetchNewArrivals, fetchCategories]);

  // ─── Trust Bar items ───────────────────────────────────────────────────

  const trustItems: Record<Language, { icon: React.ReactNode; title: string; desc: string }[]> = {
    pt: [
      { icon: <Truck className="size-6" />, title: 'Envio Grátis', desc: 'Em encomendas acima de €50' },
      { icon: <RotateCcw className="size-6" />, title: 'Devoluções 30 Dias', desc: 'Devolução sem complicações' },
      { icon: <ShieldCheck className="size-6" />, title: 'Pagamento Seguro', desc: 'Dados 100% protegidos' },
      { icon: <Headphones className="size-6" />, title: 'Apoio 24/7', desc: 'Sempre disponível para si' },
    ],
    en: [
      { icon: <Truck className="size-6" />, title: 'Free Shipping', desc: 'On orders over €50' },
      { icon: <RotateCcw className="size-6" />, title: '30-Day Returns', desc: 'Hassle-free returns' },
      { icon: <ShieldCheck className="size-6" />, title: 'Secure Payment', desc: '100% protected data' },
      { icon: <Headphones className="size-6" />, title: '24/7 Support', desc: 'Always available for you' },
    ],
    es: [
      { icon: <Truck className="size-6" />, title: 'Envío Gratis', desc: 'En pedidos superiores a €50' },
      { icon: <RotateCcw className="size-6" />, title: 'Devoluciones 30 Días', desc: 'Devoluciones sin complicaciones' },
      { icon: <ShieldCheck className="size-6" />, title: 'Pago Seguro', desc: 'Datos 100% protegidos' },
      { icon: <Headphones className="size-6" />, title: 'Soporte 24/7', desc: 'Siempre disponible para usted' },
    ],
    fr: [
      { icon: <Truck className="size-6" />, title: 'Livraison Gratuite', desc: 'Pour les commandes de plus de €50' },
      { icon: <RotateCcw className="size-6" />, title: 'Retours 30 Jours', desc: 'Retours sans tracas' },
      { icon: <ShieldCheck className="size-6" />, title: 'Paiement Sécurisé', desc: 'Données 100% protégées' },
      { icon: <Headphones className="size-6" />, title: 'Support 24/7', desc: 'Toujours disponible pour vous' },
    ],
  };

  // ─── Our Promise items ─────────────────────────────────────────────────

  const promiseItems: Record<Language, { icon: React.ReactNode; title: string; desc: string }[]> = {
    pt: [
      {
        icon: <Gem className="size-8" />,
        title: 'Qualidade Inigualável',
        desc: 'Cada peça é cuidadosamente selecionada e inspecionada para garantir os mais altos padrões de qualidade e durabilidade.',
      },
      {
        icon: <Sparkles className="size-8" />,
        title: 'Estilo Atemporal',
        desc: 'As nossas coleções combinam tendências atuais com elegância clássica, criando peças que nunca saem de moda.',
      },
      {
        icon: <HeartHandshake className="size-8" />,
        title: 'Serviço Excepcional',
        desc: 'A sua satisfação é a nossa prioridade. Oferecemos atendimento personalizado e suporte dedicado em cada etapa.',
      },
    ],
    en: [
      {
        icon: <Gem className="size-8" />,
        title: 'Unmatched Quality',
        desc: 'Every piece is carefully selected and inspected to ensure the highest standards of quality and durability.',
      },
      {
        icon: <Sparkles className="size-8" />,
        title: 'Timeless Style',
        desc: 'Our collections blend current trends with classic elegance, creating pieces that never go out of style.',
      },
      {
        icon: <HeartHandshake className="size-8" />,
        title: 'Exceptional Service',
        desc: 'Your satisfaction is our priority. We offer personalized attention and dedicated support at every step.',
      },
    ],
    es: [
      {
        icon: <Gem className="size-8" />,
        title: 'Calidad Inigualable',
        desc: 'Cada pieza es cuidadosamente seleccionada e inspeccionada para garantizar los más altos estándares de calidad y durabilidad.',
      },
      {
        icon: <Sparkles className="size-8" />,
        title: 'Estilo Atemporal',
        desc: 'Nuestras colecciones combinan tendencias actuales con elegancia clásica, creando piezas que nunca pasan de moda.',
      },
      {
        icon: <HeartHandshake className="size-8" />,
        title: 'Servicio Excepcional',
        desc: 'Su satisfacción es nuestra prioridad. Ofrecemos atención personalizada y soporte dedicado en cada paso.',
      },
    ],
    fr: [
      {
        icon: <Gem className="size-8" />,
        title: 'Qualité Inégalée',
        desc: 'Chaque pièce est soigneusement sélectionnée et inspectée pour garantir les plus hauts standards de qualité et de durabilité.',
      },
      {
        icon: <Sparkles className="size-8" />,
        title: 'Style Intemporel',
        desc: 'Nos collections mélangent les tendances actuelles avec l\'élégance classique, créant des pièces qui ne se démodent jamais.',
      },
      {
        icon: <HeartHandshake className="size-8" />,
        title: 'Service Exceptionnel',
        desc: 'Votre satisfaction est notre priorité. Nous offrons une attention personnalisée et un support dédié à chaque étape.',
      },
    ],
  };

  const currentTrust = trustItems[language] || trustItems.pt;
  const currentPromise = promiseItems[language] || promiseItems.pt;

  return (
    <main>
      {/* ═══════════════════════════════════════════════════════════════════════
          1. HERO BANNER
      ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full h-[70vh] min-h-[480px] max-h-[800px] overflow-hidden">
        {/* Background Image */}
        <img
          src="/images/banners/hero.png"
          alt="LUXORA Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-neutral-950/30" />

        {/* Content */}
        <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {t('heroTitle')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="mt-4 text-base sm:text-lg text-neutral-200 leading-relaxed max-w-md"
            >
              {t('heroSubtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="mt-8"
            >
              <Button
                onClick={() => navigateTo({ page: 'products' })}
                size="lg"
                className="bg-amber-700 hover:bg-amber-800 text-white px-8 h-12 text-base font-medium rounded-lg transition-colors"
              >
                {t('heroCta')}
                <ArrowRight className="size-4 ml-2" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          2. TRUST BAR
      ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatedSection>
        <div className="bg-neutral-50 border-y border-neutral-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {currentTrust.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 justify-center sm:justify-start">
                  <div className="text-amber-700 flex-shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-800">{item.title}</p>
                    <p className="text-xs text-neutral-500 hidden sm:block">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════════════════════════════════════
          3. FEATURED PRODUCTS
      ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatedSection className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                {t('featuredProducts')}
              </h2>
              <div className="mt-2 h-0.5 w-12 bg-amber-700 rounded-full" />
            </div>
            <Button
              variant="ghost"
              onClick={() => navigateTo({ page: 'products' })}
              className="text-amber-700 hover:text-amber-800 hover:bg-amber-50 gap-1 text-sm font-medium"
            >
              {t('viewAll')}
              <ChevronRight className="size-4" />
            </Button>
          </div>

          {/* Products Grid */}
          {loadingFeatured ? (
            <ProductGridSkeleton count={8} />
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-neutral-400">
              <p>{t('noResults')}</p>
            </div>
          )}
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════════════════════════════════════
          4. SHOP BY CATEGORY
      ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatedSection className="py-12 sm:py-16 lg:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              {t('shopByCategory')}
            </h2>
            <div className="mt-2 h-0.5 w-12 bg-amber-700 rounded-full mx-auto" />
          </div>

          {/* Categories Grid */}
          {loadingCategories ? (
            <CategoryGridSkeleton count={7} />
          ) : categories.length > 0 ? (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            >
              {categories.map((category) => (
                <motion.div
                  key={category.id}
                  variants={staggerItem}
                  className="group cursor-pointer"
                  onClick={() => navigateTo({ page: 'products', category: category.slug })}
                  role="button"
                  tabIndex={0}
                  aria-label={getLocalizedName(category.name, language)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigateTo({ page: 'products', category: category.slug });
                    }
                  }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <img
                      src={category.image || '/images/categories/placeholder.png'}
                      alt={getLocalizedName(category.name, language)}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/30 to-transparent" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-semibold text-sm sm:text-base leading-snug">
                        {getLocalizedName(category.name, language)}
                      </h3>
                      <p className="text-neutral-300 text-xs mt-0.5">
                        {category.productCount} {language === 'pt' ? 'produtos' : language === 'en' ? 'products' : language === 'es' ? 'productos' : 'produits'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12 text-neutral-400">
              <p>{t('noResults')}</p>
            </div>
          )}
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════════════════════════════════════
          5. BEST SELLERS
      ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatedSection className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                {t('bestSellers')}
              </h2>
              <div className="mt-2 h-0.5 w-12 bg-amber-700 rounded-full" />
            </div>
            <Button
              variant="ghost"
              onClick={() => navigateTo({ page: 'products' })}
              className="text-amber-700 hover:text-amber-800 hover:bg-amber-50 gap-1 text-sm font-medium"
            >
              {t('viewAll')}
              <ChevronRight className="size-4" />
            </Button>
          </div>

          {/* Products - Horizontal scroll on mobile, grid on desktop */}
          {loadingBestSellers ? (
            <ProductGridSkeleton count={8} />
          ) : bestSellerProducts.length > 0 ? (
            <>
              {/* Mobile: Horizontal scroll */}
              <div className="md:hidden -mx-4 px-4 overflow-x-auto scrollbar-hide">
                <div className="flex gap-4 pb-2" style={{ width: 'max-content' }}>
                  {bestSellerProducts.map((product) => (
                    <div key={product.id} className="w-[200px] flex-shrink-0">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop: Grid */}
              <div className="hidden md:grid grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {bestSellerProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-neutral-400">
              <p>{t('noResults')}</p>
            </div>
          )}
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════════════════════════════════════
          6. NEW ARRIVALS
      ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatedSection className="py-12 sm:py-16 lg:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                {t('newArrivals')}
              </h2>
              <div className="mt-2 h-0.5 w-12 bg-amber-700 rounded-full" />
            </div>
            <Button
              variant="ghost"
              onClick={() => navigateTo({ page: 'products' })}
              className="text-amber-700 hover:text-amber-800 hover:bg-amber-50 gap-1 text-sm font-medium"
            >
              {t('viewAll')}
              <ChevronRight className="size-4" />
            </Button>
          </div>

          {/* Products Grid */}
          {loadingNewArrivals ? (
            <ProductGridSkeleton count={8} />
          ) : newArrivalProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {newArrivalProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-neutral-400">
              <p>{t('noResults')}</p>
            </div>
          )}
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════════════════════════════════════
          7. OUR PROMISE
      ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatedSection className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              {t('ourPromise')}
            </h2>
            <div className="mt-2 h-0.5 w-12 bg-amber-700 rounded-full mx-auto" />
          </div>

          {/* Promise Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {currentPromise.map((item, idx) => (
              <motion.div
                key={idx}
                variants={staggerItem}
                className="text-center p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow border border-neutral-100"
              >
                <div className="inline-flex items-center justify-center size-16 rounded-full bg-amber-50 text-amber-700 mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>
    </main>
  );
}
