'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { formatPrice, calculateDiscount } from '@/lib/currencies';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  ChevronRight,
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Zap,
  Truck,
  RefreshCcw,
  Shield,
  Heart,
  Share2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

// ─── Types ─────────────────────────────────────────────────────────────────

interface ProductData {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  images: string;
  categoryId: string;
  category: {
    id: string;
    name: string;
    slug: string;
    image: string | null;
    description: string | null;
  };
  gender: string;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  stock: number;
  sku: string;
  material: string | null;
  colors: string | null;
  sizes: string | null;
  rating: number;
  reviewCount: number;
}

interface RelatedProductData {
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
  };
}

// ─── Category key map ──────────────────────────────────────────────────────

const categoryKeyMap: Record<string, string> = {
  'mens-watches': 'mensWatches',
  'womens-watches': 'womensWatches',
  'jewelry': 'jewelry',
  'bags': 'bags',
  'shoes-sandals': 'shoes',
  'hats-caps': 'hats',
  'accessories': 'accessories',
};

// ─── Component ─────────────────────────────────────────────────────────────

export default function ProductDetailPage() {
  const { language, currentProductSlug, navigateTo, addToCart, openCart } = useStore();
  const t = getTranslation(language);

  const [product, setProduct] = useState<ProductData | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<RelatedProductData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Parse product data
  const images = product ? (() => {
    try { return JSON.parse(product.images); } catch { return [product.images]; }
  })() : [];

  const colors = product?.colors ? (() => {
    try { return JSON.parse(product.colors); } catch { return []; }
  })() : [];

  const sizes = product?.sizes ? (() => {
    try { return JSON.parse(product.sizes); } catch { return []; }
  })() : [];

  const displayName = product ? getLocalizedText(product.name, language) : '';
  const description = product ? getLocalizedText(product.description, language) : '';
  const categoryName = product?.category ? getLocalizedText(product.category.name, language) : '';
  const discount = product?.compareAtPrice
    ? calculateDiscount(product.price, product.compareAtPrice)
    : 0;

  // Fetch product data
  useEffect(() => {
    if (!currentProductSlug) return;

    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/products/${currentProductSlug}`);
        if (response.ok) {
          const data = await response.json();
          setProduct(data.product);
          setRelatedProducts(data.relatedProducts || []);
          setMainImageIndex(0);
          setSelectedColor(null);
          setSelectedSize(null);
          setQuantity(1);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [currentProductSlug]);

  // Add to cart handler
  const handleAddToCart = () => {
    if (!product) return;

    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      compareAtPrice: product.compareAtPrice ?? undefined,
      image: images[0] || '',
      quantity,
      color: selectedColor ?? undefined,
      size: selectedSize ?? undefined,
    });
    toast.success(t('itemAdded'));
  };

  // Buy now handler
  const handleBuyNow = () => {
    handleAddToCart();
    navigateTo({ page: 'checkout' });
  };

  // Quantity handlers
  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-4">
              <Skeleton className="aspect-square w-full rounded-xl" />
              <div className="flex gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="size-16 rounded-lg" />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-5 w-1/4" />
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-neutral-500 mb-4">{t('noResults')}</p>
          <Button onClick={() => navigateTo({ page: 'products' })}>
            {t('continueShopping')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
          <button
            onClick={() => navigateTo({ page: 'home' })}
            className="hover:text-foreground transition-colors"
          >
            {t('home')}
          </button>
          <ChevronRight className="size-3.5 shrink-0" />
          <button
            onClick={() => navigateTo({ page: 'products', category: product.category.slug })}
            className="hover:text-foreground transition-colors"
          >
            {categoryName}
          </button>
          <ChevronRight className="size-3.5 shrink-0" />
          <span className="text-foreground font-medium truncate max-w-[200px]">
            {displayName}
          </span>
        </nav>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* ─── Image Section ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-50 mb-3">
              {images[mainImageIndex] ? (
                <img
                  src={images[mainImageIndex]}
                  alt={displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-neutral-400">No Image</span>
                </div>
              )}

              {/* Discount Badge */}
              {discount > 0 && (
                <Badge className="absolute top-3 left-3 bg-red-500 text-white border-0">
                  -{discount}%
                </Badge>
              )}
              {product.newArrival && (
                <Badge className="absolute top-3 left-3 bg-amber-700 text-white border-0 ml-16">
                  New
                </Badge>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setMainImageIndex(idx)}
                    className={`shrink-0 size-16 md:size-20 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === mainImageIndex
                        ? 'border-neutral-900'
                        : 'border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${displayName} ${idx + 1}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* ─── Product Info Section ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-5"
          >
            {/* Name */}
            <h1 className="text-2xl md:text-3xl font-bold text-neutral-900">
              {displayName}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`size-4 ${
                      star <= Math.round(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-neutral-200 text-neutral-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-neutral-500">
                {product.rating.toFixed(1)} ({product.reviewCount} {t('reviews')})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-neutral-900">
                {formatPrice(product.price, language)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <>
                  <span className="text-lg text-neutral-400 line-through">
                    {formatPrice(product.compareAtPrice, language)}
                  </span>
                  <Badge className="bg-red-50 text-red-600 border-red-200 text-xs">
                    -{discount}%
                  </Badge>
                </>
              )}
            </div>

            {/* Short Description */}
            <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
              {description}
            </p>

            <Separator />

            {/* Color Selector */}
            {colors.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-neutral-900 mb-2">
                  {t('color')}:
                  {selectedColor && (
                    <span className="ml-2 font-normal text-neutral-500">{selectedColor}</span>
                  )}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color: string) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color === selectedColor ? null : color)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        color === selectedColor
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {sizes.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-neutral-900 mb-2">
                  {t('size')}:
                  {selectedSize && (
                    <span className="ml-2 font-normal text-neutral-500">{selectedSize}</span>
                  )}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size === selectedSize ? null : size)}
                      className={`min-w-[2.5rem] px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        size === selectedSize
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-900 mb-2">
                {t('quantity')}
              </h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  className="h-9 w-9"
                >
                  <Minus className="size-3.5" />
                </Button>
                <span className="w-12 text-center font-medium text-neutral-900">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={incrementQuantity}
                  className="h-9 w-9"
                >
                  <Plus className="size-3.5" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1 gap-2 bg-neutral-900 hover:bg-neutral-800 text-white"
              >
                <ShoppingCart className="size-4" />
                {t('addToCart')}
              </Button>
              <Button
                onClick={handleBuyNow}
                size="lg"
                variant="outline"
                className="flex-1 gap-2 border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white"
              >
                <Zap className="size-4" />
                {t('buyNow')}
              </Button>
            </div>

            {/* Wishlist & Share */}
            <div className="flex gap-4">
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="flex items-center gap-2 text-sm text-neutral-500 hover:text-red-500 transition-colors"
              >
                <Heart
                  className={`size-4 ${
                    isWishlisted ? 'fill-red-500 text-red-500' : ''
                  }`}
                />
                {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
              <button className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
                <Share2 className="size-4" />
                Share
              </button>
            </div>

            <Separator />

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center text-center p-3 rounded-lg bg-neutral-50">
                <Truck className="size-5 text-neutral-600 mb-1" />
                <span className="text-[10px] font-medium text-neutral-600">
                  {t('freeShipping')}
                </span>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-lg bg-neutral-50">
                <RefreshCcw className="size-5 text-neutral-600 mb-1" />
                <span className="text-[10px] font-medium text-neutral-600">
                  30-Day Returns
                </span>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-lg bg-neutral-50">
                <Shield className="size-5 text-neutral-600 mb-1" />
                <span className="text-[10px] font-medium text-neutral-600">
                  Secure Payment
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ─── Product Details Tabs ────────────────────────────────── */}
        <div className="mt-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
              <TabsTrigger
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-neutral-900 data-[state=active]:shadow-none px-6 py-3"
              >
                {t('description')}
              </TabsTrigger>
              <TabsTrigger
                value="specifications"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-neutral-900 data-[state=active]:shadow-none px-6 py-3"
              >
                {t('specifications')}
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-neutral-900 data-[state=active]:shadow-none px-6 py-3"
              >
                {t('reviews')} ({product.reviewCount})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <div className="prose prose-sm max-w-none text-neutral-700">
                <p className="leading-relaxed">{description}</p>
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              <div className="grid sm:grid-cols-2 gap-4">
                {product.material && (
                  <div className="flex justify-between py-3 border-b border-neutral-100">
                    <span className="text-sm text-neutral-500">{t('material')}</span>
                    <span className="text-sm font-medium text-neutral-900">
                      {getLocalizedText(product.material, language)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-b border-neutral-100">
                  <span className="text-sm text-neutral-500">{t('sku')}</span>
                  <span className="text-sm font-medium text-neutral-900">{product.sku}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-neutral-100">
                  <span className="text-sm text-neutral-500">{t('gender')}</span>
                  <span className="text-sm font-medium text-neutral-900 capitalize">
                    {t(product.gender as keyof ReturnType<typeof getTranslation>)}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-neutral-100">
                  <span className="text-sm text-neutral-500">{t('price')}</span>
                  <span className="text-sm font-medium text-neutral-900">
                    {formatPrice(product.price, language)}
                  </span>
                </div>
                {product.compareAtPrice && (
                  <div className="flex justify-between py-3 border-b border-neutral-100">
                    <span className="text-sm text-neutral-500">{t('compareAt')}</span>
                    <span className="text-sm font-medium text-neutral-400 line-through">
                      {formatPrice(product.compareAtPrice, language)}
                    </span>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <div className="text-center py-8">
                <div className="flex items-center justify-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`size-6 ${
                        star <= Math.round(product.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-neutral-200 text-neutral-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-2xl font-bold text-neutral-900 mb-1">
                  {product.rating.toFixed(1)}
                </p>
                <p className="text-sm text-neutral-500">
                  {product.reviewCount} {t('reviews')}
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* ─── Related Products ───────────────────────────────────── */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl md:text-2xl font-bold text-neutral-900 mb-6">
              You may also like
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-thin">
              {relatedProducts.map((rp) => (
                <div key={rp.id} className="shrink-0 w-56">
                  <ProductCard product={rp} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
