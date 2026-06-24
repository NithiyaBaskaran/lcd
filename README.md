# 🎨 PaintCraft — Plaster Painting Kit Shop

A complete e-commerce website built with **React + Vite + Supabase**, deployable on **Vercel** in under 10 minutes.

---

## 🗂 Project Structure

```
paintcraft/
├── index.html
├── vite.config.js
├── package.json
├── vercel.json              ← SPA routing fix for Vercel
├── .env.example             ← Copy to .env.local
├── supabase-schema.sql      ← Run this in Supabase SQL Editor
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── lib/
    │   ├── supabase.js      ← Supabase client
    │   └── theme.js         ← Colors, formatters
    ├── context/
    │   └── CartContext.jsx  ← Cart + wishlist (localStorage)
    ├── hooks/
    │   └── useProducts.js   ← Supabase data hooks
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   ├── CartDrawer.jsx
    │   └── Footer.jsx
    └── pages/
        ├── HomePage.jsx
        ├── ShopPage.jsx
        ├── ProductPage.jsx  ← With reviews
        ├── CheckoutPage.jsx ← 3-step, saves order to Supabase
        ├── OrderSuccessPage.jsx
        ├── AboutPage.jsx
        └── ContactPage.jsx
```

---

## ⚡ Setup in 5 Steps

### Step 1 — Clone & Install

```bash
cd paintcraft
npm install
```

### Step 2 — Create Supabase project

1. Go to [supabase.com](https://supabase.com) → New Project
2. Choose a name (e.g. `paintcraft`) and set a password
3. Wait ~2 minutes for it to spin up

### Step 3 — Run the database schema

1. In Supabase Dashboard → **SQL Editor** → **New Query**
2. Paste the contents of `supabase-schema.sql`
3. Click **Run** — this creates tables + seeds all 8 products

### Step 4 — Add your environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in:
```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Find these in Supabase → **Settings** → **API**

### Step 5 — Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) 🎉

---

## 🚀 Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import repo
3. Add environment variables in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Click **Deploy** — done in ~1 minute!

> `vercel.json` is already included so all routes work correctly.

---

## ✅ Features

| Feature | Status |
|---|---|
| Product listing with search + category filter | ✅ |
| Product detail page with reviews | ✅ |
| Add to cart / wishlist | ✅ |
| Cart drawer with qty controls | ✅ |
| Free delivery threshold (₹499) | ✅ |
| 3-step checkout (address → payment → confirm) | ✅ |
| Orders saved to Supabase | ✅ |
| Write reviews (saved to Supabase) | ✅ |
| Cart persists via localStorage | ✅ |
| Order success page | ✅ |
| Responsive layout | ✅ |
| Toast notifications | ✅ |

---

## 🔮 Next Steps (optional upgrades)

- **Admin dashboard** — view/manage orders from Supabase table editor
- **Email confirmation** — use [Resend.com](https://resend.com) + Supabase Edge Functions
- **Razorpay / Stripe** — real payment gateway
- **Auth** — Supabase Auth for user accounts & order history
- **Image uploads** — Supabase Storage for real product photos
- **Custom domain** — connect via Vercel Domains settings

---

## 🛠 Tech Stack

- **React 18** + **Vite** — fast frontend
- **React Router v6** — page routing
- **Supabase** — database (PostgreSQL) + Row Level Security
- **react-hot-toast** — notifications
- **Vercel** — hosting + CDN
