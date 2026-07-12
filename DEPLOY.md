# Deployment Guide — Green Energy Domains (for-sale site)

This deploys the website + admin dashboard to **Vercel** (free) with a
**Neon Postgres** database (free) so buyer inquiries are stored permanently.

Total time: ~20–30 minutes. No coding required.

---

## Step 1 — Put the code on GitHub

1. Create a free account at https://github.com
2. Create a new repository (e.g. `green-energy-domains`), keep it Private.
3. Upload this project folder to it. Easiest way without commands:
   - On the new repo page, click **"uploading an existing file"**
   - Drag in all the project files (NOT the `node_modules` folder)
   - Click **Commit changes**

(If you use Git on your computer: `git init`, `git add .`,
`git commit -m "initial"`, then push to the repo.)

---

## Step 2 — Deploy on Vercel

1. Create a free account at https://vercel.com (sign in with GitHub — easiest).
2. Click **Add New → Project**.
3. Import the GitHub repo you just created.
4. Vercel auto-detects **Next.js** — you don't need to change build settings.
5. Before clicking Deploy, open **Environment Variables** and add these:

   | Name           | Value                                   |
   |----------------|-----------------------------------------|
   | ADMIN_PASSWORD | (a strong password you choose)          |
   | ADMIN_SECRET   | (any long random string)                |

   (You'll add DATABASE_URL in Step 3 — you can deploy first and add it after.)
6. Click **Deploy**. In ~1 minute you'll get a live URL like
   `your-project.vercel.app`.

---

## Step 3 — Add the database (so inquiries are saved)

1. In your Vercel project, go to the **Storage** tab.
2. Click **Create Database → Neon (Postgres)** → follow the prompts (free plan).
3. When it's created, Vercel automatically adds a `DATABASE_URL` environment
   variable to your project. (If it names it differently, copy its value into a
   variable literally named `DATABASE_URL`.)
4. Go to **Deployments → ⋯ on the latest → Redeploy** so the app picks up the
   database. The inquiries table is created automatically on first use.

Now every buyer inquiry is stored in the database and shows in the dashboard.

---

## Step 4 — Connect the domains

You have the primary domain plus the ones that should redirect to it.

### Primary domain (cbgconsultant.com)
1. Vercel project → **Settings → Domains → Add** `cbgconsultant.com` and
   `www.cbgconsultant.com`.
2. At your domain registrar (where the domains are bought), set the DNS records
   Vercel shows you:
   - Apex `cbgconsultant.com` → **A record** to the IP Vercel gives (e.g. `76.76.21.21`)
   - `www` → **CNAME** to `cname.vercel-dns.com`
3. Wait for it to verify (minutes to a few hours).

### The redirect domains
For EACH of these — napiergrass.co.in, bio-cng.in, waste2energy.co.in,
waste2energy.in, organicwaste.in, compressedbiogas.in:

1. Vercel project → **Settings → Domains → Add** the domain (and its `www`).
2. At the registrar, point its DNS to Vercel (same A / CNAME as above).
3. That's it — the site's built-in redirect rules send every one of these to
   `https://cbgconsultant.com` automatically (301 permanent).

> The redirect logic is already in the code and tested. It only needs the
> domains pointed at Vercel (the DNS step) to go live.

---

## Step 5 — Hand off to the client

Send the client:
- The live URL (cbgconsultant.com once DNS is live)
- The admin dashboard URL: `cbgconsultant.com/admin`
- The admin password you set in ADMIN_PASSWORD

The client signs into the Gmail they want to reply from, opens `/admin`, and
answers buyer inquiries. Every inquiry is stored in the dashboard.

---

## Notes
- **Email replies:** the dashboard's "Reply by email" opens Gmail addressed to
  the buyer. The reply comes from whichever Google account is signed into the
  browser — so sign in as the business email first.
- **Changing the contact email:** edit `email` in `src/lib/site.ts`, commit,
  and Vercel redeploys automatically.
- **Local development still works** with no database — it uses a JSON file when
  `DATABASE_URL` isn't set.
