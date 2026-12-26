/** @type {import('next').NextConfig} */
const nextConfig = {
  // NOTE: `output: 'export'` was removed so the site runs as a standard
  // Next.js app on Vercel (serverless/SSR). This enables server route
  // handlers (app/api/*) — required to host the chatbot's secret API key
  // safely. The 3D hero still works (it's client-only via dynamic ssr:false).
  // `npm run build:static` sets STATIC_EXPORT to create ./out (no API routes).
  output: process.env.STATIC_EXPORT === 'true' ? 'export' : undefined,
  trailingSlash: true,
  eslint: {
    // next build runs ESLint, but the FlatCompat-wrapped next/core-web-vitals
    // config fails to serialize (function-valued `parse`), which aborts the
    // Vercel deploy. Linting still runs separately via `npm run lint`.
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['images.unsplash.com', 'source.unsplash.com', 'upload.wikimedia.org'],
    unoptimized: true,
  },
};

export default nextConfig;
