# Content Creation Coaching Website — Implementation Plan

## Context

Building a website for a content creation coaching service from scratch. The site serves as a promotional platform, user management system, and package delivery hub. Users register, browse/purchase packages (free or paid), access downloadable resources, book live sessions, and track progress — all from their profile. The coach (admin) manages everything from an admin dashboard.

**No pre-recorded video hosting** — all content is either downloadable (PDFs, guides) or delivered live via Google Meet.

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | **Next.js 14 (App Router)** | Full-stack React, SSR, API routes, Vercel-optimized |
| Language | **TypeScript** | Type safety across frontend and backend |
| Styling | **Tailwind CSS + shadcn/ui** | Rapid UI development with polished components |
| Theming | **CSS variables + next-themes** | Light/dark mode toggle, easy color customization |
| Database | **PostgreSQL + Prisma ORM** | Relational data model, type-safe queries |
| Auth | **NextAuth.js v5 (Auth.js)** | Email/password + Google login, session management |
| Payments | **Stripe** | One-time payments, checkout sessions, webhooks |
| Email | **Resend + React Email** | Transactional emails, marketing, file delivery |
| File Storage | **Vercel Blob** or **AWS S3** | Store downloadable PDFs/resources |
| Scheduling | **Cal.com embed** (free, open-source) | Booking 1-on-1 and group sessions |
| Hosting | **Vercel** (free tier) | Zero-config Next.js deployment |
| DB Hosting | **Neon** (free tier PostgreSQL) | Serverless Postgres, generous free tier |

---

## Database Schema (Prisma)

### Core Models

```
User
├── id, email, name, password (hashed), image
├── role: USER | ADMIN
├── emailVerified, createdAt, updatedAt
├── purchases: Purchase[]
├── progress: UserProgress[]
└── sessions: Session[] (auth sessions)

Package
├── id, title, slug, description, longDescription
├── type: FREE_RESOURCE | COURSE | ONE_ON_ONE | GROUP_WORKSHOP
├── price (0 for free), currency
├── isActive, isFeatured
├── features: String[] (bullet points for sales page)
├── resources: Resource[]
├── createdAt, updatedAt
└── purchases: Purchase[]

Resource
├── id, title, description
├── type: PDF | GUIDE | TEMPLATE | LINK | OTHER
├── fileUrl (S3/Blob URL), fileName, fileSize
├── packageId -> Package
├── isEmailDelivered (send via email on purchase)
├── order (sort order within package)
└── createdAt

Purchase
├── id, userId -> User, packageId -> Package
├── status: PENDING | COMPLETED | REFUNDED
├── stripePaymentId, stripeSessionId
├── amount, currency
├── purchasedAt
└── expiresAt (optional, for time-limited access)

UserProgress
├── id, userId -> User, packageId -> Package
├── status: NOT_STARTED | IN_PROGRESS | COMPLETED
├── completedResources: String[] (resource IDs)
├── notes (user's personal notes)
└── updatedAt

EmailLog
├── id, userId -> User
├── type: WELCOME | PURCHASE_CONFIRMATION | RESOURCE_DELIVERY | MARKETING | REMINDER
├── subject, resendId
├── sentAt, status
└── metadata (JSON)
```

---

## Project Structure

