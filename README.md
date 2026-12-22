# GlobalCart — marketplace foundation

This is the first source-code foundation for GlobalCart, a multi-vendor marketplace.

## Included
- Responsive Next.js storefront
- Product catalogue pages
- Supabase browser/server client setup
- Email/password sign-in and account page
- Seller application form with server-side validation
- PostgreSQL schema and starter Row Level Security policies

## Not yet production-complete
This project is **not ready to accept real orders or money**. It does not yet include:
- Admin review console and audited role assignment
- Seller product upload UI and image storage policies
- Persistent cart and order creation
- Payment provider integration, webhook verification, refunds or seller payouts
- Shipping labels, customs/tax calculation and tracking
- KYC/AML, fraud monitoring, privacy/consumer terms, moderation and support workflows
- Mobile app builds and app-store release

Do not represent the demo catalogue as real inventory. Do not use third-party trademarks without written authorization.

## Local setup
1. Install Node.js 20.9+ and npm.
2. Create a Supabase project.
3. Copy `.env.example` to `.env.local` and fill the public Supabase URL and anon key.
4. Run `supabase/schema.sql` in Supabase SQL Editor.
5. In Supabase Auth, configure email confirmation and allowed redirect URLs.
6. Run:
   ```bash
   npm install
   npm run dev
   ```
7. Open http://localhost:3000

## Deployment
Deploy the Next.js app to a managed host such as Vercel. Add environment variables in the host dashboard and configure the production URL in Supabase Auth redirect settings. Never put `SUPABASE_SERVICE_ROLE_KEY` in a `NEXT_PUBLIC_` variable or client code.

## Next milestones
1. Admin-only seller approval and role management.
2. Product creation with image storage and moderation.
3. Cart, multi-seller checkout and immutable order snapshots.
4. Choose payment architecture only after legal entity, seller countries, buyer countries and payout jurisdictions are known. Marketplace split payments and cross-border payouts are provider- and country-dependent.
5. Shipping, duties, taxes, refunds and customer support.
6. Mobile app (Expo/React Native) using the same Supabase backend.
