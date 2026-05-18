'use client';

import { useState, useEffect, useCallback } from 'react';
import { useStore } from '@/lib/store';
import { getTranslation, languages } from '@/lib/i18n';
import { type Language } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  User,
  ChevronDown,
  Globe,
  Truck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

// ─── Category data ──────────────────────────────────────────────────────────

const categories = [
  { key: 'mensWatches' as const, slug: 'mens-watches' },
  { key: 'womensWatches' as const, slug: 'womens-watches' },
  { key: 'jewelry' as const, slug: 'jewelry' },
  { key: 'bags' as const, slug: 'bags' },
  { key: 'shoes' as const, slug: 'shoes-sandals' },
  { key: 'hats' as const, slug: 'hats-caps' },
  { key: 'accessories' as const, slug: 'accessories' },
];

// ─── Language Switcher (shared) ─────────────────────────────────────────────

function LanguageSwitcher({ inMobileMenu = false }: { inMobileMenu?: boolean }) {
  const { language, setLanguage } = useStore();
  const currentLang = languages.find((l) => l.code === language) ?? languages[0];

  if (inMobileMenu) {
    return (
      <div className="flex flex-wrap gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-sm transition-colors ${
              language === lang.code
                ? 'bg-primary text-primary-foreground'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            <span>{lang.flag}</span>
            <span>{lang.label}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5 text-xs h-7 px-2">
          <Globe className="size-3.5" />
          <span>{currentLang.flag}</span>
          <span className="hidden sm:inline">{currentLang.label}</span>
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
  );
}

// ─── Search Overlay ─────────────────────────────────────────────────────────

function SearchOverlay() {
  const { isSearchOpen, closeSearch, setSearchQuery, navigateTo, language } = useStore();
  const t = getTranslation(language);
  const [query, setQuery] = useState('');

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (query.trim()) {
        setSearchQuery(query.trim());
        navigateTo({ page: 'products' });
        closeSearch();
        setQuery('');
      }
    },
    [query, setSearchQuery, navigateTo, closeSearch]
  );

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        document.getElementById('header-search-input')?.focus();
      }, 100);
    }
  }, [isSearchOpen]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-white/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-center h-full px-4">
            <div className="w-full max-w-2xl">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-6 text-neutral-400" />
                <Input
                  id="header-search-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="h-14 pl-14 pr-14 text-lg border-2 border-neutral-200 focus-visible:border-primary rounded-xl"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => { closeSearch(); setQuery(''); }}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <X className="size-5" />
                </Button>
              </form>
              <p className="mt-4 text-center text-sm text-neutral-500">
                {t('searchPlaceholder')}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main Header ────────────────────────────────────────────────────────────

