# Sourcing Tracker (EPMS)

Ek personal tool jo export sourcing ka pura kaam (Client requirement → Factory RFQ → Rate compare → Client quotation → Order → Delivery tracking) ek jagah manage karta hai. Sirf ek hi user (aap) ke liye — no client/factory login.

Poora business flow aur data model: [`docs/PROJECT-PLAN.md`](./docs/PROJECT-PLAN.md)

## Tech Stack
- **Framework:** Next.js 15 (App Router), PWA-ready
- **Database:** MongoDB (Atlas) + Mongoose
- **Auth:** NextAuth (credentials — sirf aapka apna login)
- **Styling:** TailwindCSS
- **Validation:** Zod

## Getting Started

1. **Install dependencies**
   ```bash
   nvm use 20
   npm install
   ```

2. **Environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in:
   - `MONGODB_URI` — MongoDB Atlas connection string (free tier se shuru kar sakte ho)
   - `NEXTAUTH_SECRET` — `openssl rand -base64 32` se generate karo
   - `NEXTAUTH_URL` — local mein `http://localhost:3000`

3. **Create your login**
   ```bash
   npm run seed:admin -- your@email.com yourPassword "Your Name"
   ```

4. **Run dev server**
   ```bash
   npm run dev
   ```
   `http://localhost:3000/login` par jaake login karo.

## Current Status (Phase 1)
- ✅ MongoDB models: Client, Product, Factory, Requirement (with embedded factory-quote comparison + notes), Order, admin User
- ✅ Login (NextAuth, single user) + all routes protected by middleware
- ✅ PWA manifest scaffold
- ⏳ Next: Requirement creation flow, Compare Rates screen, Client PDF quotation, Order tracking, Dashboard reminders

See `docs/PROJECT-PLAN.md` for full roadmap (Phase 1–8).
