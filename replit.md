# DoroMind Website

## Overview
This is the DoroMind.com marketing website. DoroMind is a mental health service provider that partners with families to treat schizophrenia, bipolar, and related brain disorders.

## Pages
- `/` — Home (full landing page)
- `/treatment-options/doro-care` — Doro Care sub-page (complete, from PDF content)
- `/treatment-options/doro-compass` — Doro Compass sub-page (complete)
- `/treatment-options/doro-connect` — Doro Connect sub-page (complete, from doromind.com/connect; AI coaching + community for caregivers)
- `/conditions/psychosis` — Psychosis conditions page (complete, editorial layout with accordion, stage timeline, tag cloud)
- `/about/story` — Our Story brand/about page (complete, from PDF content)
- `/about/careers` — Careers page (two job postings with expandable accordions: Doro Guide, Marketing & Events Manager)
- `/resources/blog` — Blog listing page (6 example posts, filterable by category)
- `/resources/blog/:slug` — Individual blog post page (full article, prev/next nav, related posts)
- `/terms-of-service` — Terms of Service page (exact text from doromind.com, last revised April 24th, 2024)
- `/privacy-policy` — Privacy Policy page (exact text from doromind.com)
- `/waitlist` — Waitlist page (exact content from doromind.com/waitlist; linked from footers only, not main nav)
- `/member-portal-guide` — Member Portal Guide (exact content from doromind.com/member-portal-guide; two tutorial sections with screenshots; linked from footers only, not main nav)

## Current State
The website is a full marketing landing page with all sections matching the approved design:
- Header with sticky navigation (Treatment Options, Conditions, Resources, For Providers, About Doro Mind) + GET SUPPORT / BOOK A CALL CTAs
- Hero section with value proposition
- We Help With section (Psychosis, Schizophrenia, Weight Management, Bipolar Disorder, Clozapine, Family Coaching)
- We Offer section (Doro Care vs Doro Compass)
- Hear From Real Families testimonial carousel (5 testimonials, auto-rotating)
- Stats section (50-60%, 1 in 20, 50%)
- Finding the Right Support section with quiz CTA
- Meet Clinical Director section (Dr. Robert Laitman, MD)
- Meet Founders section (Mimi Liu & Brady Richards)
- Feature Pillars (3 columns: lived experience, here for you, your needs)
- Help that is Helpful section (dark card with 5 feature bullets)
- Doro Care section (with bullet list, "EXPLORE DORO CARE >")
- Doro Compass section (with bullet list, "EXPLORE DORO COMPASS >")
- The Doro Mind Difference comparison table (Standard vs Doro Compass vs Doro Care)
- How It Works (3 numbered steps)
- Mobile App Download section (iOS + Android)
- Contact Us form (First Name, Last Name, Email, Phone, Message, mailing list checkbox)
- FAQ accordion (7 questions)
- Our Location section (83 South Bedford Rd, Suite 201, Mt. Kisco, NY 10549)
- Footer (logo, address, phone, links, contact mini-form, Privacy Policy / Terms)

## Images
- Hero section: real art asset added (`Hero-image-homepage2x_1773696220635.png` — couple looking at phone, pre-cut with transparent background)
- All other images are still placeholder-colored divs. Real art assets to be added later.

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Express.js (minimal, static marketing site)
- **UI Components**: shadcn/ui components
- **PWA**: manifest.json + service worker (sw.js)
- **Analytics**: Google Analytics (awaiting VITE_GA_MEASUREMENT_ID secret)

## Project Structure
```
client/
├── public/
│   ├── images/          # DoroMind assets (to be added)
│   ├── manifest.json    # PWA manifest
│   ├── sw.js            # Service worker
│   └── robots.txt       # SEO
├── src/
│   ├── components/ui/   # shadcn/ui components
│   ├── lib/
│   │   └── analytics.ts # Google Analytics helper
│   ├── hooks/
│   │   └── use-analytics.tsx
│   ├── data/
│   │   └── blog-posts.ts         # Blog post data (6 example posts)
│   ├── pages/
│   │   ├── home.tsx               # Main landing page (FAQPage JSON-LD schema)
│   │   ├── doro-care.tsx
│   │   ├── doro-compass.tsx
│   │   ├── for-providers.tsx      # Referral form, POST /api/referrals
│   │   ├── about/
│   │   │   ├── our-story.tsx
│   │   │   └── careers.tsx        # Job postings accordion
│   │   └── resources/
│   │       ├── blog.tsx           # Blog listing with category filter
│   │       └── blog-post.tsx      # Individual article + related posts
│   ├── App.tsx          # Router setup
│   └── index.css        # Design tokens (dark forest green + orange theme)
server/
└── routes.ts            # API routes (minimal for static site)
```

## Design System
- **Primary Color**: Dark Forest Green (#1a2d22 / hsl 155 35% 18%)
- **Accent/CTA**: Warm Orange (#f09343 / hsl 27 85% 60%)
- **Background**: Cream (#f5f0e6 / hsl 38 28% 95%)
- **Dark Sections**: #243d2e, #2d4a38
- **Font**: Inter

## External Links
All CTAs link to the external DoroMind app:
- Get Started / Quiz: https://app.doromind.com/quiz
- Login / Book a Call: https://app.doromind.com
- iOS App: https://apps.apple.com/us/app/doro-mind/id6670178468
- Android App: https://play.google.com/store/apps/details?id=com.doromind.app

## Company Info
- Address (footer): 418 Broadway, #5249, Albany, NY 12207
- Address (location section): 83 South Bedford Rd, Suite 201, Mt. Kisco, NY 10549
- Phone: (888) 535-3676
