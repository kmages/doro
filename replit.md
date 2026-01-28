# DoroMind Website

## Overview
This is a rebuild of the DoroMind.com marketing website, migrated from Webflow. DoroMind is a mental health service provider that partners with families to treat schizophrenia, bipolar, and related brain disorders.

## Current State
The website is fully functional with all sections from the original site:
- Header with navigation and CTAs
- Hero section with main value proposition
- Testimonials carousel with auto-rotation
- Features section (3 cards highlighting key differentiators)
- "Healing is a team sport" section
- Approach section with numbered methodology items
- Mobile app download section with QR code
- FAQ accordion section
- Footer with company links

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Express.js (minimal, as this is primarily a static marketing site)
- **UI Components**: shadcn/ui components

## Project Structure
```
client/
├── public/
│   └── images/          # All DoroMind assets (logo, hero, features, etc.)
├── src/
│   ├── components/ui/   # shadcn/ui components
│   ├── pages/
│   │   └── home.tsx     # Main landing page with all sections
│   ├── App.tsx          # Router setup
│   └── index.css        # Design tokens (purple/violet theme)
server/
└── routes.ts            # API routes (minimal for static site)
```

## Design System
- **Primary Color**: Purple/Violet (hsl 263 70% 50%)
- **Font**: Inter
- **Theme**: Light mode with purple accents

## External Links
All CTAs link to the external DoroMind app:
- Get Started / Quiz: https://app.doromind.com/quiz
- Login: https://app.doromind.com
- iOS App: https://apps.apple.com/us/app/doro-mind/id6670178468
- Android App: https://play.google.com/store/apps/details?id=com.doromind.app
- Learn More: https://www.doromind.com/approach
