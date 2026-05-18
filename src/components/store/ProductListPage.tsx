'use client';

import { useState, useEffect, useCallback } from 'react';
import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { formatPrice } from '@/lib/currencies';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  SlidersHorizontal,
  X,
  PackageOpen,
  ChevronLeft,
  ChevronRightIcon,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import ProductCard from './ProductCard';

// ─── Helper ────────────────────────────────────────────────────────────────

const getLocalizedText = (jsonStr: string, lang: string): string => {
  try {
    const parsed = JSON.parse(jsonStr);
    return parsed[lang] || parsed.pt || jsonStr;
  } catch {
    return jsonStr;
  }
};

// ─── Category name mapping ─────────────────────────────────────────────────

const categoryKeyMap: Record<string, string> = {
  'mens-watches': 'mensWatches',
  'womens-watches': 'womensWatches',
  'jewelry': 'jewelry',
  'bags': 'bags',
  'shoes-sandals': 'shoes',
  'hats-caps': 'hats',
  'accessories': 'accessories',
};

// ─── Types ─────────────────────────────────────────────────────────────────

interface ProductData {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice: number | null;
  images: string;
  rating: number;
  reviewCount: number;
  gender: string;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  category: {
    id: string;
    name: string;
    slug: string;
    image: string | null;
  };
}

interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// ─── Skeleton Grid ─────────────────────────────────────────────────────────

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <Skeleton className="h-3 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      ))}
    </div>
  );
}

// ─── Filter Sidebar Content ────────────────────────────────────────────────

function FilterContent() {
  const { language, selectedGender, sortBy, setFilter, resetFilters } = useStore();
  const t = getTranslation(language);

  const genderOptions = [
    { value: 'all', label: t('allProducts') },
    { value: 'men', label: t('men') },
    { value: 'women', label: t('women') },
    { value: 'unisex', label: t('unisex') },
  ];

  const sortOptions = [
    { value: 'newest', label: t('newest') },
    { value: 'price-asc', label: t('priceLowHigh') },
    { value: 'price-desc', label: t('priceHighLow') },
    { value: 'rating', label: t('rating') },
  ];

  const hasActiveFilters = selectedGender !== null || sortBy !== 'newest';

  return (
    <div className="space-y-6">
      {/* Gender Filter */}
      <div>
        <h3 className="text-sm font-semibold text-neutral-900 mb-3">
          {t('genderFilter')}
        </h3>
        <div className="space-y-2">
          {genderOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() =>
                setFilter({
                  selectedGender: opt.value === 'all' ? null : opt.value,
                })
              }
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                (opt.value === 'all' && !selectedGender) ||
                opt.value === selectedGender
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Sort By */}
      <div>
        <h3 className="text-sm font-semibold text-neutral-900 mb-3">
          {t('sortBy')}
        </h3>
        <Select
          value={sortBy}
          onValueChange={(value) => setFilter({ sortBy: value })}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={resetFilters}
          className="w-full gap-2"
        >
          <X className="size-3.5" />
          {t('clearFilters')}
        </Button>
      )}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────