export default function Header() {
  const {
    language,
    cartCount,
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    toggleSearch,
    openCart,
    navigateTo,
  } = useStore();
  const t = getTranslation(language);
  const [isScrolled, setIsScrolled] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);

  // Scroll detection for sticky shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeMobileMenu]);

  const handleNavClick = (page: 'home' | 'products', category?: string) => {
    navigateTo({ page, category: category ?? null });
    closeMobileMenu();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-300 ${
          isScrolled ? 'shadow-md' : 'shadow-none'
        }`}
      >
        {/* ─── Top Bar ──────────────────────────────────────────────────── */}
        <div className="bg-neutral-950 text-neutral-300">
          <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 text-xs">
            <div className="flex items-center gap-1.5">
              <Truck className="size-3.5" />
              <span>{t('freeShipping')}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-neutral-400">EUR &euro;</span>
              <LanguageSwitcher />
            </div>
          </div>
        </div>

        {/* ─── Main Navigation ──────────────────────────────────────────── */}
        <div className="border-b border-neutral-100">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
            {/* Left: Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-0 group"
            >
              <span className="text-2xl font-bold tracking-[0.2em] text-neutral-900 group-hover:text-amber-700 transition-colors"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                LUXORA
              </span>
            </button>

            {/* Center: Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <button
                onClick={() => handleNavClick('home')}
                className="relative px-4 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors group"
              >
                {t('home')}
                <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-amber-700 transition-all duration-300 group-hover:left-4 group-hover:w-[calc(100%-2rem)]" />
              </button>

              {/* Shop Dropdown */}
              <DropdownMenu open={shopDropdownOpen} onOpenChange={setShopDropdownOpen}>
                <DropdownMenuTrigger asChild>
                  <button
                    className="relative flex items-center gap-1 px-4 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors group"
                  >
                    {t('shop')}
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-200 ${
                        shopDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-amber-700 transition-all duration-300 group-hover:left-4 group-hover:w-[calc(100%-2rem)]" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-56">
                  {categories.map((cat) => (
                    <DropdownMenuItem
                      key={cat.slug}
                      onClick={() => {
                        handleNavClick('products', cat.slug);
                        setShopDropdownOpen(false);
                      }}
                      className="cursor-pointer"
                    >
                      {t(cat.key)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <button
                onClick={() => handleNavClick('products', 'new-arrivals')}
                className="relative px-4 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors group"
              >
                {t('newArrivals')}
                <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-amber-700 transition-all duration-300 group-hover:left-4 group-hover:w-[calc(100%-2rem)]" />
              </button>

              <button
                onClick={() => handleNavClick('products', 'best-sellers')}
                className="relative px-4 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors group"
              >
                {t('bestSellers')}
                <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-amber-700 transition-all duration-300 group-hover:left-4 group-hover:w-[calc(100%-2rem)]" />
              </button>

              <button
                onClick={() => handleNavClick('products', 'sale')}
                className="relative px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors group"
              >
                {t('sale')}
                <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-red-600 transition-all duration-300 group-hover:left-4 group-hover:w-[calc(100%-2rem)]" />
              </button>
            </nav>

            {/* Right: Actions */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSearch}
                className="text-neutral-700 hover:text-neutral-900"
                aria-label={t('search')}
              >
                <Search className="size-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex text-neutral-700 hover:text-neutral-900"
                aria-label={t('myAccount')}
              >
                <User className="size-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={openCart}
                className="relative text-neutral-700 hover:text-neutral-900"
                aria-label={t('cart')}
              >
                <ShoppingBag className="size-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 flex items-center justify-center bg-amber-700 text-white text-[10px] border-0 rounded-full">
                    {cartCount > 99 ? '99+' : cartCount}
                  </Badge>
                )}
              </Button>

              {/* Mobile Menu Button */}
              <Sheet open={isMobileMenuOpen} onOpenChange={(open) => { if (!open) closeMobileMenu(); else toggleMobileMenu(); }}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden text-neutral-700 hover:text-neutral-900"
                    aria-label="Menu"
                  >
                    <Menu className="size-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <SheetTitle className="sr-only">{t('shop')}</SheetTitle>
                  <div className="flex h-full flex-col">
                    {/* Mobile Logo */}
                    <div className="flex items-center justify-between border-b px-6 py-4">
                      <span
                        className="text-xl font-bold tracking-[0.2em] text-neutral-900"
                        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                      >
                        LUXORA
                      </span>
                    </div>

                    {/* Mobile Nav Links */}
                    <nav className="flex-1 overflow-y-auto px-6 py-4">
                      <ul className="space-y-1">
                        <li>
                          <button
                            onClick={() => handleNavClick('home')}
                            className="flex w-full items-center py-3 text-base font-medium text-neutral-800 hover:text-amber-700 transition-colors"
                          >
                            {t('home')}
                          </button>
                        </li>
                        <li>
                          <p className="pt-4 pb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            {t('shop')}
                          </p>
                          <ul className="space-y-0.5 pl-2">
                            {categories.map((cat) => (
                              <li key={cat.slug}>
                                <button
                                  onClick={() => handleNavClick('products', cat.slug)}
                                  className="flex w-full items-center py-2 text-sm text-neutral-600 hover:text-amber-700 transition-colors"
                                >
                                  {t(cat.key)}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </li>
                        <li>
                          <button
                            onClick={() => handleNavClick('products', 'new-arrivals')}
                            className="flex w-full items-center py-3 text-base font-medium text-neutral-800 hover:text-amber-700 transition-colors"
                          >
                            {t('newArrivals')}
                          </button>
                        </li>
                        <li>
                          <button
                            onClick={() => handleNavClick('products', 'best-sellers')}
                            className="flex w-full items-center py-3 text-base font-medium text-neutral-800 hover:text-amber-700 transition-colors"
                          >
                            {t('bestSellers')}
                          </button>
                        </li>
                        <li>
                          <button
                            onClick={() => handleNavClick('products', 'sale')}
                            className="flex w-full items-center py-3 text-base font-medium text-red-600 hover:text-red-700 transition-colors"
                          >
                            {t('sale')}
                          </button>
                        </li>
                      </ul>
                    </nav>

                    {/* Mobile Language Switcher */}
                    <div className="border-t px-6 py-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        Language
                      </p>
                      <LanguageSwitcher inMobileMenu />
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <SearchOverlay />
    </>
  );
}
