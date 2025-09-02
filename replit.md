# Overview

This is a full-stack web application built with React (frontend) and Express.js (backend) that implements a calculator with Arabic/English bilingual support. The application features a modern, responsive design using shadcn/ui components and Tailwind CSS, with PostgreSQL database integration through Drizzle ORM for potential user management functionality.

**Mobile App Configuration:**
- App Name: Calculatrice
- Bundle ID: com.calculator.matinmar.app
- Platforms: iOS and Android via Capacitor
- Updated: September 2, 2025

# User Preferences

Preferred communication style: Simple, everyday language.
Preferred language: Arabic (العربية) for communication and interface elements.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: Custom React hooks for calculator logic, TanStack Query for server state
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API structure with `/api` prefix routing
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Development Setup**: Vite integration for hot module replacement in development

## Data Storage
- **Primary Database**: PostgreSQL with Neon Database serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Type Safety**: Auto-generated TypeScript types from database schema
- **Development Storage**: In-memory storage implementation for local development

## Key Design Patterns
- **Component Architecture**: Modular React components with separation of concerns
- **Custom Hooks**: Encapsulated business logic in reusable hooks (useCalculator, useToast)
- **Storage Abstraction**: Interface-based storage layer allowing different implementations
- **Configuration Management**: Centralized configuration for UI components and build tools

## Authentication & Session Management
- **Session Storage**: PostgreSQL session store with connect-pg-simple
- **User Schema**: Basic user table with username/password fields using UUID primary keys
- **Type Validation**: Zod schemas for input validation and type safety

# External Dependencies

## Core Framework Dependencies
- **@vitejs/plugin-react**: React support for Vite build system
- **wouter**: Lightweight client-side routing library
- **@tanstack/react-query**: Server state management and caching

## UI & Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **lucide-react**: Modern icon library

## Database & Backend
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon
- **drizzle-orm**: Type-safe SQL ORM with PostgreSQL support
- **drizzle-kit**: CLI tools for database migrations and introspection
- **connect-pg-simple**: PostgreSQL session store for Express

## Development Tools
- **tsx**: TypeScript execution engine for development server
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Enhanced error reporting for Replit environment
- **@replit/vite-plugin-cartographer**: Development tooling for Replit integration

## Form & Validation
- **react-hook-form**: Performant forms with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for various schema libraries
- **drizzle-zod**: Auto-generated Zod schemas from Drizzle tables