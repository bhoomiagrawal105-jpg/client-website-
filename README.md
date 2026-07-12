# CBG Consultant — Corporate Website

Production-ready corporate website for a Compressed Bio Gas (CBG), Bio-CNG, and Waste-to-Energy consultancy. Built with **Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.**

Primary domain: **https://cbgconsultant.com**

---

## 1. Tech stack

- Next.js 15.5 (App Router, Server Components, static export where possible)
- React 19 + TypeScript (strict)
- Tailwind CSS 3.4 (custom forest-green / lime / charcoal palette)
- Framer Motion (hero, reveals, sliders, accordion)
- Lucide React icons
- `next/font` (Fraunces display + Inter body), `next/image` optimization

---

## 2. Project structure

```
cbg/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, global schema, nav/footer
│   │   ├── page.tsx            # Home
│   │   ├── about/page.tsx
│   │   ├── services/page.tsx   # Anchored sections per service (#slug)
│   │   ├── industries/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── blog/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── sitemap.ts          # Dynamic sitemap.xml
│   │   ├── robots.ts           # robots.txt
│   │   ├── not-found.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/             # Navbar (mega menu), Footer
│   │   ├── sections/           # Hero, Blocks (reusable page sections), ContactForm
│   │   └── ui/                 # Primitives, Counter, FaqAccordion, TestimonialSlider, JsonLd
│   ├── lib/
│   │   ├── site.ts             # Company details, nav config — EDIT THIS
│   │   ├── content.ts          # Services, industries, projects, FAQs, posts — EDIT THIS
│   │   └── seo.ts              # Metadata + JSON-LD builders
│   └── middleware.ts           # 301 redirects from secondary domains
├── public/images/              # Add real logos / project photos here
├── next.config.ts
├── tailwind.config.ts
├── vercel.json
└── package.json
```

---

## 3. Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

> Note: the build fetches Google Fonts at build time. It needs network access to `fonts.googleapis.com` (available on Vercel and any normal machine).

---

## 4. What to customise

| File | What to change |
|------|----------------|
| `src/lib/site.ts` | Company name, phone, email, address, geo coords, social links |
| `src/lib/content.ts` | Services, industries, projects, testimonials, FAQs, blog posts |
| `src/app/about/page.tsx` | Real team members + headshots |
| `src/app/contact/page.tsx` | Google Maps embed `src` (replace the placeholder query) |
| `src/components/sections/ContactForm.tsx` | Wire `submit()` to your backend (see below) |
| `public/images/` | Logo, `og-default.jpg` (1200×630), project photos |

### Wiring the contact form
The form validates client-side and currently simulates submission. Replace the `TODO` in `ContactForm.tsx` with a call to an API route or a service like Resend / Formspree / your CRM. Example API route: `src/app/api/contact/route.ts`.

### Replacing image placeholders
Project and blog images currently use Unsplash URLs (allowed in `next.config.ts`). For production, drop your own files into `public/images/projects/` and point the `img` fields in `content.ts` at `/images/projects/your-file.jpg`. Once all images are local, you can remove the `remotePatterns` entries.

---

## 5. SEO features (already built in)

- Per-page **meta title + description**, **canonical URLs**, **Open Graph**, **Twitter Cards** (via `buildMetadata` in `seo.ts`)
- **JSON-LD**: Organization, ProfessionalService/LocalBusiness, Service (per service), FAQPage, BreadcrumbList
- Dynamic **`sitemap.xml`** and **`robots.txt`**
- Keyword-optimised copy for: Compressed Bio Gas Consultant, CBG Consultant India, Bio-CNG Consultant, Waste to Energy Consultant, Organic Waste Consultant, Napier Grass Consultant, Compressed Biogas Plant, Bio Gas Plant Consultancy, Waste Management Consultancy, Renewable Energy Consultant
- Semantic HTML, accessible focus states, `prefers-reduced-motion` support, lazy-loaded images, code splitting

After deploy, submit `https://cbgconsultant.com/sitemap.xml` in Google Search Console.

---

## 6. Deploy to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Framework preset auto-detects **Next.js**. No env vars are required for the base site.
4. Click **Deploy**.

CLI alternative:
```bash
npm i -g vercel
vercel          # preview
vercel --prod   # production
```

---

## 7. Domain setup (primary)

In Vercel → Project → **Settings → Domains**:

1. Add `cbgconsultant.com` and `www.cbgconsultant.com`.
2. At your DNS/registrar, point records to Vercel:
   - Apex `cbgconsultant.com` → **A record** `76.76.21.21` (Vercel shows the current value)
   - `www` → **CNAME** `cname.vercel-dns.com`
