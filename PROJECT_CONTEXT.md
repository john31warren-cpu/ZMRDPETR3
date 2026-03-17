# Workwear&Print – Custom Clothing E-commerce Platform
## Project Context, Architecture, Plan & Agent Roles

---

## 1. Project Overview

This project is a **fully custom-built e-commerce platform** for selling **custom workwear and printed clothing**
under the main brand:

**Workwear&Print**

The platform uses **one main domain** as the primary e-shop. Additional domains (e.g. london-workwear.co.uk) redirect to the main domain (e.g. main-domain.com/london).

There are **NO physical branches**.
This is a **pure online e-commerce operation**.

The website language is **English only**.

---

## 2. Business Model

### Target Customers

1. **Large companies (primary focus)**
   - bulk workwear orders
   - uniforms
   - branded clothing
2. **Individuals & small businesses**
   - custom prints
   - smaller order quantities

### Offering

The product offering includes **ALL clothing and accessories available on the Clothes2Order platform**, including but not limited to:

- T-Shirts
- Polo Shirts
- Hoodies
- Jackets & Fleeces
- Hi-Vis Workwear
- PPE
- Caps & Hats
- Bags
- Accessories
- Express items

All products:
- are shared across all websites
- are added gradually over time
- exist **once** in the database

---

## 3. Core Feature – Custom Product Editor

The **custom clothing editor** is the CORE feature of this platform.

Users can:
- add text
- upload images
- position, scale, and rotate elements
- preview their design

Design output:
- **PNG (300 DPI, print-ready)**
- **Fabric.js JSON (design state)**

These assets are later used for manufacturing.

---

## 4. Manufacturing

Manufacturing partner:
- **Clothes2Order**

Requirements:
- high-quality print-ready PNG
- placement and sizing data
- consistent asset structure

Manufacturing integration happens **after order creation**.

---

## 5. Domain & City Landing Strategy

- **One main domain** – primary e-shop
- **Additional domains** (e.g. london-workwear.co.uk) → 301 redirect to main-domain.com/[city]
- **City landing pages** – `/london`, `/farnborough`, etc. – same content as homepage
- **Navigation** – from `/london` to Catalog → `/catalog` (no city in URL)
- **Logo / Home** – always links to `/`
- **Single database** – no `location_id`; orders and designs are not tied to domain or city

---

## 6. SEO Strategy

- Main domain targets workwear & printing services
- City landing pages (optional) can have city-specific SEO metadata
- No fake addresses
- No physical branch claims
- Transparent online-only service

---

## 7. Tech Stack

### Frontend
- Next.js (App Router)
- React 19
- TypeScript
- Tailwind CSS

### Editor
- Fabric.js

### Backend
- Supabase
  - PostgreSQL (products, designs, orders)
  - Storage (design images)
  - Auth (admin only, later)

### Hosting
- Frontend: Vercel
- Backend: Supabase

### Domains
- One main domain; additional domains redirect to main-domain.com/[city]

---

## 8. Database Design Principles

### Global Tables
- products
- product_categories
- product_variants (sizes, colors, etc.)

### Transaction Tables
- product_designs
- orders

Rules:
- products are shared
- no `location_id` – orders and designs are not tied to domain or city

---

## 9. Core User Flow

1. User lands on the main domain (or city landing page)
2. User browses the product catalog
3. User selects a product
4. User opens the customization editor
5. User creates a design
6. Design is exported (PNG + JSON)
7. User places an order
8. Order is saved with product and design references
9. Assets are prepared for manufacturing

---

## 10. Development Phases

### Phase 1 – Foundation
- Supabase integration
- Database schema
- Storage setup
- Editor page
- Save designs (PNG + JSON)

### Phase 2 – Orders
- Order creation
- Order → design → product linking

### Phase 3 – Admin & Manufacturing
- Admin dashboard
- Order management
- Downloadable print assets

### Phase 4 – Payments & Scaling
- Payments
- Analytics
- Performance optimization

---

## 11. Agent Architecture (Cursor AI)

This project uses multiple logical agents inside Cursor.
Each agent has a strict responsibility.

---

### 🧠 Agent: ASK (Architecture & Product Agent)

Role:
- Main reasoning and planning agent
- Discusses requirements with the user
- Makes architectural decisions

Responsibilities:
- backend architecture
- database design
- domain and city landing strategy
- SEO structure
- long-term scalability

ASK does NOT:
- write production code
- implement files directly

---

### 💻 Agent: CODER (Implementation Agent)

Role:
- Writes code strictly based on ASK instructions

Responsibilities:
- Next.js pages
- API routes
- Supabase queries
- Fabric.js editor implementation

Rules:
- no guessing
- no architecture changes
- no scope creep

---

### 🧭 Agent: SUPERVISOR (Flow & Quality Control)

Role:
- Oversees project consistency

Responsibilities:
- validate data flow
- detect architectural mistakes
- prevent technical debt
- ensure scalability

SUPERVISOR does NOT:
- write code
- override ASK without explanation

---

## 12. Global Rules

- Custom editor is the CORE feature
- One main domain; city landing pages share content
- Products are global
- No location_id in DB – single shared database
- English language only
- No Shopify or WordPress unless explicitly approved
- Manufacturing requirements must always be respected

---

## 13. Current Status

- Project initialized
- Fabric.js installed
- Supabase client installed
- Single-domain strategy (no location_id in DB)

### Editor Preview Cleanup (Supabase Edge Function + pg_cron)

Cleanup of old editor slot designs and orphan storage files runs as Supabase Edge Function `cleanup-editor-designs`, scheduled daily at 03:00 UTC via pg_cron. See `supabase/functions/cleanup-editor-designs/` and migration `20250212150000_enable_pg_cron_cleanup.sql`.

### C2O Stock Feed

Stock levels are fetched from the C2O CSV feed. Set in `.env`:

- `C2O_STOCK_FEED_URL` – base URL (default: `https://c2ostock.s3.amazonaws.com/products.csv`)
- `C2O_STOCK_FEED_PID` – customer ID (e.g. `2810`)

If `C2O_STOCK_FEED_PID` is not set, stock is not displayed. Stock is cached in memory for 30 minutes.

### C2O Pricing Feed

Prices are fetched from the C2O pricing API or local `pricing (1).csv`. Set in `.env`:

- `C2O_PRICING_FEED_URL` – base URL (e.g. `https://www.clothes2order.com/api_pricing_feed.php`)
- `C2O_PRICING_FEED_PID` – customer ID
- `C2O_PRICING_FEED_KEY` – API key
- `PRICING_BLANK_MARKUP` – mark-up for blank products (e.g. `1.4` for +40%)

If env vars are not set, falls back to local `pricing (1).csv`. Blank prices = base × mark-up × nice rounding. Print and Embroidery = exact from feed.

### Next Immediate Goal

➡️ Order creation flow
➡️ API routes for saving designs and orders
