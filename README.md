# LearnEPMS EPMS (Enterprise Procurement Management System)

An enterprise-grade SaaS platform built for export sourcing, handling dynamic product specifications, multi-tenant workflows, and rigorous audit trails.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Database:** PostgreSQL (Supabase) + Prisma ORM
- **Styling:** TailwindCSS
- **Validation:** Zod
- **Architecture:** Clean Architecture (Repository/Service pattern), Domain Events, Unified Activity Engine.

## Getting Started

1. **Install Dependencies**
   ```bash
   nvm use 20
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file (see `.env.example`).
   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/epms"
   NEXT_PUBLIC_SUPABASE_URL="..."
   NEXT_PUBLIC_SUPABASE_ANON_KEY="..."
   ```

3. **Database Setup**
   ```bash
   npx prisma generate
   npx prisma db push
   npx ts-node prisma/seed.ts
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## Architecture Documentation
Refer to `docs/architecture/adr/` for in-depth Architectural Decision Records:
- Multi-Tenancy (ADR-001)
- Activity Engine (ADR-002)
- Dynamic Product Specs (ADR-003)
- Audit & Soft Delete (ADR-005, ADR-006)
