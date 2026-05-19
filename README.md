# LUXORA — Headless Storefront

> **Elegância Atemporal** · Relógios, Joalharia & Acessórios de Luxo para Toda a Europa

<p align="center">
  <img src="public/images/banners/hero.png" alt="LUXORA Hero Banner" width="100%" />
</p>

---

## 📋 Índice

- [Arquitectura](#-arquitectura)
- [Stack Tecnológica](#-stack-tecnológica)
- [Integração Atlas Core Banking](#-integração-atlas-core-banking)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Instalação & Setup](#-instalação--setup)
- [API do Atlas Core — Endpoints](#-api-do-atlas-core--endpoints)
- [Fluxo de Checkout](#-fluxo-de-checkout)
- [Webhooks](#-webhooks)
- [Multilíngue (i18n)](#-multilíngue-i18n)
- [Carrinho de Compras](#-carrinho-de-compras)
- [Componentes](#-componentes)
- [Deployment](#-deployment)
- [Segurança & PCI-DSS](#-segurança--pci-dss)
- [Licença](#-licença)

---

## 🏗 Arquitectura

A LUXORA é um **Storefront Headless** — a apresentação (frontend) está completamente desacoplada da lógica de negócio (backend).

```
┌──────────────────────────────────────────────────────────┐
│                    LUXORA STOREFRONT                      │
│                  (Next.js 16 - App Router)                │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ Homepage │  │ Produtos │  │ Checkout │  │  Ordens  │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘ │
│       │              │              │              │       │
│  ┌────▼──────────────▼──────────────▼──────────────▼────┐ │
│  │              Atlas API Client (src/lib/atlas.ts)      │ │
│  └────────────────────────┬─────────────────────────────┘ │
│                           │                                │
└───────────────────────────┼────────────────────────────────┘
                            │ HTTPS
                            ▼
┌──────────────────────────────────────────────────────────┐
│                  ATLAS CORE BANKING API                   │
│              api.atlasglobal.digital/api/v1               │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ Produtos │  │ Checkout │  │  Ordens  │  │ Webhooks │ │
│  │ & Stock  │  │ & Pagtos │  │  Status  │  │ Callback │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
└──────────────────────────────────────────────────────────┘
```

### Princípios

| Princípio | Implementação |
|-----------|---------------|
| **Headless** | Sem base de dados local para produtos/stock/encomendas |
| **PCI-DSS Compliant** | Pagamentos processados fora do storefront (Atlas Hosted Checkout) |
| **Multi-tenant** | Configurado via `NEXT_PUBLIC_STORE_SLUG` |
| **Serverless-ready** | Compatível com Vercel, Netlify, Cloudflare |
| **Graceful Degradation** | UI funcional mesmo quando a API está offline |

---

## 💻 Stack Tecnológica

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| **Next.js** | 16 | Framework React com App Router |
| **TypeScript** | 5 | Tipagem estática |
| **Tailwind CSS** | 4 | Styling utility-first |
| **shadcn/ui** | Latest | Componentes UI premium |
| **Zustand** | 5 | Estado do cliente (carrinho, navegação, i18n) |
| **Framer Motion** | 12 | Animações e transições |
| **Lucide React** | Latest | Iconografia |
| **React Hook Form + Zod** | Latest | Validação de formulários |
| **next-themes** | Latest | Suporte dark/light mode |

---

## 🔗 Integração Atlas Core Banking

O storefront comunica **exclusivamente** com a API do Atlas Core Banking para:

### Catálogo de Produtos
- `GET /products` — Lista produtos com filtros (categoria, tag, género, pesquisa)
- `GET /products/:slug` — Detalhe de produto individual
- `GET /categories` — Lista de categorias com contagem de produtos

### Checkout & Pagamentos
- `POST /checkout/session` — Cria sessão de pagamento hospedada (CaaS)
- Redirecionamento para `checkoutUrl` fornecido pelo Atlas
- Sem processamento de cartões no storefront (PCI-DSS compliant)

### Encomendas
- `GET /orders/session/:sessionId` — Consulta estado da encomenda
- Webhooks assíncronos para atualizações de estado

### Headers Obrigatórios

```
X-Store-Slug: {NEXT_PUBLIC_STORE_SLUG}
Authorization: Bearer {NEXT_PUBLIC_ATLAS_PUBLIC_KEY}
Content-Type: application/json
```

---

## 📁 Estrutura do Projeto

```
luxora/
├── prisma/                      # Schema (newsletter apenas)
│   └── schema.prisma
├── public/
│   └── images/
│       ├── banners/             # Hero banners
│       ├── categories/          # Imagens de categorias
│       └── products/            # Imagens de produtos
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── checkout/
│   │   │   │   └── route.ts    # POST → Atlas checkout session
│   │   │   ├── newsletter/
│   │   │   │   └── route.ts    # POST → Newsletter subscription
│   │   │   └── webhooks/
│   │   │       └── atlas/
│   │   │           └── route.ts # POST → Atlas webhook receiver
│   │   ├── globals.css
│   │   ├── layout.tsx           # Root layout + metadata
│   │   └── page.tsx             # SPA router (single / route)
│   ├── components/
│   │   ├── store/
│   │   │   ├── Header.tsx       # Navegação principal + idiomas + carrinho
│   │   │   ├── Footer.tsx       # Newsletter + links institucionais
│   │   │   ├── HomePage.tsx     # Hero + destaque + categorias + best sellers
│   │   │   ├── ProductCard.tsx  # Card de produto reutilizável
│   │   │   ├── ProductListPage.tsx   # Listagem com filtros
│   │   │   ├── ProductDetailPage.tsx # Detalhe + relacionados
│   │   │   ├── CartDrawer.tsx   # Carrinho lateral
│   │   │   ├── CheckoutPage.tsx # Formulário de envio + redirect Atlas
│   │   │   ├── OrderSuccessPage.tsx  # Confirmação de encomenda
│   │   │   ├── AboutPage.tsx
│   │   │   ├── ContactPage.tsx
│   │   │   ├── TermsPage.tsx
│   │   │   ├── PrivacyPage.tsx
│   │   │   ├── ReturnsPage.tsx
│   │   │   └── FAQPage.tsx
│   │   └── ui/                  # shadcn/ui components
│   ├── lib/
│   │   ├── atlas.ts             # ⭐ Atlas Core Banking API Client
│   │   ├── i18n.ts              # Sistema multilíngue (PT/EN/ES/FR)
│   │   ├── store.ts             # Zustand store (carrinho, navegação, filtros)
│   │   ├── currencies.ts        # Formatação EUR por localização
│   │   ├── db.ts                # Prisma client (newsletter apenas)
│   │   └── utils.ts             # Utility functions
│   └── hooks/
│       ├── use-mobile.ts
│       └── use-toast.ts
├── .env                         # Variáveis de ambiente
├── Caddyfile                    # Gateway configuration
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🔑 Variáveis de Ambiente

```env
# ─── Atlas Core Banking (OBRIGATÓRIO) ──────────────────────
NEXT_PUBLIC_STORE_SLUG=luxora
NEXT_PUBLIC_API_URL=https://api.atlasglobal.digital/api/v1
NEXT_PUBLIC_ATLAS_PUBLIC_KEY=apk_live_luxora_public_key

# ─── Opcional ─────────────────────────────────────────────
NEXT_PUBLIC_BASE_URL=https://luxora.eu     # URL pública (para checkout redirect)
DATABASE_URL=file:./db/custom.db           # Apenas para newsletter
```

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| `NEXT_PUBLIC_STORE_SLUG` | ✅ | Identificador do tenant/loja no Atlas |
| `NEXT_PUBLIC_API_URL` | ✅ | URL base da API do Atlas Core |
| `NEXT_PUBLIC_ATLAS_PUBLIC_KEY` | ✅ | Chave pública para autenticação |
| `NEXT_PUBLIC_BASE_URL` | ❌ | URL pública do storefront (para checkout) |
| `DATABASE_URL` | ❌ | Apenas para newsletter local |

---

## 🚀 Instalação & Setup

### Pré-requisitos
- Node.js 18+ ou Bun
- npm, yarn ou bun

### Quick Start

```bash
# 1. Clonar o repositório
git clone https://github.com/nexflowx-hub/luxora.git
cd luxora

# 2. Instalar dependências
bun install

# 3. Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com as credenciais do Atlas

# 4. Iniciar em desenvolvimento
bun run dev

# 5. Abrir no browser
# → http://localhost:3000
```

### Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `bun run dev` | Servidor de desenvolvimento (porta 3000) |
| `bun run build` | Build de produção |
| `bun run start` | Servidor de produção |
| `bun run lint` | Verificação ESLint |
| `bun run db:push` | Sincronizar schema Prisma |
| `bun run db:seed` | Popular base de dados (newsletter) |

---

## 🌐 API do Atlas Core — Endpoints

### GET /products

Lista produtos com filtros opcionais.

```
GET https://api.atlasglobal.digital/api/v1/products
    ?category=relogios-homem
    &tag=destaque
    &gender=men
    &search=chronograph
    &sort=price-asc
    &page=1
    &limit=12
```

**Resposta:**
```json
{
  "products": [
    {
      "id": "prod_abc123",
      "name": "Chronograph Classic",
      "slug": "chronograph-classic",
      "description": "Relógio cronógrafo com pulseira de aço...",
      "priceEur": 89.99,
      "compareAtPrice": 129.99,
      "images": ["/images/products/watch-men-1.png"],
      "category": "relogios-homem",
      "gender": "men",
      "metadata": {
        "tags": ["destaque", "best-seller"],
        "material": "Stainless Steel",
        "colors": ["Silver", "Gold", "Black"],
        "sizes": null,
        "sku": "LX-MW-001",
        "stock": 100,
        "rating": 4.7,
        "reviewCount": 234
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 41,
    "totalPages": 4
  }
}
```

### GET /products/:slug

Detalhe de um produto individual.

**Resposta:** Objecto `AtlasProduct` individual.

### GET /categories

Lista todas as categorias com contagem de produtos.

**Resposta:**
```json
{
  "categories": [
    {
      "id": "cat_abc",
      "name": "Relógios Homem",
      "slug": "relogios-homem",
      "description": "Relógios elegantes para homem",
      "image": "/images/categories/men-watches.png",
      "icon": "Watch",
      "metadata": { "order": 0 }
    }
  ]
}
```

### POST /checkout/session

Cria uma sessão de pagamento no Atlas Core.

**Request:**
```json
{
  "storeSlug": "luxora",
  "items": [
    { "productId": "prod_abc123", "quantity": 1 },
    { "productId": "prod_def456", "quantity": 2 }
  ],
  "successUrl": "https://luxora.eu/order/success?session_id={CHECKOUT_SESSION_ID}",
  "cancelUrl": "https://luxora.eu/cart",
  "customerEmail": "joao@email.com",
  "customerName": "João Silva"
}
```

**Resposta:**
```json
{
  "checkoutUrl": "https://pay.atlasglobal.digital/c/cs_abc123def456",
  "sessionId": "cs_abc123def456"
}
```

> **Ação:** Redirecionar imediatamente o utilizador para `checkoutUrl`.

---

## 💳 Fluxo de Checkout

```
┌──────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────┐
│ Utilizador│───▶│   Carrinho   │───▶│  Formulário  │───▶│ Checkout │
│ (Navega)  │    │  (Zustand)   │    │    Envio     │    │   API    │
└──────────┘    └──────────────┘    └──────────────┘    └────┬─────┘
                                                               │
                                                               ▼
                                                     ┌─────────────────┐
                                                     │  Atlas Core API  │
                                                     │  POST /checkout  │
                                                     │    /session      │
                                                     └────────┬────────┘
                                                              │
                                                              ▼
                                                     ┌─────────────────┐
                                                     │  checkoutUrl     │
                                                     │  (Hosted CaaS)   │
                                                     └────────┬────────┘
                                                              │
                                              ┌───────────────┼───────────────┐
                                              ▼                               ▼
                                     ┌──────────────┐               ┌──────────────┐
                                     │   Sucesso ✅  │               │  Cancelado ❌ │
                                     │  /order/     │               │   /cart      │
                                     │  success?    │               │              │
                                     │  session_id= │               └──────────────┘
                                     └──────┬───────┘
                                            │
                                            ▼
                                   ┌──────────────────┐
                                   │ Atlas Webhook     │
                                   │ payment.success   │
                                   │ → Atualizar ordem │
                                   └──────────────────┘
```

### Implementação no Frontend

1. **Carrinho** gerido no estado local (Zustand) — sem backend
2. **Formulário de envio** recolhe dados do cliente
3. **POST `/api/checkout`** envia items para o BFF server-side
4. **BFF** chama `atlasApi.createCheckoutSession()` com credenciais seguras
5. **Atlas** devolve `checkoutUrl`
6. **Frontend** redireciona: `window.location.href = checkoutUrl`
7. **Utilizador** paga na página hospedada do Atlas (PCI-DSS compliant)
8. **Atlas** redireciona de volta para `/order/success?session_id=xxx`
9. **Atlas** envia webhook para `/api/webhooks/atlas` (confirmação assíncrona)

---

## 🔔 Webhooks

### Endpoint

```
POST https://luxora.eu/api/webhooks/atlas
```

### Payload Esperado

```json
{
  "event": "payment.success",
  "orderId": "ord_abc123",
  "amountPaid": 89.99,
  "currency": "EUR",
  "sessionId": "cs_abc123def456"
}
```

### Eventos Suportados

| Evento | Descrição | Acção Recomendada |
|--------|-----------|-------------------|
| `payment.success` | Pagamento confirmado | Atualizar ordem → 'paid', enviar email |
| `payment.failed` | Pagamento falhou | Atualizar ordem → 'cancelled', notificar |
| `order.shipped` | Encomenda enviada | Atualizar ordem → 'shipped', email tracking |
| `order.delivered` | Encomenda entregue | Atualizar ordem → 'delivered', pedir review |

### Segurança

- Verificação de assinatura via `X-Atlas-Signature` header
- Sempre retorna `200 OK` imediatamente (webhooks devem responder rápido)
- Processamento assíncrono do payload

---

## 🌍 Multilíngue (i18n)

O storefront suporta **4 idiomas** com deteção automática:

| Idioma | Flag | Código | Formato Moeda |
|--------|------|--------|---------------|
| Português | 🇵🇹 | `pt` | €29,99 |
| English | 🇬🇧 | `en` | €29.99 |
| Español | 🇪🇸 | `es` | €29,99 |
| Français | 🇫🇷 | `fr` | €29,99 |

### Implementação

- Traduções em `src/lib/i18n.ts` — 90+ chaves por idioma
- Selector de idioma no Header e Footer
- Persistência via localStorage (Zustand)
- Formatação de moeda via `Intl.NumberFormat` com locale adequado

### Estrutura de Traduções

```typescript
// As chaves cobrem:
- Navegação (home, shop, newArrivals, bestSellers, sale, about, contact, cart, checkout)
- Categorias (mensWatches, womensWatches, jewelry, bags, shoes, hats, accessories)
- Produto (addToCart, buyNow, outOfStock, freeShipping, description, specifications)
- Carrinho (yourCart, emptyCart, subtotal, shipping, total, proceedToCheckout)
- Checkout (contactInfo, shippingAddress, paymentMethod, placeOrder, orderConfirmed)
- Rodapé (companyInfo, customerService, shippingPolicy, returnsPolicy, privacyPolicy)
- Institucional (aboutTitle, contactTitle, termsTitle, privacyTitle, returnsTitle, faqTitle)
- Filtros (sortBy, priceLowHigh, priceHighLow, newest, rating, filterBy, clearFilters)
```

---

## 🛒 Carrinho de Compras

O carrinho é **100% client-side** (Zustand + localStorage):

```typescript
interface CartItemState {
  id: string;
  productId: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  quantity: number;
  color?: string;
  size?: string;
}
```

### Funcionalidades

- ✅ Adicionar ao carrinho (com deduplicação por produto+cor+tamanho)
- ✅ Remover item
- ✅ Atualizar quantidade
- ✅ Limpar carrinho
- ✅ Persistência em localStorage
- ✅ Drawer lateral com resumo
- ✅ Envio grátis acima de €50
- ✅ Cálculo automático de subtotal/total

### Importante

> O carrinho **não** é sincronizado com o Atlas Core. É um estado local.
> Os items do carrinho são enviados para o Atlas apenas no momento do checkout.

---

## 🧩 Componentes

### Layout

| Componente | Ficheiro | Descrição |
|------------|----------|-----------|
| Header | `Header.tsx` | Nav sticky + idiomas + pesquisa + carrinho + menu mobile |
| Footer | `Footer.tsx` | Newsletter + links institucionais + pagamentos + idiomas |
| CartDrawer | `CartDrawer.tsx` | Carrinho lateral (Sheet) com gestão de quantidades |

### Páginas (SPA Router)

| Página | Componente | Rota |
|--------|------------|------|
| Homepage | `HomePage.tsx` | `home` |
| Produtos | `ProductListPage.tsx` | `products` |
| Detalhe | `ProductDetailPage.tsx` | `product-detail` |
| Checkout | `CheckoutPage.tsx` | `checkout` |
| Confirmação | `OrderSuccessPage.tsx` | `order-success` |
| Sobre Nós | `AboutPage.tsx` | `about` |
| Contacto | `ContactPage.tsx` | `contact` |
| Termos | `TermsPage.tsx` | `terms` |
| Privacidade | `PrivacyPage.tsx` | `privacy` |
| Devoluções | `ReturnsPage.tsx` | `returns` |
| FAQ | `FAQPage.tsx` | `faq` |

### Produto

| Componente | Descrição |
|------------|-----------|
| `ProductCard.tsx` | Card reutilizável com badges, rating, quick add, wishlist |

---

## 🚢 Deployment

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Variáveis de Ambiente no Vercel

Configurar no Dashboard:
- `NEXT_PUBLIC_STORE_SLUG`
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_ATLAS_PUBLIC_KEY`
- `NEXT_PUBLIC_BASE_URL`

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Configuração do Webhook no Atlas

Após o deploy, registar o endpoint de webhook no Atlas Core Banking:

```
URL: https://luxora.eu/api/webhooks/atlas
Método: POST
Eventos: payment.success, payment.failed, order.shipped, order.delivered
```

---

## 🔒 Segurança & PCI-DSS

| Aspecto | Implementação |
|---------|---------------|
| **Processamento de pagamentos** | 100% via Atlas Hosted Checkout (CaaS) |
| **Dados de cartão** | Nunca tocam no storefront |
| **Chaves públicas** | `NEXT_PUBLIC_ATLAS_PUBLIC_KEY` — seguro para client-side |
| **Chaves secretas** | Nunca expostas no frontend |
| **Webhook signature** | Verificação via `X-Atlas-Signature` |
| **X-Store-Slug** | Header obrigatório em todas as chamadas |
| **CORS** | Configurado no gateway (Caddy) |
| **HTTPS** | Obrigatório em produção |

### Fluxo PCI-DSS Compliant

```
Storefront (LUXORA)         Atlas Core Banking
     │                              │
     │  1. Criar sessão checkout    │
     │─────────────────────────────▶│
     │                              │
     │  2. checkoutUrl (hosted)     │
     │◀─────────────────────────────│
     │                              │
     │  3. Redirect utilizador      │
     │─────────────────────────────▶│  ← Pagamento acontece AQUI
     │                              │     (fora do storefront)
     │  4. Redirect de volta        │
     │◀─────────────────────────────│
     │                              │
     │  5. Webhook confirmação      │
     │◀─────────────────────────────│
```

---

## 📊 Metadata Tags (Atlas Products)

O storefront usa `metadata.tags` dos produtos Atlas para filtrar a apresentação:

| Tag | Uso no Storefront |
|-----|-------------------|
| `destaque` | Carrossel principal da Homepage |
| `best-seller` | Secção "Mais Vendidos" |
| `new-arrival` | Secção "Novidades" |
| `sale` | Secção "Promoções" |

---

## 🧪 Testar o Webhook Localmente

```bash
curl -X POST http://localhost:3000/api/webhooks/atlas \
  -H "Content-Type: application/json" \
  -H "X-Atlas-Signature: test_signature" \
  -d '{
    "event": "payment.success",
    "orderId": "ord_test_123",
    "amountPaid": 89.99,
    "currency": "EUR",
    "sessionId": "cs_test_abc"
  }'
```

---

## 📝 Notas de Desenvolvimento

- **SPA Router**: Toda a navegação acontece no client-side via Zustand. A URL é atualizada com hash para permitir bookmarking.
- **Lazy Loading**: Todas as páginas são carregadas com `React.lazy()` + `Suspense` para otimizar o bundle.
- **Animações**: Framer Motion para transições de página e animações on-scroll.
- **Responsivo**: Mobile-first com breakpoints Tailwind (`sm:`, `md:`, `lg:`, `xl:`).
- **Graceful Degradation**: Se a API Atlas estiver offline, os componentes mostram estados vazios em vez de crashar.

---

## 📄 Licença

© 2024 LUXORA. Todos os direitos reservados.
Desenvolvido por [NexFlowX](https://github.com/nexflowx-hub).
