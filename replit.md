# Overview

This is a full-stack web application built with React frontend and Express backend, featuring a quiz application with modern UI components. The project uses a monorepo structure with shared schemas and utilities, implementing a complete development and production workflow with database integration capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Library**: Comprehensive shadcn/ui component system with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ESM modules
- **Development**: tsx for TypeScript execution in development
- **Production Build**: esbuild for fast bundling
- **API Structure**: RESTful API with /api prefix routing

## Data Storage Solutions
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: Configured for PostgreSQL with Neon serverless support
- **Schema Management**: Shared schema definitions between frontend and backend
- **Migrations**: Drizzle Kit for database schema migrations
- **Development Storage**: In-memory storage implementation for development/testing

## Authentication and Session Management
- **Session Store**: PostgreSQL-based session storage with connect-pg-simple
- **Session Configuration**: Express sessions with cookie-based authentication
- **User Schema**: Basic user model with username/password authentication

## Development Environment
- **Monorepo Structure**: Shared code between client and server in `/shared` directory
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/)
- **Hot Reload**: Vite development server with HMR
- **Error Handling**: Runtime error overlay for development
- **Replit Integration**: Cartographer plugin for Replit environment

## Build and Deployment
- **Frontend Build**: Vite builds to `/dist/public` for static serving
- **Backend Build**: esbuild compiles server to `/dist` with external package handling
- **Production Serving**: Express serves built frontend assets
- **Environment**: Environment-specific configurations for development/production

# External Dependencies

## Core Technologies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack React Query
- **Build Tools**: Vite, esbuild, TypeScript compiler
- **Backend Runtime**: Express.js, Node.js

## UI and Styling
- **Component Library**: Radix UI primitives (@radix-ui/react-*)
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Utility Libraries**: class-variance-authority, clsx, tailwind-merge
- **Icons**: Lucide React icons

## Database and ORM
- **Database Driver**: @neondatabase/serverless for PostgreSQL
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Validation**: Zod for schema validation, drizzle-zod for integration

## Development Tools
- **Replit Plugins**: @replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer
- **Utilities**: nanoid for ID generation, date-fns for date manipulation

## Additional Libraries
- **Command Palette**: cmdk for command interfaces
- **Carousel**: embla-carousel-react for carousel components
- **Session Management**: connect-pg-simple for PostgreSQL session store