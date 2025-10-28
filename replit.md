# Tipster - Betting Slip Marketplace

## Overview

Tipster is a betting slip marketplace platform where users can create, buy, and sell betting tips. The platform operates on a unique "pay-on-win" model where buyers only pay for tips that win, with automatic refunds on losing bets. The application features a mobile-first, minimalist design with a focus on visual clarity and user trust through leaderboards, performance metrics, and social proof.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and data fetching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Design System**: "New York" variant of Shadcn/ui with custom spacing, border radius, and color system

**Key Design Principles**:
- Mobile-first responsive design with single-column mobile layouts and multi-column desktop grids
- Minimalist aesthetic with generous white space (Tailwind spacing: 2, 4, 6, 8, 12, 16, 20)
- High-contrast CTAs and bold typography for key messages
- Laconic design language avoiding complex jargon

**Page Structure**:
- Landing: Hero section, how-it-works, features, social proof, leaderboard teaser
- Explore: Unified marketplace with trending slips section and leaderboard visualization
- Slip Detail: Detailed bet information with purchase flow
- Create Slip: Multi-leg bet slip builder
- Dashboard: User activity tracking (purchases and created slips)
- Leaderboard: Tipster rankings with win rates and earnings
- Profile: Individual tipster performance and history
- Wallet: Balance management and transaction history

**Notable UI Patterns**:
- Trending bet slips use flame icons and sales metrics for social proof
- Bet details are hidden (locked) until purchase to protect tipster IP
- Matchup previews show events without revealing specific bets
- Scatter plot leaderboard visualization for graphical tipster overview

### Backend Architecture

**Framework**: Express.js with TypeScript
- **Development Server**: Vite middleware in development mode for HMR
- **Production Build**: Bundled with esbuild for server code, Vite for client assets
- **Session Management**: Prepared for connect-pg-simple session storage
- **API Design**: RESTful endpoints under `/api` prefix

**Storage Layer**:
- **Interface**: `IStorage` abstraction for CRUD operations
- **Development**: In-memory storage implementation (`MemStorage`)
- **Production**: Designed for PostgreSQL via Drizzle ORM
- **Current Implementation**: Basic user management (getUser, getUserByUsername, createUser)

**Current State**: The backend is scaffolded with route registration structure but core application endpoints are not yet implemented. The storage interface provides the foundation for extending with bet slip, transaction, and leaderboard functionality.

### Database Design

**ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` for isomorphic type sharing
- **Migration Strategy**: Drizzle Kit for schema migrations in `/migrations`
- **Validation**: Drizzle-Zod integration for runtime schema validation

**Current Schema**:
- `users` table: id (UUID), username (unique), password
- Additional tables needed: bet_slips, transactions, leaderboard_stats, purchases

**Design Rationale**: Shared schema between client and server enables type-safe API contracts and reduces duplication. PostgreSQL chosen for ACID compliance needed in financial transactions.

### External Dependencies

**Database**:
- Neon Database (serverless PostgreSQL) via `@neondatabase/serverless`
- Connection via `DATABASE_URL` environment variable
- Drizzle ORM for type-safe database queries

**UI Libraries**:
- Radix UI primitives for accessible, unstyled components
- Recharts for data visualization (leaderboard scatter plots, performance charts)
- Embla Carousel for trending slip carousels
- React Icons (Simple Icons) for sport icons
- Lucide React for general iconography

**Development Tools**:
- Replit-specific plugins for development banner, error overlay, and cartographer
- TypeScript with strict mode and ESNext modules
- Path aliases for clean imports (`@/`, `@shared/`, `@assets/`)

**Build Pipeline**:
- Vite for frontend bundling with React plugin
- esbuild for backend bundling
- PostCSS with Tailwind and Autoprefixer
- Separate build outputs: `/dist/public` for client, `/dist` for server

**Notable Integrations**:
- No third-party authentication provider (custom implementation expected)
- No payment gateway integration yet (required for wallet functionality)
- No sports odds API integration (needed for real-time odds data)
- No betting platform API (required for actual bet placement)