# Doro Mind

## Overview

Doro Mind is a mental health support platform focused on helping families treat schizophrenia, bipolar disorder, and related brain disorders. The application is built as a full-stack web application with a React frontend and Express backend, using PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Build Tool**: Vite for development and production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and data fetching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming (purple/violet theme for DoroMind branding)
- **Animations**: Framer Motion for page transitions and interactive elements

### Backend Architecture
- **Framework**: Express.js (v5) running on Node.js
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API with `/api` prefix for all routes
- **Build Process**: Custom esbuild script bundles server code for production, Vite handles client builds

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` - shared between frontend and backend
- **Migrations**: Drizzle Kit manages database migrations in `/migrations` directory
- **Development Storage**: MemStorage class provides in-memory storage for development/testing
- **Session Storage**: connect-pg-simple for PostgreSQL-backed sessions

### Project Structure
- `/client` - React frontend application
- `/server` - Express backend API
- `/shared` - Shared types, schemas, and utilities between frontend and backend
- `/script` - Build scripts

### Key Design Patterns
- **Shared Schema**: Database schema defined once in `/shared/schema.ts` and used by both frontend (for type safety) and backend (for database operations)
- **Zod Validation**: Drizzle-zod generates Zod schemas from database tables for runtime validation
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared code

## External Dependencies

### Database
- PostgreSQL database (connection via `DATABASE_URL` environment variable)
- Drizzle ORM for type-safe database queries
- connect-pg-simple for session management

### UI/Component Libraries
- Radix UI - Headless, accessible component primitives
- Shadcn/ui - Pre-built component library using Radix
- Lucide React - Icon library
- React Icons - Additional icon sets (Apple, Google Play icons)
- Embla Carousel - Carousel/slider functionality

### Build & Development
- Vite with React plugin for frontend development
- esbuild for server bundling
- Tailwind CSS with PostCSS for styling
- TypeScript for type checking across the stack

### Utilities
- date-fns for date manipulation
- class-variance-authority (CVA) for component variant management
- clsx and tailwind-merge for conditional className handling