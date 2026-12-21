# Ayaz Institute

A responsive academy management dashboard built with Next.js, TypeScript and Tailwind CSS.

## Features

- Admin dashboard with live-style statistics and charts
- Student, teacher, course, attendance, fee, resource and announcement modules
- Role switcher and login experience
- Academy-only AI assistant with server-side request validation
- Responsive desktop, tablet and mobile layouts
- Supabase PostgreSQL migration with RLS-ready tables

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Demo access

The login page is in demo mode and can continue to the dashboard without a Supabase connection.

- Admin: `admin@ayazinstitute.edu`
- Password: `Ayaz@2026`

Do not use demo credentials or production users in deployed environments.

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Add the project URL and public/secret keys.
4. Run `supabase/migrations/202612190001_initial_schema.sql` in the Supabase SQL editor.
5. Configure storage and additional RLS policies for production data.
6. To enable Google sign-in, enable Google under Supabase Authentication providers and add the project URL and public anon key to `.env.local`.

Never expose `SUPABASE_SERVICE_ROLE_KEY` or `OPENAI_API_KEY` in browser code.

## Commands

- `npm run dev` - start development server
- `npm run build` - create a production build
- `npm run start` - run the production build
- `npm run lint` - run ESLint
