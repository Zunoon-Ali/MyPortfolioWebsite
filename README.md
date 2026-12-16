# Zunoon Ali Portfolio

Next.js App Router portfolio with an editorial orange and espresso palette, GSAP sections, responsive layout, persisted theme choice, portfolio/blog pages, a small Neon-backed content studio, and a server-side OpenRouter chat endpoint.

## Local development

1. Use Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`, `ADMIN_PASSWORD`, and `OPENROUTER_API_KEY`.
3. From this project folder, run `npm ci` to install the dependencies from the lockfile. If `npm run dev` says `next` is not recognized, this install step has not completed in this folder.
4. Run `npm run db:init` to create the Neon tables (or `npm run db:push` once Drizzle Kit is installed).
5. Run `npm run dev` and open `http://localhost:3000`.

If port 3000 is already occupied, Next.js will print the alternate port it selected (for example, 3001). Open that exact URL, or stop the existing dev server from its original terminal with `Ctrl+C` before starting another one.

The admin editor is at `/admin`. It stores site content as JSON and blog posts in Neon. Use real testimonial copy and profile facts when filling those collections. Keep `.env*` files out of Git; use Vercel project environment variables in production.

## Available commands

- `npm run dev` — Next.js development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript check
- `npm run db:push` — apply the Drizzle schema to the configured database
- `npm run db:init` — create the content tables from the checked-in SQL bootstrap

## Deployment

Deploy the repository as a Next.js project on Vercel. Configure the environment variables from `.env.example`, apply the database schema, and set `NEXT_PUBLIC_SITE_URL` to the production origin. Configure SMTP credentials separately before enabling mail delivery.
