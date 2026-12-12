# Farmlyt AI — Frontend

React + Vite web app for Farmlyt AI, an agricultural AI platform that detects plant/leaf diseases, grades fruits/vegetables/flowers, analyzes soil, and recommends crops and fertilizers. This app is the user-facing dashboard, admin console, and public marketing site, talking to the [farm-backend](../farm-backend) Flask API.

## Features

- **Predictions** — upload images for leaf disease detection, fruit/vegetable/flower grading, plant identification, food grading, and soil analysis
- **Plant Guide & Daily Tips** — browse crop/plant recommendations and farming tips
- **Community** — post and reply in a farmer community feed
- **My Plants** — track and water saved plants
- **Wallet & Plans** — coin-based wallet, pricing plans, Razorpay checkout
- **Developer Portal** — API keys, usage stats, API docs (`/api` route)
- **Shop Registration** — fertilizer shop onboarding with nearby shop discovery
- **Volunteer / Earn Program** — image uploads, referrals, earnings, withdrawals
- **Admin Dashboard** — users, shops, payments, plans, predictions, crops, products, tips, volunteers, withdrawals

## Tech Stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- [React Router 7](https://reactrouter.com/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Axios](https://axios-http.com/) for API calls
- [Framer Motion](https://www.framer.com/motion/) for animation
- [react-markdown](https://github.com/remarkjs/react-markdown) + `remark-gfm` for docs/blog rendering
- [react-helmet-async](https://github.com/staylor/react-helmet-async) for SEO meta tags

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs via Vite (default `http://localhost:5173`). Configure the backend API URL in `src/services/api.js` / your environment as needed.

### Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Generate sitemap, then build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
  components/   Reusable UI components
  layouts/      Page layout wrappers
  pages/        Route-level pages (public, dashboard, admin)
  routes/       App route definitions
  services/     API clients (api.js, blogApi.js)
  hooks/        Custom React hooks
  data/         Static data
  constants/    Shared constants
  utils/        Helper functions
api/
  sitemap.js    Serverless sitemap endpoint
scripts/
  generate-sitemap.mjs   Pre-build sitemap generation
public/         Static assets (images, icons, sitemap, dataset catalog)
```

## API

This app consumes the Farmlyt AI backend API. See [`../api.md`](../api.md) for the full endpoint reference, or the in-app docs at the `/api` route (`src/pages/ApiDocs.jsx`).

## Deployment

Configured for [Vercel](https://vercel.com/) (`vercel.json`), with a custom `middleware.js`. The build step runs `scripts/generate-sitemap.mjs` to regenerate `public/sitemap.xml` before `vite build`.
