# Nika Aliaksandrava Portfolio

Premium Next.js portfolio site for Nika Aliaksandrava, designed as a product-style personal website rather than a resume page.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion

## Project Structure

- `app/` application routes and layout
- `components/` reusable UI sections and motion primitives
- `data/portfolio.ts` central content/config file
- `public/` static assets including profile placeholder and downloadable resume HTML

## Local Setup

1. Install dependencies with your preferred package manager:
   - `npm install`
   - or `pnpm install`
2. Start development:
   - `npm run dev`
3. Production build:
   - `npm run build`

## Vercel Deployment

1. Import the project into Vercel.
2. Keep the framework preset as `Next.js`.
3. Optionally set `NEXT_PUBLIC_SITE_URL` to your final custom domain.
4. Deploy without changing the output directory.

The app also supports Vercel-provided deployment URLs for metadata through:

- `NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL`
- `NEXT_PUBLIC_VERCEL_URL`

## Content Updates

Most portfolio content can be updated in `data/portfolio.ts`.

Replace these placeholders before publishing:

- Email
- Phone number
- LinkedIn URL
- Optional resume details and supporting copy in `data/portfolio.ts`

The downloadable resume is stored at `public/Nika-Aliaksandrava-Resume.html`.
