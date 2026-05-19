// ─── Atlas Core Banking API Client ─────────────────────────────────────────
//
// This is the ONLY way the LUXORA storefront communicates with the backend
// for products, checkout, and orders.
// ────────────────────────────────────────────────────────────────────────────

// ─── Types ─────────────────────────────────────────────────────────────────

export interface AtlasProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  priceEur: number;
  compareAtPrice?: number;
  images: string[];
  category?: string;
  gender?: 'men' | 'women' | 'unisex';
  metadata: {
    tags?: string[];
    material?: string;
    colors?: string[];
    sizes?: string[];
    sku?: string;
    stock?: number;
    rating?: number;
    reviewCount?: number;
    featured?: boolean;
    bestSeller?: boolean;
    newArrival?: boolean;
    [key: string]: unknown;
  };
}

export interface AtlasCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  metadata?: {
    order?: number;
    [key: string]: unknown;
  };
}

export interface CheckoutItem {
  productId: string;
  quantity: number;
}

export interface CheckoutSessionRequest {
  storeSlug: string;
  items: CheckoutItem[];
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
  customerName?: string;
  metadata?: Record<string, string>;
}

export interface CheckoutSessionResponse {
  checkoutUrl: string;
  sessionId: string;
}

export interface AtlasWebhookPayload {
  event: 'payment.success' | 'payment.failed' | 'order.shipped' | 'order.delivered';
  orderId: string;
  amountPaid?: number;
  currency?: string;
  sessionId?: string;
  metadata?: Record<string, unknown>;
}

export interface AtlasProductsResponse {
  products: AtlasProduct[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AtlasCategoriesResponse {
  categories: AtlasCategory[];
}

export interface AtlasOrderResponse {
  id: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  amount: number;
  currency: string;
  items: Array<{ productId: string; name: string; quantity: number; price: number }>;
  createdAt: string;
  updatedAt: string;
}

// ─── API Client ────────────────────────────────────────────────────────────

const REQUEST_TIMEOUT = 10_000; // 10 seconds

class AtlasAPI {
  private storeSlug: string;
  private baseUrl: string;
  private publicKey: string;

  constructor() {
    this.storeSlug = process.env.NEXT_PUBLIC_STORE_SLUG ?? 'luxora';
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.atlasglobal.digital/api/v1';
    this.publicKey = process.env.NEXT_PUBLIC_ATLAS_PUBLIC_KEY ?? '';
  }

  // ─── Common headers ──────────────────────────────────────────────────

  private headers(): Record<string, string> {
    const h: Record<string, string> = {
      'X-Store-Slug': this.storeSlug,
      'Content-Type': 'application/json',
    };

    if (this.publicKey) {
      h['Authorization'] = `Bearer ${this.publicKey}`;
    }

    return h;
  }

  // ─── Fetch with timeout ─────────────────────────────────────────────

  private async fetchWithTimeout(
    url: string,
    options: RequestInit = {}
  ): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  // ─── Get all products with optional filters ──────────────────────────

  async getProducts(params?: {
    category?: string;
    tag?: string;
    search?: string;
    sort?: string;
    page?: number;
    limit?: number;
    gender?: string;
  }): Promise<AtlasProductsResponse> {
    try {
      const searchParams = new URLSearchParams();

      if (params?.category) searchParams.set('category', params.category);
      if (params?.tag) searchParams.set('tag', params.tag);
      if (params?.search) searchParams.set('search', params.search);
      if (params?.sort) searchParams.set('sort', params.sort);
      if (params?.page) searchParams.set('page', params.page.toString());
      if (params?.limit) searchParams.set('limit', params.limit.toString());
      if (params?.gender) searchParams.set('gender', params.gender);

      const qs = searchParams.toString();
      const url = `${this.baseUrl}/products${qs ? `?${qs}` : ''}`;

      const response = await this.fetchWithTimeout(url, {
        method: 'GET',
        headers: this.headers(),
      });

      if (!response.ok) {
        console.warn(`[AtlasAPI] getProducts returned ${response.status}`);
        return { products: [] };
      }

      return await response.json();
    } catch (error) {
      console.warn('[AtlasAPI] getProducts failed:', error instanceof Error ? error.message : error);
      return { products: [] };
    }
  }

  // ─── Get single product by slug ──────────────────────────────────────

  async getProductBySlug(slug: string): Promise<AtlasProduct | null> {
    try {
      const url = `${this.baseUrl}/products/${encodeURIComponent(slug)}`;

      const response = await this.fetchWithTimeout(url, {
        method: 'GET',
        headers: this.headers(),
      });

      if (!response.ok) {
        if (response.status === 404) return null;
        console.warn(`[AtlasAPI] getProductBySlug returned ${response.status}`);
        return null;
      }

      return await response.json();
    } catch (error) {
      console.warn('[AtlasAPI] getProductBySlug failed:', error instanceof Error ? error.message : error);
      return null;
    }
  }

  // ─── Get all categories ──────────────────────────────────────────────

  async getCategories(): Promise<AtlasCategoriesResponse> {
    try {
      const url = `${this.baseUrl}/categories`;

      const response = await this.fetchWithTimeout(url, {
        method: 'GET',
        headers: this.headers(),
      });

      if (!response.ok) {
        console.warn(`[AtlasAPI] getCategories returned ${response.status}`);
        return { categories: [] };
      }

      return await response.json();
    } catch (error) {
      console.warn('[AtlasAPI] getCategories failed:', error instanceof Error ? error.message : error);
      return { categories: [] };
    }
  }

  // ─── Create checkout session ─────────────────────────────────────────
  // IMPORTANT: This should ONLY be called from server-side code (API route).

  async createCheckoutSession(
    data: CheckoutSessionRequest
  ): Promise<CheckoutSessionResponse> {
    const url = `${this.baseUrl}/checkout/session`;

    const response = await this.fetchWithTimeout(url, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => '');
      throw new Error(
        `Atlas checkout session failed (${response.status}): ${text}`
      );
    }

    return await response.json();
  }

  // ─── Get order by session ID ─────────────────────────────────────────

  async getOrderBySessionId(
    sessionId: string
  ): Promise<AtlasOrderResponse | null> {
    try {
      const url = `${this.baseUrl}/orders/session/${encodeURIComponent(sessionId)}`;

      const response = await this.fetchWithTimeout(url, {
        method: 'GET',
        headers: this.headers(),
      });

      if (!response.ok) {
        if (response.status === 404) return null;
        console.warn(`[AtlasAPI] getOrderBySessionId returned ${response.status}`);
        return null;
      }

      return await response.json();
    } catch (error) {
      console.warn('[AtlasAPI] getOrderBySessionId failed:', error instanceof Error ? error.message : error);
      return null;
    }
  }

  // ─── Verify webhook signature ────────────────────────────────────────

  verifyWebhookSignature(payload: string, signature: string): boolean {
    // Placeholder: In production, verify HMAC-SHA256 signature using
    // a webhook secret stored in environment variables.
    // For now, return true if a signature is present.
    return !!signature;
  }
}

// ─── Singleton export ──────────────────────────────────────────────────────

export const atlasApi = new AtlasAPI();
