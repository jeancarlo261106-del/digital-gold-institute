# DigitalGold Institute

> **Researching the technology of individual sovereignty.**

DigitalGold Institute is a fictitious independent research institution dedicated to the study of Bitcoin, cryptography, monetary sovereignty, digital privacy, decentralized systems, and the technologies that enhance individual autonomy. This project is a professional portfolio case study demonstrating the complete development lifecycle of a content-driven web product — from architecture to deployment.

---

## Overview

This is **not** a landing page. It is a full-scale editorial website with multiple content types, a working CMS structure, admin dashboard, and production-ready architecture — built as if for an actual think tank.

The institute's identity sits at the intersection of:

- Academic research publication
- Financial journalism
- Cypherpunk intellectual tradition
- Independent policy institution

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| UI Primitives | Radix UI |
| Icons | Lucide React |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Fonts | Playfair Display · Inter · JetBrains Mono |
| Deployment | Vercel |

---

## Features

### Content
- 8 full-length research articles with substantive intellectual content
- 5 researcher profiles with detailed biographies and research areas
- 5 research papers with academic abstracts and reference IDs
- 4 institutional reports
- 3 events with speaker listings
- Digital library with categorized references

### Pages
- **Home** — Editorial hero with distributed network SVG visualization, institute pillars, featured research
- **Articles** — Filterable archive with 7 category tabs and article cards
- **Article Detail** — Full editorial layout with table of contents, author info, related articles
- **Research** — Research paper archive with reference IDs (`DG-RP-001`) and academic formatting
- **Research Detail** — Academic paper layout with abstract and citation block
- **Authors** — Researcher profiles grid
- **Author Detail** — Full researcher page with bio, research areas, and publications list
- **Library** — Digital library with tabbed content types (Books, Papers, Essays, Reports, Historical Documents)
- **Reports** — Institutional report archive
- **Events** — Event listings with dates, locations, and speaker info
- **Search** — Global search across articles, research, authors, and reports
- **Newsletter** — *The Sovereignty Brief* subscription page
- **About** — Institute mission, methodology, and independence statement

### Admin (`/admin`)
- Dashboard with content metrics
- Articles management table
- Authors management table
- Categories management
- Protected route structure (Supabase Auth ready)

