# Harshit Srivastava — Portfolio

A full-stack portfolio site built with Next.js, MongoDB and Framer Motion.
Projects are curated from [github.com/Harshit732](https://github.com/Harshit732)
and the linked Vercel deployments.

## Stack

- **Frontend/Backend:** Next.js 14 (Pages Router), React 18
- **Animation:** Framer Motion (scroll reveals, tilt cards, animated counters, marquee)
- **Database:** MongoDB (via Mongoose) — stores contact form submissions
- **Email:** Resend — sends contact form messages
- **Icons:** react-icons (Feather + Simple Icons sets)
- **Fonts:** Inter + Space Grotesk via `next/font/google`
- **Deployment:** Vercel

## Features

- Animated hero with a live GitHub stats fetch (`api.github.com/users/Harshit732`)
- Scroll-triggered reveal animations throughout
- Animated skill bars and stat counters
- Tilt-on-hover project cards
- Dynamic case-study pages at `/projects/[slug]`, statically generated from
  [data/projects.js](data/projects.js) — add a project there and a page
  appears automatically
- Contact form that saves to MongoDB and emails via Resend
- Auto-scrolling tech marquee, scrollspy nav, top scroll-progress bar,
  cursor-follow glow (desktop only, respects `prefers-reduced-motion`)

## Local development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in:

   ```bash
   MONGODB_URI=mongodb+srv://...
   RESEND_API_KEY=re_...
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

## Editing project content

All project copy, links and ordering live in [data/projects.js](data/projects.js)
(featured, with full case-study pages) and [data/skills.js](data/skills.js)
(stats + skill bars). Nothing else needs to change to add, reorder, or drop a
project.

## Known caveats

- **Resend test mode:** like the sigma-tutorials project, this Resend account
  can currently only deliver to its own owner's inbox. The contact form is
  wired to send to `harshit.sri732@gmail.com` — verify a sending domain (or
  your own address) in the Resend dashboard before relying on it for real
  inquiries from other people.
- **No real headshot:** the hero uses an animated code-card mockup instead of
  a photo, since none was provided. Swap in `components/Hero.js` if you'd
  like a real photo there.

## Environment variables (set these in Vercel too)

- `MONGODB_URI` — MongoDB Atlas connection string
- `RESEND_API_KEY` — Resend API key for the contact form
