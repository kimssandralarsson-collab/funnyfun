# Friday Night Funkin' Web Player

## Overview

This is a web-based player for Friday Night Funkin' (FNF), a popular rhythm game. The application downloads and serves the official HTML5 build of FNF v0.7.5, providing a modern web interface with game controls, information sections, and a responsive design. The project uses a full-stack TypeScript setup with React on the frontend and Express on the backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for the UI layer
- **Vite** as the build tool and development server with hot module replacement
- **Wouter** for lightweight client-side routing
- **TanStack Query** (React Query) for server state management and data fetching

**UI & Styling**
- **Tailwind CSS** for utility-first styling with a custom dark theme configuration
- **shadcn/ui** component library built on Radix UI primitives (configured via components.json)
- Custom design system with CSS variables for theming, including gaming-inspired neon effects and pixel art styling
- Responsive design with mobile-first approach

**Component Structure**
- Layout components (Header, Footer) for consistent page structure
- Section components (Hero, Features, Controls) for content organization
- Game integration component (GameEmbed) that iframes the FNF HTML5 build
- Reusable UI components from shadcn/ui in the `/components/ui` directory

### Backend Architecture

**Server Framework**
- **Express.js** for HTTP server and API routing
- **TypeScript** with ESM module system for type-safe server code
- Custom Vite middleware integration for development mode with HMR support

**Game Asset Management**
- Automated download system that fetches the official FNF HTML5 build from GitHub releases
- ZIP extraction using `adm-zip` to prepare game files
- Static file serving with custom headers for Cross-Origin Embedder Policy (COEP) and Cross-Origin Opener Policy (COOP) to enable SharedArrayBuffer support

**Development Features**
- Request logging middleware for API monitoring
- Error overlay integration via Replit plugins
- Development banners and cartographer for Replit environment

### Data Storage

**Current Implementation**
- In-memory storage using a `MemStorage` class with a Map-based data structure
- User schema defined with basic fields (id, username, password)
- Storage interface (`IStorage`) designed for future database integration

**Database Preparation**
- **Drizzle ORM** configured for PostgreSQL with schema definitions in `/shared/schema.ts`
- Neon Database serverless driver (`@neondatabase/serverless`) included in dependencies
- Migration system ready via `drizzle-kit` with configuration in `drizzle.config.ts`
- Schema uses UUID primary keys and unique constraints for usernames

### External Dependencies

**Third-Party Services**
- **GitHub Releases**: Source for Friday Night Funkin' HTML5 build downloads (v0.7.5)
- **Neon Database**: Serverless PostgreSQL platform (configured but not yet active)
- **Google Fonts**: Multiple font families loaded (Architects Daughter, DM Sans, Fira Code, Geist Mono)

**Key Libraries**
- **React Hook Form** with Zod validation for form handling
- **Radix UI** primitives for accessible component foundations
- **Lucide React** for iconography
- **class-variance-authority** for component variant management
- **date-fns** for date manipulation

**Development Tools**
- **Replit-specific plugins**: Runtime error modal, cartographer, dev banner
- **PostCSS** with Tailwind and Autoprefixer for CSS processing
- **esbuild** for production server bundling

### Build & Deployment

**Build Process**
1. Frontend: Vite bundles React app to `/dist/public`
2. Backend: esbuild bundles server code to `/dist/index.js`
3. Game files: Downloaded and extracted to `/game` directory on server startup

**Runtime Configuration**
- Development mode uses Vite dev server with middleware mode
- Production mode serves pre-built static files
- Environment-specific behavior based on `NODE_ENV` and `REPL_ID` variables