3. Set `cbgconsultant.com` as the **primary** domain. The middleware also 301s `www → apex` for a single canonical host.

---

## 8. 301 redirects from the secondary domains

All of these must **301 permanently redirect** to `https://cbgconsultant.com` and must **not** host separate sites:

```
napiergrass.co.in
bio-cng.in
waste2energy.co.in
organicwaste.in
compressedbiogas.in
waste2energy.in
```

There are two ways to do this. **Option A (recommended)** uses Vercel's built-in domain redirects. **Option B** uses the app middleware (already included) if all domains point at this one Vercel project.

### Option A — Vercel domain redirect (cleanest)

For **each** secondary domain:

1. Vercel → **the same project** → Settings → **Domains** → **Add** the domain (e.g. `bio-cng.in`) and its `www` variant.
2. At the registrar, point the domain's DNS at Vercel (A `76.76.21.21` for apex, CNAME `cname.vercel-dns.com` for `www`), same as above.
3. In the Domains list, click the domain → choose **Redirect to** → select `cbgconsultant.com`, status **308/301 Permanent**.

Repeat for all six domains (twelve entries including `www`). Vercel then serves a permanent redirect at the edge — no code needed.

### Option B — Middleware (already in `src/middleware.ts`)

If you prefer to keep redirect logic in code, the included middleware handles it. It requires that each secondary domain is **added to this project's Domains** (steps 1–2 above) so the request actually reaches the app. The middleware then issues a `301` to `https://cbgconsultant.com`, preserving the path and query string:

```ts
// src/middleware.ts — hosts already configured:
napiergrass.co.in, bio-cng.in, waste2energy.co.in,
organicwaste.in, compressedbiogas.in, waste2energy.in
(+ their www variants, + www.cbgconsultant.com → apex)
```

To add or change a domain later, edit the `REDIRECT_HOSTS` set in that file.

> Use **either** A or B, not both, for the same host. Option A is simpler and faster (edge-level) if you don't need path-based logic.

### Verifying a redirect
```bash
curl -I https://bio-cng.in
# Expect: HTTP/2 301  (or 308)
#         location: https://cbgconsultant.com/
```

---

## 9. Performance checklist (targets 95+ Lighthouse)

- ✅ Static prerendering of all pages
- ✅ `next/image` (AVIF/WebP, lazy loading, responsive `sizes`)
- ✅ `next/font` with `display: swap` (no layout shift, self-hosted at build)
- ✅ Code splitting per route, ~148–157 kB First Load JS
- ✅ Security headers via `next.config.ts` + `vercel.json`
- ✅ Reduced-motion and keyboard-focus support

Run Lighthouse against the deployed URL (not localhost) for representative scores.

---

## 10. Admin dashboard (inquiry management)

A private dashboard lets the owner view and manage every contact-form submission.

### Access
- URL: **`/admin`** (redirects to `/admin/login` if not signed in)
- Log in with the password set in `ADMIN_PASSWORD`.

### Setup
1. Copy `.env.example` to `.env.local` and set your values:
   ```
   ADMIN_PASSWORD=your-strong-password
   ADMIN_SECRET=some-long-random-string
   ```
2. `npm run dev`, then open `http://localhost:3000/admin`.

### Features
- Live stats: total / new / responded / archived
- Filter by status, full-text search
- Click an inquiry to see full details (auto-marks as read)
- Change status (new → read → responded → archived)
- One-click "Reply by email" (opens mail client)
- Delete inquiries
- Contact form now POSTs real submissions to `/api/inquiries`

### Storage — IMPORTANT
Inquiries are stored in **`/data/inquiries.json`** (see `src/lib/inquiries.ts`).
This is perfect for local development and any traditional Node host, but it will
**NOT persist on Vercel's serverless runtime** (ephemeral, read-only filesystem).

**To deploy the admin on Vercel**, replace the function bodies in
`src/lib/inquiries.ts` with a real database. The exported function signatures
(`listInquiries`, `createInquiry`, `updateInquiryStatus`, `deleteInquiry`) are
all the rest of the app depends on — swap the internals for Supabase or Vercel
Postgres and everything else keeps working. Recommended options:
- **Supabase** (free tier): create an `inquiries` table, use `@supabase/supabase-js`.
- **Vercel Postgres**: use `@vercel/postgres` and a simple SQL table.