```
luyes-website/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts                    # Seed initial packages
├── public/
│   └── images/                    # Static assets
├── src/
│   ├── app/
│   │   ├── (marketing)/           # Public pages (grouped layout)
│   │   │   ├── page.tsx           # Landing / Home page
│   │   │   ├── packages/
│   │   │   │   ├── page.tsx       # All packages listing
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx   # Individual package detail
│   │   │   ├── about/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   └── layout.tsx         # Marketing layout (navbar, footer)
│   │   │
│   │   ├── (auth)/                # Auth pages
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── verify-email/page.tsx
│   │   │
│   │   ├── dashboard/             # User dashboard (protected)
│   │   │   ├── page.tsx           # Overview: my packages, progress
│   │   │   ├── packages/
│   │   │   │   └── [id]/page.tsx  # Package detail: resources, progress
│   │   │   ├── schedule/page.tsx  # Cal.com booking embed
│   │   │   ├── profile/page.tsx   # Edit profile, change password
│   │   │   └── layout.tsx         # Dashboard sidebar layout
│   │   │
│   │   ├── admin/                 # Admin dashboard (protected, ADMIN only)
│   │   │   ├── page.tsx           # Admin overview: stats, recent activity
│   │   │   ├── users/page.tsx     # Manage users list
│   │   │   ├── packages/
│   │   │   │   ├── page.tsx       # Manage packages list
│   │   │   │   ├── new/page.tsx   # Create package
│   │   │   │   └── [id]/edit/page.tsx  # Edit package
│   │   │   ├── resources/page.tsx # Manage uploaded resources
│   │   │   ├── emails/page.tsx    # Email campaigns / send emails
│   │   │   └── layout.tsx         # Admin layout
│   │   │
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   ├── stripe/
│   │   │   │   ├── checkout/route.ts      # Create Stripe checkout session
│   │   │   │   └── webhook/route.ts       # Handle Stripe webhook events
│   │   │   ├── packages/route.ts          # CRUD packages (admin)
│   │   │   ├── resources/
│   │   │   │   ├── route.ts               # Upload/manage resources (admin)
│   │   │   │   └── download/[id]/route.ts # Secure file download
│   │   │   ├── users/route.ts             # User management (admin)
│   │   │   ├── progress/route.ts          # Update user progress
│   │   │   └── emails/
│   │   │       ├── send/route.ts          # Send individual email
│   │   │       └── campaign/route.ts      # Send bulk campaign
│   │   │
│   │   ├── layout.tsx             # Root layout
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   ├── marketing/             # Landing page sections
│   │   ├── dashboard/             # User dashboard components
│   │   ├── admin/                 # Admin-specific components
│   │   └── shared/                # Shared (navbar, footer, etc.)
│   │
│   ├── lib/
│   │   ├── prisma.ts              # Prisma client singleton
│   │   ├── auth.ts                # NextAuth config
│   │   ├── stripe.ts              # Stripe client + helpers
│   │   ├── resend.ts              # Resend client + email helpers
│   │   ├── storage.ts             # File upload/download helpers
│   │   └── utils.ts               # General utilities
│   │
│   ├── emails/                    # React Email templates
│   │   ├── welcome.tsx
│   │   ├── purchase-confirmation.tsx
│   │   ├── resource-delivery.tsx
│   │   ├── session-reminder.tsx
│   │   └── marketing-template.tsx
│   │
│   └── types/
│       └── index.ts               # Shared TypeScript types
│
├── .env.example                   # Environment variables template
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Implementation Phases

### Phase 1: Project Foundation
1. Initialize Next.js 14 project with TypeScript, Tailwind, ESLint
2. Install and configure shadcn/ui component library
3. Set up **theming system** with `next-themes`:
   - CSS custom properties (HSL color variables) in `globals.css` for both light and dark modes
   - All brand colors defined as variables (primary, secondary, accent, etc.) — change colors in one place
   - Light/dark mode toggle component in navbar
   - System preference detection (auto light/dark based on OS setting)
4. Set up Prisma with PostgreSQL (Neon free tier)
5. Define database schema and run initial migration
6. Set up NextAuth.js with email/password + Google provider
7. Create root layout, shared navbar, footer components
8. Set up environment variables structure

### Phase 2: Public Marketing Pages
1. **Landing page** — hero section, value proposition, featured packages, testimonials area, CTA
2. **Packages listing page** — grid/list of all active packages with filtering by type
3. **Package detail page** — full description, features list, pricing, "Get Started" / "Buy Now" button
4. **About page** — coach bio, story, credentials
5. **Contact page** — contact form (sends email via Resend)
6. Responsive design throughout, SEO meta tags

### Phase 3: Authentication Flow
1. Registration page — name, email, password (with validation)
2. Login page — email/password + Google OAuth button
3. Email verification flow (Resend sends verification email)
4. Password reset flow
5. Auth middleware protecting /dashboard and /admin routes
6. Role-based access (ADMIN vs USER)

### Phase 4: Stripe Payment Integration
1. Set up Stripe account + API keys
2. Create checkout session API route
3. Build Stripe webhook handler for:
   - `checkout.session.completed` → create Purchase record, grant access
   - `payment_intent.succeeded` → confirmation
   - `charge.refunded` → revoke access
4. Free package "purchase" flow (no Stripe, just creates Purchase record)
5. Purchase confirmation email via Resend

### Phase 5: User Dashboard
1. **Overview page** — purchased packages summary, progress stats, upcoming sessions
2. **My package detail** — list resources with download links, progress tracking checkboxes
3. **Secure file downloads** — API route that checks purchase before serving file
4. **Schedule page** — embedded Cal.com widget for booking sessions
5. **Profile page** — edit name, email, password, profile photo
6. Progress tracking — mark resources as completed, track overall package progress

### Phase 6: Email System (Resend + React Email)
1. Set up Resend client and React Email templates
2. **Automated emails:**
   - Welcome email on registration
   - Purchase confirmation with receipt
   - Resource delivery (attach/link downloadable files)
   - Session reminder (before booked Cal.com sessions)
3. **Admin-triggered emails:**
   - Send to individual users
   - Bulk campaigns to all users or filtered segments (e.g., "users who bought Package X")
4. Email logging in database (track sent emails per user)

### Phase 7: Admin Dashboard
1. **Overview** — total users, total revenue, recent purchases, active packages
2. **User management** — list users, view details, see their purchases/progress
3. **Package management** — create/edit/deactivate packages, set pricing, reorder
4. **Resource management** — upload files (PDF, guides), assign to packages, manage
5. **Email management** — compose and send emails/campaigns, view email logs
6. **Basic analytics** — revenue chart, signup trends, popular packages

### Phase 8: Polish and Launch
1. Loading states, error boundaries, toast notifications
2. Mobile responsiveness audit
3. SEO optimization (metadata, Open Graph tags, sitemap)
4. Set up custom domain on Vercel
5. Environment variables for production
6. Test full user journey end-to-end

---

## Key Integration Details

### Stripe Flow
```
User clicks "Buy" → API creates Stripe Checkout Session → User redirected to Stripe
→ User pays → Stripe webhook fires → API creates Purchase record
→ Resend sends confirmation email with resource links → User sees package in dashboard
```

### Email Flow (Resend)
```
Event triggers (signup, purchase, admin action)
→ Select React Email template → Inject dynamic data
→ Resend API sends email → Log in EmailLog table
→ For resource delivery: include secure download links (time-limited signed URLs)
```

### File Download Security
```
User clicks download → API route checks: is user logged in? does user have a Purchase for this package?
→ Yes: generate signed URL or stream file → deliver
→ No: 403 Forbidden
```

### Cal.com Scheduling
```
Embed Cal.com booking widget on /dashboard/schedule
→ User selects session type (1-on-1 or group)
→ Cal.com handles availability, booking, Google Meet link generation
→ Cal.com sends confirmation email (or we catch via Cal.com webhook + Resend)
```

---

## Environment Variables Needed

```env
# Database
DATABASE_URL=postgresql://...

