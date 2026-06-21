# Mohit Tajane — Portfolio

This repository contains a Next.js + Tailwind CSS portfolio template for Mohit Tajane. It is optimized for performance, SEO, and deployment on Vercel.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Run dev server:

```bash
npm run dev
```

Add your resume and profile photo:

- Place your resume at `public/Mohit Ashok Tajane Resume.pdf` (the site links to `/Mohit%20Ashok%20Tajane%20Resume.pdf`).
- Place your profile photo at `public/profile.jpg`.
Environment variables

- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_GITHUB_USERNAME` and `NEXT_PUBLIC_SITE_URL`.

Local finalize checklist

- Replace placeholder content in `components/About.js`, `components/Experience.js`, and `components/Projects.js` with your real CGPA, internships, certifications, project links, and descriptions.
- Add real project screenshots to `public/` and update `components/Projects.js` `img` values.
- Add your profile photo to `public/profile.svg` (or replace the SVG with a real image named `profile.jpg` and update `components/Hero.js`).

GitHub stats

- To enable the contributions graph, set `NEXT_PUBLIC_GITHUB_USERNAME` to your GitHub username and restart the dev server.

Deployment

- Deploy to Vercel by connecting this repository. Set the same environment variables on Vercel. The app is optimized for Vercel with Next.js defaults.

Vercel deployment steps

1. Push this repo to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. In the Vercel project settings -> Environment Variables, add `NEXT_PUBLIC_GITHUB_USERNAME` and `NEXT_PUBLIC_SITE_URL`.
4. Deploy — Vercel will build using Next.js defaults.

If you want, I can help connect and deploy once you give repo access.