### Technical
- Static generation with `generateStaticParams` for all dynamic routes
- `sitemap.xml` and `robots.txt` via Next.js conventions
- Open Graph and Twitter card metadata on every page
- Responsive design tested from 320px to 1440px+
- Semantic HTML with ARIA attributes throughout
- Supabase PostgreSQL schema with proper relational structure
- Clean environment variable management with `.env.example`

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/digitalgold-institute.git
cd digitalgold-institute

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Edit `.env.local` with your values:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXTAUTH_SECRET=any_random_string_for_sessions
NEXTAUTH_URL=http://localhost:3000
```

> **Note:** The application works fully without Supabase configured. All content is served from the mock data layer in `lib/data/`. Supabase integration adds database persistence and authentication for the admin area.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Supabase Setup

### 1. Create a Project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Copy your **Project URL** and **Anon Key** from Project Settings → API.
3. Add them to your `.env.local`.

### 2. Run the Schema

Open the Supabase **SQL Editor** and run the entire contents of `supabase/schema.sql`.

This creates the following tables:

| Table | Description |
|---|---|
| `authors` | Research fellows with bios, roles, and research areas |
| `categories` | Article and research categories |
| `articles` | Published articles with full HTML content |
| `research` | Research papers with abstracts |
| `research_authors` | Many-to-many join: research ↔ authors |
| `reports` | Institutional reports |
| `events` | Events with location and speaker data |
| `newsletter_subscribers` | Email subscriptions |

### 3. Database Relationships

```
articles  ──→  authors     (author_id  → authors.id)
articles  ──→  categories  (category_id → categories.id)
research  ──→  categories  (category_id → categories.id)
research_authors ──→ research, authors  (many-to-many)
```

### 4. Row Level Security

The schema includes RLS policies. Anonymous users can read published content. The service role key grants full write access for admin operations.

---

## Admin Access

The admin dashboard is at `/admin`.

In the current build, the admin UI displays mock data and demonstrates the CMS interface. To enable full authentication:

1. Enable Supabase Auth in your project dashboard.
2. Create an admin user via Supabase Authentication.
3. The route protection in `app/admin/layout.tsx` handles session validation.

---

## Project Structure

```
digitalgold-institute/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout — fonts, metadata, Navbar, Footer
│   ├── page.tsx                  # Home page
│   ├── globals.css               # Design tokens (CSS custom properties) + prose styles
│   ├── about/page.tsx
│   ├── articles/
│   │   ├── page.tsx              # Articles archive with category filters
│   │   └── [slug]/page.tsx       # Article detail with table of contents
│   ├── research/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── authors/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── library/page.tsx
│   ├── reports/page.tsx
│   ├── events/page.tsx
│   ├── search/page.tsx           # Client-side global search
│   ├── newsletter/page.tsx
│   ├── admin/
│   │   ├── layout.tsx            # Sidebar layout, auth protection
│   │   ├── page.tsx              # Metrics dashboard
│   │   ├── articles/page.tsx
│   │   ├── authors/page.tsx
│   │   └── categories/page.tsx
│   ├── sitemap.ts                # Auto-generated sitemap
│   └── robots.ts                 # robots.txt
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Sticky navbar with mobile hamburger menu
│   │   ├── Footer.tsx            # Footer with editorial quote
│   │   └── PageHeader.tsx        # Reusable section header
│   ├── home/
│   │   ├── Hero.tsx              # SVG network visualization + headline
│   │   ├── TheQuestion.tsx       # Editorial section
│   │   ├── ThreePillars.tsx      # Three research pillars
│   │   ├── FeaturedResearch.tsx  # Featured articles grid
│   │   └── NewsletterSection.tsx
│   ├── articles/
│   │   ├── ArticleCard.tsx
│   │   ├── ArticleGrid.tsx
│   │   ├── ArticleFilters.tsx
│   │   └── ArticleContent.tsx
│   ├── authors/
│   │   ├── AuthorCard.tsx
│   │   └── AuthorProfile.tsx
│   ├── research/
│   │   ├── ResearchCard.tsx
│   │   └── ResearchFilters.tsx
│   ├── reports/
│   │   └── ReportCard.tsx
│   ├── ui/
│   │   ├── Button.tsx            # Variants: default, outline, ghost, gold
│   │   ├── Badge.tsx             # Category badges
│   │   ├── Input.tsx
│   │   ├── Container.tsx         # Max-width wrapper
│   │   └── Divider.tsx
│   └── shared/
│       ├── SearchBar.tsx
│       └── NewsletterForm.tsx
│
├── lib/
│   ├── constants/site.ts         # SITE_CONFIG, NAV_LINKS
│   ├── data/                     # Mock data layer
│   │   ├── articles.ts           # 8 articles with full 400–600 word content
│   │   ├── authors.ts            # 5 researcher profiles
│   │   ├── categories.ts         # 7 categories
│   │   ├── research.ts           # 5 research papers
│   │   ├── reports.ts            # 4 institutional reports
│   │   └── events.ts             # 3 events
│   ├── supabase/
│   │   ├── client.ts             # Browser Supabase client
│   │   └── server.ts             # Server Supabase client
│   └── utils/helpers.ts          # cn(), formatDate(), slugify(), truncate()
│
├── supabase/
│   └── schema.sql                # Complete PostgreSQL schema with RLS
│
├── public/
├── .env.example                  # Environment variable template
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Design System

The visual identity is built on a dark editorial palette with a discrete gold accent. The system uses CSS custom properties mapped to Tailwind utility classes.

| Token | Hex | Usage |
|---|---|---|
| `--background` | `#0A0A0A` | Page background |
| `--surface-1` | `#111111` | Card backgrounds |
| `--surface-2` | `#1A1A1A` | Elevated surfaces |
| `--border` | `#2A2A2A` | Card borders |
| `--text-primary` | `#F5F3EF` | Headlines, primary text |
| `--text-secondary` | `#9A9A9A` | Body text, descriptions |
| `--text-tertiary` | `#6B6B6B` | Metadata, labels |
| `--gold` | `#B8965A` | Accent only — numbers, active states, borders |
| `--gold-subtle` | `#8A6E3E` | Secondary gold — SVG lines, hover |

**Typography:**
- **Playfair Display** — All editorial headlines, blockquotes, pull quotes
- **Inter** — Interface, navigation, body text, captions
- **JetBrains Mono** — Reference IDs, category labels, metadata

---

## Deployment

### Vercel (Recommended)

1. Push the repository to GitHub.
2. Import at [vercel.com/new](https://vercel.com/new).
3. Add your environment variables in Vercel → Settings → Environment Variables.
4. Deploy — all pages are statically generated.

The public-facing site requires no server runtime. All dynamic behavior (search, filtering) is client-side JavaScript operating on the bundled data layer.

---

## Content Philosophy

Article and research content was written to sound genuinely intellectual — not like AI filler. Topics covered include:

- The political economy of Bitcoin's fixed supply schedule
- Privacy as the precondition for autonomy (not just "hiding things")
- The trusted third party problem in digital commerce
- Cryptography as infrastructure for digital rights
- Austrian monetary theory and its relationship to Bitcoin
- Self-custody as a form of digital property right

The tone throughout is measured, analytical, and institutional — resembling publications from the Cato Institute, Mises Institute, or Electronic Frontier Foundation, not a crypto exchange blog.

---

## License

MIT — The DigitalGold Institute is a fictional organization created for portfolio demonstration purposes. No affiliation with any real institution is implied or intended.

---

*DigitalGold Institute — Independent Research*
