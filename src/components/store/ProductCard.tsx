'use client';

import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { formatPrice, calculateDiscount } from '@/lib/currencies';
import { Badge } from '@/components/ui/badge';
import { Star, Heart } from 'lucide-react';
import { useState } from 'react';
import type { AtlasProduct } from '@/lib/atlas';

const getLocalizedText = (jsonStr: string, lang: string): string => {
  try {
    const parsed = JSON.parse(jsonStr);
    return parsed[lang] || parsed.pt || jsonStr;
  } catch {
    return jsonStr;
  }
};

// Map AtlasProduct to the shape the component expects internally
interface ProductCardMapped {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number | null;
  images: string[];        // already an array from Atlas
  rating: number;
  reviewCount: number;
  gender: string;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  category?: {
    name: string;
    slug: string;
  };
}

interface ProductCardProps {
  product: AtlasProduct | ProductCardMapped;
}

/** Normalise an AtlasProduct into the flat shape used by the card UI */
function mapProduct(p: AtlasProduct | ProductCardMapped): ProductCardMapped {
  // If it already looks mapped (images is already an array and priceEur doesn't exist)
  if ('priceEur' in p) {
    const ap = p as AtlasProduct;
    const tags = ap.metadata?.tags ?? [];
    return {
      id: ap.id,
      name: ap.name,
      slug: ap.slug,
      price: ap.priceEur,
      compareAtPrice: ap.compareAtPrice ?? null,
      images: ap.images ?? [],
      rating: ap.metadata?.rating ?? 0,
      reviewCount: ap.metadata?.reviewCount ?? 0,
      gender: ap.gender ?? 'unisex',
      featured: ap.metadata?.featured ?? tags.includes('destaque'),
      bestSeller: ap.metadata?.bestSeller ?? tags.includes('best-seller'),
      newArrival: ap.metadata?.newArrival ?? tags.includes('new-arrival'),
      category: ap.category
        ? { name: ap.category, slug: ap.category }
        : undefined,
    };
  }

  // Already mapped — but ensure images is always an array
  const mp = p as ProductCardMapped;
  return {
    ...mp,
    images: Array.isArray(mp.images) ? mp.images : [],
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { language, navigateTo, openCart, addToCart } = useStore();
  const t = getTranslation(language);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);

  const p = mapProduct(product);

  const mainImage = p.images[0] || '';
  const displayName = getLocalizedText(p.name, language);
  const discount = p.compareAtPrice
    ? calculateDiscount(p.price, p.compareAtPrice)
    : 0;

  const handleClick = () => {
    navigateTo({ page: 'product-detail', productSlug: p.slug });
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      productId: p.id,
      name: p.name,
      slug: p.slug,
      price: p.price,
      compareAtPrice: p.compareAtPrice ?? undefined,
      image: mainImage,
      quantity: 1,
    });
    openCart();
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer rounded-xl border border-neutral-100 bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-neutral-200 hover:-translate-y-0.5"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-neutral-50">
        {mainImage && !imageError ? (
          <img
            src={mainImage}
            alt={displayName}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-neutral-100">
            <span className="text-neutral-400 text-sm">No Image</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {discount > 0 && (
            <Badge className="bg-red-500 text-white border-0 text-[10px] px-1.5 py-0">
              -{discount}%
            </Badge>
          )}
          {p.newArrival && (
            <Badge className="bg-amber-700 text-white border-0 text-[10px] px-1.5 py-0">
              New
            </Badge>
          )}
          {p.bestSeller && (
            <Badge className="bg-neutral-900 text-white border-0 text-[10px] px-1.5 py-0">
              Best Seller
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 rounded-full bg-white/80 p-1.5 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-white hover:scale-110"
          aria-label="Add to wishlist"
        >
          <Heart
            className={`size-4 ${
              isWishlisted ? 'fill-red-500 text-red-500' : 'text-neutral-600'
            }`}
          />
        </button>

        {/* Quick Add Button */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-2 left-2 right-2 rounded-lg bg-white/90 py-2 text-xs font-medium text-neutral-900 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-white"
        >
          {t('addToCart')}
        </button>
      </div>

      {/* Info */}
      <div className="p-3 space-y-1">
        {/* Category */}
        {p.category && (
          <p className="text-[10px] uppercase tracking-wider text-neutral-400">
            {getLocalizedText(p.category.name, language)}
          </p>
        )}

        {/* Name */}
        <h3 className="text-sm font-medium text-neutral-900 line-clamp-2 leading-snug min-h-[2.5rem]">
          {displayName}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`size-3 ${
                  star <= Math.round(p.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-neutral-200 text-neutral-200'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] text-neutral-400">({p.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-neutral-900">
            {formatPrice(p.price, language)}
          </span>
          {p.compareAtPrice && p.compareAtPrice > p.price && (
            <span className="text-xs text-neutral-400 line-through">
              {formatPrice(p.compareAtPrice, language)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
