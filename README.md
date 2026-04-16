# ThelaWala

**Every vendor deserves to be found.**

ThelaWala gives India's street food vendors their first digital identity: a live public page with their menu, location, and WhatsApp number. Free forever. No commission. No app download needed.

---

## What it is

India has over 10 million street food vendors. Most have zero online presence, no website, no listing, nothing. Customers walk past not knowing what's being served, and vendors lose business to restaurants just because they're not discoverable.

ThelaWala fixes that. A vendor signs up in 2 minutes, fills in their stall details, and gets a shareable page that shows up on Google, lets customers find them on a map, and connects them directly on WhatsApp. No middleman. No commission cut.

---

## Features

**For vendors**
- Free account and public stall page
- Toggle open/closed status in real time
- Update today's menu from their phone
- Dashboard with page views, WhatsApp taps, and estimated earnings
- Customer reviews on their stall page

**For customers**
- Browse vendors by area and food type
- See live open/closed status
- Get the vendor's WhatsApp number directly, no app, no delivery fee
- Leave reviews on stall pages

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS, Radix UI (shadcn/ui) |
| Animations | Motion (Framer Motion v12) |
| Routing | React Router DOM v7 |
| Backend | Express 5, vite-plugin-api-routes |
| Database | MySQL, Drizzle ORM |
| Auth | Better Auth |
| State | TanStack Query, Zustand |
| Testing | Vitest, React Testing Library |

---

## Project Structure

```
src/
├── pages/
│   ├── index.tsx           # Landing page
│   ├── vendor-signup.tsx   # Vendor registration
│   ├── vendor-setup.tsx    # Onboarding (stall details)
│   ├── dashboard.tsx       # Vendor dashboard
│   └── stall/[id].tsx      # Public stall page
├── server/
│   ├── api/
│   │   ├── auth/           # Sign up, sign in, sign out, session
│   │   └── vendor/         # Profile, analytics, orders, reviews
│   └── db/
│       ├── schema.ts       # Drizzle schema
│       └── client.ts       # DB connection
├── lib/
│   ├── auth/               # Better Auth client and server config
│   └── useVendorProfile.ts # Vendor profile hook
├── layouts/                # Header, footer, root layout
└── components/ui/          # shadcn/ui components
```

---

## Database Schema

Eight tables:

- **user** / **session** / **account** / **verification** - managed by Better Auth
- **vendor** - stall profile (name, location, menu, WhatsApp, open status, etc.)
- **vendor_analytics** - daily page views and WhatsApp tap counts per vendor
- **vendor_order** - WhatsApp inquiry log
- **vendor_review** - customer ratings and comments

---

## Getting Started

### Prerequisites

- Node.js 22+
- MySQL database

### Setup

```bash
# Install dependencies
npm install

# Copy env file and fill in your DB credentials
cp env.example .env

# Push schema to DB
npx drizzle-kit push

# Start dev server
npm run dev
```

### Environment Variables

```env
NODE_ENV=development
PORT=5173
VITE_APP_NAME=ThelaWala
VITE_PUBLIC_URL=http://localhost:5173
VITE_API_URL=http://localhost:5173/api
```

Database credentials and `BETTER_AUTH_SECRET` are loaded from `/alloc/config.json` at runtime (Nomad alloc config). See `src/server/db/config.ts` and `src/lib/auth/auth.ts` for details.

---

## API Routes

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/sign-up/email` | Register vendor account |
| POST | `/api/auth/sign-in/email` | Sign in |
| POST | `/api/auth/sign-out` | Sign out |
| GET | `/api/auth/get-session` | Current session |
| GET | `/api/vendor/profile` | Get own profile |
| POST | `/api/vendor/profile` | Create profile |
| PUT | `/api/vendor/profile` | Update profile |
| GET | `/api/vendor/analytics` | Vendor analytics |
| POST | `/api/vendor/analytics` | Track view / WhatsApp tap |
| POST | `/api/vendor/orders` | Log order inquiry |
| POST | `/api/vendor/reviews` | Submit review |
| GET | `/api/vendor/public/list` | Public vendor listing |
| GET | `/api/vendor/public/:id` | Public stall data |

---

## Scripts

```bash
npm run dev          # Dev server with HMR
npm run build        # Production build
npm run preview      # Preview production build
npm run test         # Run tests
npm run lint         # ESLint
npm run type-check   # TypeScript check
npm run format       # Prettier
```

---

## License

MIT