# NextAuth
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# Stripe
STRIPE_SECRET_KEY=sk_...
STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Resend
RESEND_API_KEY=re_...
EMAIL_FROM=noreply@yourdomain.com

# File Storage
BLOB_READ_WRITE_TOKEN=... (Vercel Blob)
# or AWS S3 credentials

# Cal.com
CALCOM_EMBED_URL=https://cal.com/your-username
```

---

## Free Tier Cost Summary

| Service | Free Tier | When You'd Pay |
|---------|-----------|----------------|
| Vercel | Always free (hobby) | >100GB bandwidth/month → $20/mo |
| Neon (Postgres) | 0.5 GB storage, 1 project | >0.5 GB → starts at $19/mo |
| Resend | 3,000 emails/month | >3,000 emails → $20/mo |
| Stripe | No monthly fee | 2.9% + 30¢ per transaction |
| Cal.com | Free (self-hosted or 1 calendar) | Teams/advanced features → paid |
| Vercel Blob | 1 GB storage | >1 GB → pay-as-you-go |

**Estimated monthly cost at launch: $0** (Stripe transaction fees only when sales happen)

---

## Verification / Testing Plan

1. **Auth flow**: Register → verify email → login → access dashboard → logout
2. **Free package**: Browse → click "Get Free" → appears in dashboard → download resource
3. **Paid package**: Browse → click "Buy" → Stripe checkout → webhook processes → appears in dashboard
4. **Email delivery**: Check Resend dashboard for sent emails at each trigger point
5. **File security**: Try downloading a resource without purchasing → expect 403
6. **Admin flow**: Login as admin → create package → upload resource → send email to users
7. **Scheduling**: Book a session via Cal.com embed → verify Google Meet link generated
8. **Mobile**: Test all pages on mobile viewport
