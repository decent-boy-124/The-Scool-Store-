# The Schol Store – Where Fun Meets Learning!

A complete, production-ready, full‑stack kids toys & school supplies e‑commerce experience built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **Framer Motion**, and **Zustand**.

> **The Schol Store – Where Fun Meets Learning!** brings a joyful, modern, and blazing‑fast online shopping experience for kids toys, school bags, stationery, lunch boxes, clothing, shoes, and more.

---

## ✨ Features

### 🧸 Store Experience

- **Pixel‑perfect layout** inspired by the reference store (≈95% similar structure & UX, 100% original design & code)
- Fully responsive, **mobile‑first UI** with instant‑feeling navigation
- **Mega menu** (desktop) + **slide‑in accordion menu** (mobile)
- **Hero carousel** with:
  - 5 promotional slides (e.g. *“Back to School Sale – Up to 70% Off!”*)
  - Animated product promos and offers
  - Floating crayons, bouncing backpacks, and paper planes
- **Static catalog with 120+ products** (toys, school bags, stationery, lunch boxes, clothes, shoes, etc.)
- All images stored in `/public/assets/` and optimized with `next/image`

### 🎯 Mandatory Upgrades & UI Details

- Brand system:
  - Logo text: **“The Schol Store”**
  - Tagline: **“Where Fun Meets Learning!”**
  - Used consistently in: header, footer, document title, meta tags, OG tags, and favicon text
