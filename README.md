# Long Lawn Care

Responsive React landing page for Long Lawn Care & Landscape Design.

## Local development

```sh
npm install
npm run dev
```

## Vercel

Import this repository into Vercel. It detects Vite and the `api/estimate.js` serverless function automatically; use `npm run build` as the build command and `dist` as the output directory.

The `Vercel CI` GitHub Actions workflow runs the production build on pull requests and pushes to `main`. Connect the repository in Vercel to get Vercel Preview Deployments for pull requests and production deployments from `main`.

The estimate form sends requests through the Vercel function to Resend. Add `RESEND_API_KEY`, `ESTIMATE_TO_EMAIL`, and `ESTIMATE_FROM_EMAIL` in Vercel Project Settings > Environment Variables. `ESTIMATE_FROM_EMAIL` must use a sender domain verified with Resend. Never expose the Resend API key in a `VITE_` variable or commit it to source control.

For local function testing, link the project with the Vercel CLI, pull the environment variables into the ignored `.env.local` file, then run `npx vercel dev`. The normal Vite dev server does not run Vercel functions.

Photography is loaded from Unsplash. Replace it with approved business photos and verify the contact details before publishing.
