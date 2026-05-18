import type { Language } from './i18n';

// ─── Currency map ────────────────────────────────────────────────────────────

interface CurrencyInfo {
  code: string;
  symbol: string;
  locale: string;
}

export const currencyMap: Record<Language, CurrencyInfo> = {
  pt: { code: 'EUR', symbol: '€', locale: 'pt-PT' },
  es: { code: 'EUR', symbol: '€', locale: 'es-ES' },
  fr: { code: 'EUR', symbol: '€', locale: 'fr-FR' },
  en: { code: 'EUR', symbol: '€', locale: 'en-IE' },
};

// ─── Format price ────────────────────────────────────────────────────────────

/**
 * Format a price number according to the given language's locale.
 *
 * - PT/ES/FR → "€29,99" (comma as decimal separator)
 * - EN       → "€29.99" (dot as decimal separator)
 */
export function formatPrice(price: number, language: Language): string {
  const { locale, code } = currencyMap[language];

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  } catch {
    // Fallback: manual formatting
    const isEnglish = language === 'en';
    const formatted = price.toFixed(2);
    const decimalPart = isEnglish ? formatted : formatted.replace('.', ',');
    return `€${decimalPart}`;
  }
}

// ─── Calculate discount percentage ───────────────────────────────────────────

/**
 * Calculate the discount percentage between the current price
 * and the original (compare-at) price.
 *
 * Returns a whole number e.g. 25 for a 25% discount.
 */
export function calculateDiscount(price: number, compareAtPrice: number): number {
  if (compareAtPrice <= 0 || price >= compareAtPrice) return 0;
  const discount = ((compareAtPrice - price) / compareAtPrice) * 100;
  return Math.round(discount);
}
