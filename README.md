# Suraj Matole — Developer Portfolio

A minimalist, production-ready personal portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Pre-Launch Checklist (Replace Editable Placeholders)

All personal details and remaining placeholders are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

1. **Resume PDF** — Place your PDF in `public/resume.pdf`, set `resumeUrl: '/resume.pdf'`, and set `resumeIsPlaceholder: false`.
2. **Internships** — Update verified dates and responsibilities for Mountreach, Codec Technologies, and Soft Nexis, then set `needsVerification: false`.
3. **Education** — Add exact academic years for JSPM University and Government Polytechnic, Jalna.
4. **Domain URLs** — Update `public/robots.txt` and `public/sitemap.xml` if you deploy to a custom domain.

## Live Contact Form Setup

The contact form validates all fields client-side and **never fakes a successful submission**. To enable real email delivery, copy `.env.example` to `.env` (and add the same variable in Vercel Project Settings → Environment Variables):

- **Option A (Formspree / custom endpoint):**
  ```env
  VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
  ```
- **Option B (Web3Forms):**
  ```env
  VITE_WEB3FORMS_ACCESS_KEY=your_access_key
  ```

## Deployment on Vercel

The repository includes `vercel.json` preconfigured for Vite SPA routing and security/caching headers.

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Add your contact form environment variable(s) if configured.
4. Click **Deploy**.