### Security notes
- The session cookie is `httpOnly` and signed with `ADMIN_SECRET`.
- `/admin` is protected by `src/middleware.ts` and excluded from search indexing.
- Always set a strong `ADMIN_PASSWORD` and a random `ADMIN_SECRET` in production.

---

## 11. Sending replies as real email from info@cbgconsultant.com

The admin dashboard can send inquiry replies **directly from `info@cbgconsultant.com`**,
server-side, using [Resend](https://resend.com). This is the reliable way to control
the "from" address (a `mailto:`/Gmail link cannot force the sender — it uses whatever
account the browser is signed into, which is why replies otherwise go out from your
personal Gmail).

### One-time setup
1. Create a free account at https://resend.com
2. **Add and verify your domain** `cbgconsultant.com` in the Resend dashboard
   (add the DNS records they give you at your registrar). This lets mail be sent
   FROM `info@cbgconsultant.com` and pass SPF/DKIM so it doesn't land in spam.
3. Create an **API key** in Resend.
4. In `.env.local`, set:
   ```
   RESEND_API_KEY=re_your_key_here
   MAIL_FROM=info@cbgconsultant.com
   ```
5. Restart the dev server.

### How it behaves
- **With `RESEND_API_KEY` set:** the inquiry drawer shows a green **"Send email"**
  button. Clicking it delivers your typed answer to the visitor's email, from
  `info@cbgconsultant.com`, and records the reply in the dashboard. A toast
  confirms delivery.
- **Without a key:** the button falls back to **"Compose in Gmail"** (opens a draft;
  from-address depends on your signed-in Google account).

### Testing before domain verification
Until your domain is verified, Resend only allows sending **from** their shared
`onboarding@resend.dev` address and **to** your own account email. To test the
full flow early, temporarily set `MAIL_FROM=onboarding@resend.dev` and send to
the email you registered with Resend. Switch `MAIL_FROM` back to
`info@cbgconsultant.com` once the domain is verified.

### On Vercel
Add `RESEND_API_KEY` and `MAIL_FROM` in your Vercel project's Environment
Variables (Settings → Environment Variables), then redeploy. Note the inquiry
*storage* still needs a real database on Vercel (see §10); email sending works
on serverless without any extra storage.

---

## 12. SMS & WhatsApp replies from the business number (Twilio)

To send SMS/WhatsApp replies **from the business number** (never the user's),
the dashboard uses [Twilio](https://www.twilio.com) server-side. This is the
only way to guarantee the sender identity — a `wa.me` link sends from whatever
device/account clicks it, which is why it must never be the primary path.

### How replies work now (sender/recipient rules)
| Channel  | From (sender)                | To (recipient)   | Mechanism            |
|----------|------------------------------|------------------|----------------------|
| Email    | info@cbgconsultant.com       | user's email     | Resend (server)      |
| SMS      | business Twilio number       | user's phone     | Twilio (server)      |
| WhatsApp | business WhatsApp number     | user's phone     | Twilio (server)      |
| Call     | owner's phone (dials out)    | user's phone     | `tel:` on owner device |

The user's email/phone is **only** ever the recipient. Send buttons for channels
that aren't configured are **disabled** — the dashboard never falls back to a
path that would send from the user's identity.

### Setup
1. Create a Twilio account: https://www.twilio.com
2. Copy your **Account SID** and **Auth Token**.
3. **SMS:** buy a Twilio phone number, set `TWILIO_SMS_FROM` (E.164, e.g. `+91...`).
4. **WhatsApp:** enable a WhatsApp sender (start with Twilio's sandbox, then apply
   for an approved business number), set `TWILIO_WHATSAPP_FROM` (e.g.
   `whatsapp:+14155238886`).
5. In `.env.local`:
   ```
   TWILIO_ACCOUNT_SID=ACxxxxxxxx
   TWILIO_AUTH_TOKEN=your_token
   TWILIO_SMS_FROM=+91XXXXXXXXXX
   TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
   ```
6. Restart the dev server. The SMS/WhatsApp buttons activate automatically.

### WhatsApp sandbox note
Twilio's free WhatsApp sandbox requires the recipient to first message your
sandbox number with a join code (Twilio shows this). For production without that
step, get an approved WhatsApp Business sender through Twilio.

### Without Twilio
If Twilio isn't set up, SMS/WhatsApp send buttons are disabled and a small
"open WhatsApp chat on your own phone" link appears — that opens `wa.me` on the
owner's device (so it sends from the owner's personal WhatsApp, clearly labelled
as a manual fallback).
