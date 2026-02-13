# Replit MD

## Overview

Cacao di Pasqua is a premium Easter egg customization and ordering platform, built as a full-stack TypeScript application. The site is in Brazilian Portuguese and allows customers to personalize chocolate Easter eggs by choosing size, filling, extra ingredients, and adding personal touches like photos. Orders are submitted through a multi-step customizer form and stored in a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **State Management / Data Fetching**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 (using `@tailwindcss/vite` plugin and `@import "tailwindcss"` syntax), with a custom chocolate/cream/red color theme defined via CSS variables in `client/src/index.css`
- **UI Components**: shadcn/ui (new-york style) with Radix UI primitives, stored in `client/src/components/ui/`
- **Animations**: Framer Motion used throughout for page transitions, floating elements, and interactive feedback
- **Fonts**: Playfair Display (headings/serif) and Montserrat (body/sans-serif) loaded from Google Fonts
- **Build Tool**: Vite with React plugin, path aliases configured (`@/` → `client/src/`, `@shared/` → `shared/`, `@assets/` → `attached_assets/`)

### Backend

- **Runtime**: Node.js with TypeScript (via tsx)
- **Framework**: Express 5 running on a plain `http.Server`
- **API Pattern**: RESTful JSON API under `/api/` prefix
- **Development**: Vite dev server middleware is attached to Express for HMR during development; in production, static files are served from `dist/public`
- **Build**: Custom build script (`script/build.ts`) uses Vite for client and esbuild for server, outputting to `dist/`

### API Routes

- `POST /api/orders` — Create a new order (validated with Zod via `insertOrderSchema`)
- `GET /api/orders` — List all orders (ordered by creation date descending)
- `GET /api/orders/:id` — Get a single order by ID

### Database

- **Database**: PostgreSQL (required via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-orm/node-postgres` driver
- **Schema Location**: `shared/schema.ts` — shared between client and server
- **Schema Push**: `npm run db:push` uses `drizzle-kit push` to sync schema to database
- **Tables**:
  - `users` — id (UUID, auto-generated), username (unique), password
  - `orders` — id (UUID, auto-generated), customerName, customerPhone, weight (integer), filling, ingredients (text array), photoUrl (optional), notes (optional), status (default "pending"), createdAt
- **Validation**: Drizzle-Zod generates insert schemas; `insertOrderSchema` omits id/status/createdAt for client submissions
- **Storage Layer**: `server/storage.ts` implements `IStorage` interface via `DatabaseStorage` class using Drizzle queries

### Project Structure

```
client/               # Frontend React app
  index.html          # HTML entry point (Portuguese meta tags)
  src/
    main.tsx          # React entry point
    App.tsx           # Root component with routing
    index.css         # Tailwind imports and custom theme
    components/       # App-specific components (Hero, Navbar, EggCustomizer, etc.)
    components/ui/    # shadcn/ui component library
    hooks/            # Custom React hooks
    lib/              # Utilities (queryClient, cn helper)
    pages/            # Page components (Home, NotFound)
    assets/           # Static image assets (imported in components)
server/               # Backend Express server
  index.ts            # Server entry, middleware setup
  routes.ts           # API route definitions
  storage.ts          # Database access layer
  db.ts               # Drizzle/PostgreSQL connection
  vite.ts             # Vite dev server integration
  static.ts           # Production static file serving
shared/               # Shared code between client and server
  schema.ts           # Drizzle schema + Zod validation
migrations/           # Drizzle migration output directory
script/
  build.ts            # Production build script
```

### Key Commands

- `npm run dev` — Start development server (Express + Vite HMR)
- `npm run build` — Build client (Vite) and server (esbuild) for production
- `npm run start` — Run production build
- `npm run db:push` — Push Drizzle schema changes to PostgreSQL

## External Dependencies

- **PostgreSQL**: Primary database, connected via `DATABASE_URL` environment variable using `pg` (node-postgres) pool
- **Google Fonts**: Playfair Display and Montserrat loaded via CDN in `index.html`
- **YouTube**: Background video embedded via iframe in `VideoBackground` component (video ID: `6jsK0BqMae8`)
- **Replit Plugins**: Development-only Vite plugins for cartographer, dev banner, and runtime error overlay (`@replit/vite-plugin-*`)
- **Session Store**: `connect-pg-simple` is listed as a dependency for PostgreSQL-backed sessions (setup may be in progress)