export default function ProductListPage() {
  const {
    language,
    currentCategory,
    selectedGender,
    sortBy,
    searchQuery,
    navigateTo,
  } = useStore();
  const t = getTranslation(language);

  const [products, setProducts] = useState<ProductData[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Get page title
  const getPageTitle = (): string => {
    if (searchQuery) {
      return `${t('search')}: "${searchQuery}"`;
    }
    if (currentCategory) {
      const key = categoryKeyMap[currentCategory];
      if (key) return t(key as keyof ReturnType<typeof getTranslation>);
      // Handle special categories like new-arrivals, best-sellers, sale
      if (currentCategory === 'new-arrivals') return t('newArrivals');
      if (currentCategory === 'best-sellers') return t('bestSellers');
      if (currentCategory === 'sale') return t('sale');
      return currentCategory;
    }
    return t('allProducts');
  };

  // Fetch products
  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (currentCategory && !['new-arrivals', 'best-sellers', 'sale'].includes(currentCategory)) {
        params.set('category', currentCategory);
      }
      if (currentCategory === 'new-arrivals') params.set('newArrival', 'true');
      if (currentCategory === 'best-sellers') params.set('bestSeller', 'true');
      if (selectedGender) params.set('gender', selectedGender);
      if (sortBy) params.set('sort', sortBy);
      if (searchQuery) params.set('search', searchQuery);
      params.set('page', page.toString());
      params.set('limit', '12');

      const response = await fetch(`/api/products?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products || []);
        setPagination(data.pagination || { page: 1, limit: 12, total: 0, totalPages: 0 });
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  }, [currentCategory, selectedGender, sortBy, searchQuery, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [currentCategory, selectedGender, sortBy, searchQuery]);

  // Pagination helpers
  const goToPage = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPagination = () => {
    if (pagination.totalPages <= 1) return null;

    const pages: (number | 'ellipsis')[] = [];
    const totalPages = pagination.totalPages;
    const currentPage = pagination.page;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('ellipsis');
      for (
        let i = Math.max(2, currentPage - 1);
        i <= Math.min(totalPages - 1, currentPage + 1);
        i++
      ) {
        pages.push(i);
      }
      if (currentPage < totalPages - 2) pages.push('ellipsis');
      pages.push(totalPages);
    }

    return (
      <nav className="flex items-center justify-center gap-1 mt-8" aria-label="Pagination">
        <Button
          variant="outline"
          size="icon"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage <= 1}
          className="h-9 w-9"
        >
          <ChevronLeft className="size-4" />
        </Button>
        {pages.map((p, i) =>
          p === 'ellipsis' ? (
            <span key={`ellipsis-${i}`} className="px-2 text-neutral-400">
              …
            </span>
          ) : (
            <Button
              key={p}
              variant={p === currentPage ? 'default' : 'outline'}
              size="icon"
              onClick={() => goToPage(p)}
              className={`h-9 w-9 ${
                p === currentPage
                  ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                  : ''
              }`}
            >
              {p}
            </Button>
          )
        )}
        <Button
          variant="outline"
          size="icon"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="h-9 w-9"
        >
          <ChevronRightIcon className="size-4" />
        </Button>
      </nav>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <button
            onClick={() => navigateTo({ page: 'home' })}
            className="hover:text-foreground transition-colors"
          >
            {t('home')}
          </button>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground font-medium">{getPageTitle()}</span>
        </nav>
      </div>

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-bold text-neutral-900"
          >
            {getPageTitle()}
          </motion.h1>
          <div className="flex items-center gap-2">
            {/* Mobile Filter Button */}
            <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden gap-2"
                >
                  <SlidersHorizontal className="size-4" />
                  {t('filter')}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-6 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>{t('filterBy')}</SheetTitle>
                </SheetHeader>
                <div className="mt-4">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>

            {/* Result count */}
            {!isLoading && (
              <span className="text-sm text-neutral-500 hidden sm:inline">
                {pagination.total} {t('results')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24">
              <h2 className="text-sm font-semibold text-neutral-900 mb-4">
                {t('filterBy')}
              </h2>
              <FilterContent />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <SkeletonGrid />
            ) : products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="rounded-full bg-neutral-100 p-6 mb-4">
                  <PackageOpen className="size-12 text-neutral-300" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {t('noResults')}
                </h3>
                <p className="text-sm text-neutral-500 mb-6 max-w-sm">
                  {searchQuery
                    ? `${t('search')}: "${searchQuery}"`
                    : t('noResults')}
                </p>
                <Button
                  variant="outline"
                  onClick={() => navigateTo({ page: 'products' })}
                  className="gap-2"
                >
                  <Search className="size-4" />
                  {t('continueShopping')}
                </Button>
              </motion.div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {renderPagination()}

                {/* Showing info */}
                <div className="mt-4 text-center text-sm text-neutral-400">
                  {t('showing')} {products.length} {t('of')} {pagination.total} {t('results')}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
