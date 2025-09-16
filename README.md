# NeoRide – Futuristic Ride Sharing Web App

NeoRide is a full‑stack ride‑sharing application built with **Next.js**, **Clerk** for authentication, **Firebase** for data storage and optional AI features. This project demonstrates how to build a modern Uber‑style web app with a sleek dark UI, ride booking and a driver dispatch system. The frontend is handcrafted without external CSS frameworks to ensure a unique, futuristic look.

![Preview of NeoRide](preview.png)

- **Refreshed dark theme** – A custom design with neon purple and cyan accents gives NeoRide a distinctive, modern look across all pages. The landing page now includes a hero section with a call‑to‑action and a three‑card feature highlight.
- **Geolocation support** – Passengers can quickly set their pickup point using the browser’s geolocation API by tapping the “Use My Location” button.
- **India‑ready** – Placeholders and pricing are localized for Indian riders (₹ currency) and the tagline emphasises coverage across India.
- **User & driver authentication** – Users sign in via Clerk and can switch between passenger and driver dashboards.
- **Ride booking** – Passengers can request rides by entering origin, destination and selecting Standard or Premium service. An estimated price is calculated on the fly.
- **Map integration** – A map panel (Mapbox) displays route information and ride progress. A graceful fallback is provided when Mapbox is unavailable.
- **Driver dispatch** – A separate driver dashboard lists pending ride requests. Drivers can accept rides and mark them as completed.
- **Ride history** – Users can view active and past rides on their dashboard and account pages. Drivers can see their assigned rides.
- **Reusable components** – A layout component with a navigation bar, buttons, inputs and cards unify the app’s UI.

## Getting started

1. **Install dependencies**

   From the `neo-ride-redesign-app` directory run:

   ```bash
   npm install
   # or
   yarn install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your own keys:

   ```bash
   cp .env.local .env.local
   ```

   You will need a Clerk publishable key, Firebase project credentials, an optional Gemini API key, and a Mapbox access token.

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser. The landing page welcomes you with a hero section and call to action. Sign in to access the passenger dashboard (request rides) or the driver dashboard (accept rides).

## Project structure

```
neo-ride-app/
├─ public/
│  └─ logo.png        # Logo used in the header
├─ src/
│  ├─ components/
│  │  ├─ Layout.tsx   # Shared layout with header/navigation
│  │  └─ Map.tsx      # Wrapper around Mapbox map (with fallback)
│  ├─ lib/
│  │  └─ firestore.ts # Firebase helpers for ride operations
│  ├─ pages/
│  │  ├─ api/
│  │  │  └─ rides/
│  │  │     ├─ index.ts   # Create/list rides
│  │  │     └─ [id].ts    # Get/update a single ride
│  │  ├─ _app.tsx        # App wrapper with ClerkProvider
│  │  ├─ index.tsx       # Landing page
│  │  ├─ dashboard.tsx   # Passenger dashboard
│  │  ├─ driver.tsx      # Driver dashboard
│  │  ├─ account.tsx     # Account summary
│  │  └─ ride/[id].tsx   # Ride detail page
│  └─ styles/
│     └─ globals.css    # Custom CSS utility classes and theme
├─ .env.example         # Environment variable template
├─ package.json         # Dependencies and scripts
├─ next.config.js       # Next.js configuration
├─ tsconfig.json        # TypeScript settings
├─ README.md            # Project documentation
└─ preview.png          # Visual preview of the app
```

## Extending NeoRide

This repository provides a solid foundation for building production‑ready ride‑sharing applications. Potential extensions include:

- **Real‑time geolocation** – Use Firestore real‑time updates or WebSockets to display driver and passenger positions live.
- **Payments integration** – Integrate Stripe or a similar payment processor to handle fare payments securely.
- **AI enhancements** – Use the optional Gemini API to generate ride summaries, suggest destinations or provide customer support.
- **Role management** – Differentiate passengers and drivers via Clerk roles or Firestore custom claims.
- **Mobile responsiveness** – While the site is responsive, consider adding mobile‑first optimizations or turning NeoRide into a PWA.

Feel free to fork the project, submit issues, or contribute improvements. NeoRide aims to be a comprehensive example of building a complex, attractive web application with modern tools.