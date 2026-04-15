# Case dei Nobili — Next.js 14+ Migration

A modern, production-ready migration of the Case dei Nobili luxury historical properties website from Laravel 10 + Blade to **Next.js 14+ (App Router)** with TypeScript, Tailwind CSS, and Supabase.

## 🏗️ Architecture

### Tech Stack
- **Framework:** Next.js 14.2+ (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 3.4+ with custom theme
- **Fonts:** Cormorant Garamond, Montserrat, Outfit (via `next/font`)
- **Database:** Supabase (PostgreSQL + Storage)
- **i18n:** Custom routing + context provider (ES/EN/HR)
- **Deployment:** Vercel (recommended)

### Project Structure
```
casadeinobili-next/
├── app/
│   ├── [lang]/                    # i18n routing segment
│   │   ├── layout.tsx             # Lang-aware layout with providers
│   │   ├── page.tsx               # Landing page (Hero → Contact)
│   │   ├── about/page.tsx         # About page
│   │   ├── estates/page.tsx       # Properties listing
│   │   └── contact/page.tsx       # Contact page
│   ├── components/
│   │   ├── layout/                # Navbar, Footer, Grain, BackToTop
│   │   └── sections/              # Hero, About, Collection, Weddings, Island, Contact
│   ├── globals.css                # Global styles + Tailwind + custom CSS
│   └── layout.tsx                 # Root layout
├── hooks/
│   ├── useScrollReveal.ts         # Intersection Observer scroll animations
│   ├── useNavScroll.ts            # Nav background on scroll
│   └── useBackToTop.ts            # Back-to-top button visibility
├── lib/
│   ├── i18n/
│   │   ├── dictionaries.ts        # ES/EN/HR translation dictionaries
│   │   └── context.tsx            # i18n React context provider
│   ├── supabase/
│   │   ├── client.ts              # Browser Supabase client
│   │   └── server.ts              # Server-side Supabase client
│   └── utils.ts                   # Utility functions (cn helper)
├── types/
│   ├── index.ts                   # Core types (Locale, Estate, NavItem, etc.)
│   └── database.ts                # Supabase database types
├── public/
│   └── images/                    # Static assets
├── middleware.ts                   # i18n routing middleware
├── tailwind.config.js              # Custom Tailwind theme
├── vercel.json                     # Vercel deployment config
├── database-schema.sql             # Supabase SQL schema
└── next.config.mjs                 # Next.js configuration
```

## 🚀 Quick Start

### Prerequisites
- **Node.js 20.9+** (required by Next.js 14+)
- npm, yarn, or pnpm

### Installation
```bash
# Clone the repository
cd casadeinobili-next

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) to view the site.

### Build for Production
```bash
npm run build
npm start
```

## 🌍 Internationalization (i18n)

The project supports three languages: **Spanish (es)**, **English (en)**, and **Croatian (hr)**.

### How it Works
1. **Middleware** (`middleware.ts`) detects the user's preferred language from:
   - URL pathname (`/en/...`, `/es/...`, `/hr/...`)
   - `cdn_lang` cookie
   - `Accept-Language` header
   - Falls back to English

2. **Translations** are stored in `lib/i18n/dictionaries.ts` as a flat key-value object per language.

3. **Context Provider** (`I18nProvider`) wraps the app and exposes:
   - `locale`: Current language code
   - `setLocale()`: Change language (persists to localStorage)
   - `t(key)`: Translation function

### Adding a New Language
1. Add the locale to `types/index.ts` → `Locale` type
2. Add translations to `lib/i18n/dictionaries.ts`
3. Update `middleware.ts` → `locales` array
4. Update `next.config.mjs` → `i18n.locales` (if using)

## 🗄️ Database Setup (Supabase)

### 1. Create a Supabase Project
Go to [supabase.com](https://supabase.com) and create a new project.

### 2. Run the Schema
Execute the SQL in `database-schema.sql` in the Supabase SQL Editor:
```sql
-- This creates:
-- - estates table (property data)
-- - content_pages table (CMS light)
-- - Row Level Security policies
-- - Indexes for performance
```

### 3. Create Storage Bucket
In Supabase Dashboard → Storage:
- Create bucket: `estate-images`
- Public: `true`
- File size limit: `10MB`
- Allowed MIME types: `image/jpeg, image/png, image/webp, image/avif`

### 4. Set Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...  # Server-only, never expose to client
```

### Seed Data (Development)
```sql
INSERT INTO estates (slug, title, description, location, price_per_night, images, features, is_featured)
VALUES (
  'xiv-century-duplex',
  '{"es": "El Dúplex del Siglo XIV", "en": "The XIV Century Duplex", "hr": "Duplex iz XIV. stoljeća"}',
  '{"es": "...", "en": "...", "hr": "..."}',
  'Korčula Old Town',
  250,
  ARRAY['https://...'],
  '{"es": ["..."], "en": ["..."], "hr": ["..."]}',
  true
);
```

## 🎨 Design System

### Colors (Tailwind Config)
```js
colors: {
  stone: { DEFAULT: '#c8b99a', light: '#f5f2ed', dark: '#c9c3b8' },
  patina: { DEFAULT: '#b8956b', light: '#d4b896' },
  adriatic: { DEFAULT: '#1a3a4a', deep: '#0d1f28' },
  ink: { DEFAULT: '#2c251e', soft: '#3d3b38' },
  gold: { DEFAULT: '#b8933a', light: '#d4aa55' },
  // ... more
}
```

### Typography
- **Display:** Cormorant Garamond (headings, editorial)
- **Body:** Montserrat (UI, navigation)
- **Alternative:** Outfit (buttons, labels)

### Animations
- **Scroll Reveal:** `useScrollReveal()` hook with Intersection Observer
- **Property Cards:** Hover effects (scale, translate, line expand)
- **Editorial Button:** Scale fill animation
- **Grain Overlay:** Fixed SVG noise overlay (opacity 0.025)
- **Reduced Motion:** Respects `prefers-reduced-motion: reduce`

## 📄 Pages & Routes

| Route (EN) | Description | Sections |
|------------|-------------|----------|
| `/en` | Landing page | Hero → About → Collection → Weddings → Island → Contact |
| `/en/about` | About page | Philosophy, team, heritage |
| `/en/estates` | Properties listing | Full property grid |
| `/en/estates/[slug]` | Property detail | (Future: individual property page) |
| `/en/contact` | Contact page | Email, phone, enquiry form |

All routes are available in `es` and `hr` as well.

## 🔧 Configuration Files

### `next.config.mjs`
- Image remote patterns (Unsplash, Supabase)
- AVIF/WebP image optimization
- No i18n config here (handled by middleware)

### `middleware.ts`
- Automatic locale detection
- Redirects `/` → `/en` (or detected locale)
- Skips `_next`, `api`, `images`, `fonts`

### `vercel.json`
- Cache-Control headers (1 year immutable)
- Root redirect to `/en`

### `tailwind.config.js`
- Custom colors, fonts, animations
- Editorial timing functions
- Keyframes for pulse-dot, shimmer, rotateGlow

## 🚀 Deployment (Vercel)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Case dei Nobili Next.js migration"
git remote add origin <your-repo>
git push -u origin main
```

### 2. Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Configure environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

### Build Settings
| Setting | Value |
|---------|-------|
| Framework Preset | Next.js |
| Build Command | `npm run build` |
| Output Directory | `.next` |
| Install Command | `npm ci` |
| Node.js Version | 20.x+ |

## 📋 Migration Checklist (Laravel → Next.js)

### ✅ Completed
- [x] Blade templates → React Server Components
- [x] Alpine.js → React hooks + Intersection Observer
- [x] Tailwind CDN → Tailwind build (PostCSS)
- [x] CSS variables → Tailwind theme + CSS classes
- [x] i18n via JS switcher → Middleware + Context provider
- [x] Property cards → Reusable React components
- [x] Scroll animations → CSS + `useScrollReveal` hook
- [x] Grain overlay → Fixed SVG component
- [x] Navbar scroll detection → `useNavScroll` hook
- [x] SEO meta tags → Next.js `metadata` API + JSON-LD
- [x] Fonts (Google Fonts) → `next/font` (self-hosted, optimized)

### 🔄 To Do (Future Phases)
- [ ] Migrate property data from Laravel DB → Supabase
- [ ] Implement dynamic property pages (`/en/estates/[slug]`)
- [ ] Add Supabase Storage for estate images
- [ ] Implement contact form with email service
- [ ] Add newsletter subscription (currently commented out)
- [ ] Set up Vercel Analytics
- [ ] Add Open Graph image generation (Edge Function)
- [ ] Implement sitemap.xml generation (dynamic per locale)
- [ ] Add Storybook for component documentation
- [ ] Write E2E tests (Playwright)
- [ ] Set up CI/CD (GitHub Actions)

## 🐛 Known Issues

### Node.js Version
The project requires **Node.js 20.9+** for Next.js 14.2+. If you're on Node 18, you may see runtime errors during static generation. Upgrade Node.js or downgrade to Next.js 13.5.

### Image Placeholders
Current images point to Unsplash URLs for development. Replace with your own assets in `public/images/` and update the component references.

## 📊 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| Lighthouse Performance | 95+ | TBD (needs real-world test) |
| LCP | < 2.5s | TBD |
| INP | < 200ms | TBD |
| CLS | < 0.1 | TBD |
| TypeScript Strict | ✅ | ✅ |
| Zero `any` types | ✅ | ✅ |

## 📝 Architecture Decision Records (ADRs)

### ADR-001: App Router over Pages Router
**Context:** Next.js 14 recommends App Router for new projects.
**Decision:** Use App Router with `[lang]` dynamic segment.
**Consequences:** Better support for Server Components, streaming, and nested layouts. Requires understanding of RSC patterns.

### ADR-002: Supabase over Vercel Postgres
**Context:** Laravel uses MySQL/Postgres. Supabase offers Postgres + Storage + Auth in one platform.
**Decision:** Use Supabase as primary database, Storage for images.
**Consequences:** Easier image management, built-in RLS, real-time capabilities if needed.

### ADR-003: Custom i18n over next-intl
**Context:** Many i18n libraries exist for Next.js.
**Decision:** Build custom i18n with middleware + Context to match existing Laravel behavior exactly.
**Consequences:** Full control over language detection, no dependency bloat, but requires maintaining translation files.

### ADR-004: CSS-in-JS + Tailwind over CSS Modules
**Context:** Original project uses Tailwind CDN + custom CSS file.
**Decision:** Migrate to Tailwind build + `globals.css` for custom styles.
**Consequences:** Better build-time optimization, smaller bundles, consistent design tokens.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary. All rights reserved to Case dei Nobili / TCG Unique Properties d.o.o.

## 📞 Contact

- **Email:** case.dei.nobili@vongriesheim.com
- **Phone:** +385 996 551 938
- **Location:** Korčula, Croatia

---

**Built with ❤️ for preserving Dalmatian heritage**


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