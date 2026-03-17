# Custom Clothing Shop

E-shop pro custom oblečení s možností tisku a výšivek. Next.js aplikace s integrací Supabase, Stripe, Clothes2Order a Shopify.

## Požadavky

- Node.js 18+
- pnpm (doporučeno) nebo npm

## Instalace

```bash
# Instalace závislostí
pnpm install

# Zkopírovat env soubor a vyplnit hodnoty
cp .env.example .env.local
```

## Konfigurace

Vyplň všechny proměnné v `.env.local` podle `.env.example`. Potřebuješ:

- **Supabase** – URL a klíče z Supabase projektu
- **Stripe** – API klíče pro platby
- **Clothes2Order** – API klíč pro objednávky
- **Shopify** (volitelné) – pro integraci s obchodem
- **Resend** (volitelné) – pro odesílání emailů

## Spuštění

```bash
# Vývojový server
pnpm dev

# Production build
pnpm build
pnpm start
```

Aplikace běží na [http://localhost:3000](http://localhost:3000).

## Deploy na Vercel

1. **Environment variables** – v projektu Vercel nastav všechny proměnné z `.env.example`:
   - **Supabase** – `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Stripe** – `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`
   - **Clothes2Order** – `CLOTHES2ORDER_API_KEY`, `C2O_ENABLED`, `C2O_TEST_MODE`
   - **C2O Stock Feed** – `C2O_STOCK_FEED_URL`, `C2O_STOCK_FEED_PID` (pro cron sync skladu)
   - **C2O Products Feed** – `C2O_PRODUCTS_FEED_URL`, `C2O_PRODUCTS_FEED_PID`, `C2O_PRODUCTS_FEED_KEY` (produkty, pozice, customizace pro editor)
   - **C2O Pricing** – `C2O_PRICING_FEED_URL`, `C2O_PRICING_FEED_PID`, `C2O_PRICING_FEED_KEY`
   - **CRON_SECRET** – pro zabezpečení endpointu `/api/cron/sync-stock` (Bearer token v hlavičce `Authorization`)

2. **Cron sync skladu** – Vercel cron je v `vercel.json` (každou hodinu). Nastav `CRON_SECRET` a ověř, že Supabase má tabulku `c2o_sku_stock` (migrace v `supabase/migrations/`).

3. **Produkty C2O** – Na Vercelu stačí nastavit `C2O_PRODUCTS_FEED_*` env proměnné; feed se stáhne z C2O API. Pro lokální vývoj lze použít fallback na `products (1).csv` (není v repu).

## Struktura projektu

- `app/` – Next.js App Router stránky a layouty
- `components/` – React komponenty
- `content/` – datové soubory (produkty, ceníky)
- `lib/` – utility a API klienty
- `supabase/` – Supabase migrace a konfigurace