- Playful logo:
  - **“Schol”** in **Bungee**/**Luckiest Guy**
  - **“Store”** in a cute script
  - Colorful **pencil + star mascot** beside the text

### ⏱️ Ultra‑Unique Countdown Timers

Three fully animated countdown timer styles used in hero + flash sale sections (randomly rotated):

1. **Rocket Ship Countdown**
   - Numbers on rocket body
   - Launch animation with smoke & stars when reaching zero
2. **Cute Panda Gift Countdown**
   - Numbers on the gift ribbon
   - Panda opens gift with confetti explosion at zero
3. **School Bus Countdown**
   - Flipping number plates on the bus
   - Kids waving from windows

All countdowns are implemented with **Framer Motion** and respect `prefers-reduced-motion`.

### 🧒 Playful Animations (Accessibility‑Aware)

- Page load: **Happy panda/fox mascot** waves with “Welcome to The Schol Store!” and floating stars
- Product hover:
  - Card lifts with colorful shadow
  - Crayon scribble hover effect
- Add to cart:
  - Product thumbnail flies to cart icon with a rainbow trail
  - Optional “whoosh” sound effect (can be muted)
- Scroll animations:
  - Staggered, bouncy entrance animations using Framer Motion
- All motion gated by **reduced motion** preference and sensible defaults

### 🛍️ Product & Shopping Features

- Product cards:
  - **Starburst sale badge**
  - **Wishlist heart** with rainbow fill animation
  - Hover: image zoom + second image swap
  - **Quick view** modal with confetti entrance
  - “Add to Cart” button with hover bounce
- Product detail page:
  - Image gallery with thumbnail strip
  - Size / color selection
  - Reviews & rating breakdown
  - Related products
- Category page:
  - Filters (category, price range, age, type, etc.)
  - Sort options (price, popularity, newest, etc.)
- Cart:
  - Editable quantities
  - Subtotals, discounts, taxes (mock), grand total
- Wishlist:
  - Managed fully via **Zustand**
  - Move items to cart
- Search:
  - Full search page + header search input
  - Keyword highlight and empty‑state UI
- Checkout:
  - **Multi‑step flow** (Shipping → Payment → Review)
  - Inline validation
  - Order summary at each step

### 📄 Required Pages

All required pages are implemented in the **Next.js App Router**:

- `/` – **Home**
- `/category/[slug]` – **Category listing + filters**
- `/product/[slug]` – **Product detail page**
- `/cart` – **Cart**
- `/checkout` – **Multi‑step checkout**
- `/wishlist` – **Wishlist**
- `/search` – **Search results**
- `not-found.tsx` – **Custom 404**
  - Message: **“Oops! Lost in Schol Land!”** with cute illustration

### 🎨 Design System

- **Fonts**
  - Headings: `Bungee Shade` or `Luckiest Guy`
  - Subheadings / Buttons: `Comic Neue` or `Fredoka One`
  - Body: `Poppins` or `Nunito`
- **Color Palette**
  - Coral: `#FF6B6B`
  - Turquoise: `#4ECDC4`
  - Yellow: `#FFD93D`
  - Mint: `#95E1D3`
  - Pink: `#F38181`
  - Light green: `#A8E6CF`
  - Background: `#FFFCFE` or `#FFF8F8` (very light pink)
- Built with **Tailwind CSS** utility classes and **shadcn/ui** components for consistency

### ⚙️ Performance & SEO

- Built on **Next.js 14+ App Router**
- Static product data for **fast builds** and **predictable behavior**
- `next/image` for optimized images
- Code‑splitting and lazy loading for heavy sections
- Aimed for **99–100 Lighthouse scores** (Performance, Accessibility, Best Practices, SEO)
- Proper meta tags & Open Graph:
  - Title includes **“The Schol Store – Where Fun Meets Learning!”**
  - OG image and description tuned for social sharing

### 🧠 State Management

- **Zustand** stores for:
  - Cart state
  - Wishlist state
  - UI & global app state (modals, theme, countdown type, etc.)
- Persisted to `localStorage` for cart & wishlist

---

## 🧰 Tech Stack

- **Framework**: [Next.js 14+ (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI & Styling**:
  - [Tailwind CSS](https://tailwindcss.com/)
  - [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Images**: `next/image` with assets in `/public/assets/`
- **Data**: Static `products.json` with 120+ products

---

## 📁 Project Structure

> Paths are shown as they appear in the repository. Adjust if you’ve renamed any folders.

```bash
.
├── public
│   ├── assets
│   │   ├── products/          # Product images (cartoon + real kids products)
│   │   ├── banners/           # Hero banners, promos, sale images
│   │   ├── mascots/           # Panda, fox, pencil + star mascot, etc.
│   │   └── icons/             # UI icons, social icons
│   └── favicon.ico
│
├── src
│   ├── app
│   │   ├── layout.tsx         # Root layout (fonts, theme, meta for The Schol Store)
│   │   ├── page.tsx           # Home page
│   │   ├── cart
│   │   │   └── page.tsx
│   │   ├── checkout
│   │   │   └── page.tsx       # Multi‑step checkout container
│   │   ├── wishlist
│   │   │   └── page.tsx
│   │   ├── search
│   │   │   └── page.tsx
│   │   ├── category
│   │   │   └── [slug]
│   │   │       └── page.tsx   # Category listing with filters
│   │   ├── product
│   │   │   └── [slug]
│   │   │       └── page.tsx   # Product detail
│   │   └── not-found.tsx      # “Oops! Lost in Schol Land!” 404 page
│   │
│   ├── components
│   │   ├── layout/            # Header, Footer, MegaMenu, MobileNav, etc.
│   │   ├── home/              # HeroCarousel, CountdownSection, FeaturedGrids
│   │   ├── products/          # ProductCard, ProductGrid, ProductFilters, QuickViewModal
│   │   ├── cart/              # CartSummary, CartLineItem, EmptyCart
│   │   ├── checkout/          # Stepper, forms, order review components
│   │   ├── countdowns/        # Rocket, PandaGift, SchoolBus countdown UIs
│   │   └── ui/                # Reusable shadcn/ui wrappers, buttons, badges, modals
│   │
│   ├── data
│   │   └── products.json      # 120+ products (toys, bags, stationery, clothes, shoes, etc.)
│   │
│   ├── lib
│   │   ├── store/             # Zustand stores (cart, wishlist, ui)
│   │   ├── utils/             # Helpers (formatting, filters, etc.)
│   │   └── seo/               # SEO & metadata helpers
│   │
│   ├── styles
│   │   └── globals.css        # Tailwind base, custom styles
│   │
│   └── types
│       ├── product.ts         # Product, Category, Attribute types
│       └── cart.ts
│
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.mjs
├── tsconfig.json
├── package.json
└── README.md
