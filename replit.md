# Overview

This is a mobile-first Islamic savings application called "SemuaMampuUmrah" (Everyone Can Afford Umrah) built with React, Express.js, and TypeScript. The application allows users to save money toward their Umrah pilgrimage goal through a simple 4-screen flow: dashboard view, deposit amount selection, payment instructions with unique transfer codes, and receipt upload for verification.

The application features a complete savings tracking system with progress visualization, transaction history, and admin verification workflow. It's designed as a Progressive Web App (PWA) with mobile-optimized UI components and Islamic-themed styling.

# User Preferences

Preferred communication style: Simple, everyday language.
Project preparation: User requested GitHub setup for team collaboration and future development.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **Styling**: Tailwind CSS with custom Islamic theme colors and mobile-first responsive design
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with centralized route registration
- **File Handling**: Multer for image upload processing with file type validation
- **Error Handling**: Centralized error handling middleware with structured JSON responses

## Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Database**: PostgreSQL (configured for Neon serverless)
- **Schema**: Shared TypeScript schema definitions between client and server
- **Validation**: Zod schemas for runtime type validation and API contract enforcement
- **Storage Abstraction**: Interface-based storage layer with in-memory implementation for development

## Development Environment
- **Build System**: Vite with React plugin and esbuild for production builds
- **Development**: Hot module replacement with Vite dev server integration
- **TypeScript**: Strict type checking with path mapping for clean imports
- **Linting**: Configured for React and TypeScript best practices

## Mobile-First Design
- **Responsive**: Mobile-first CSS with max-width container (md breakpoint)
- **Touch Optimized**: Large touch targets and mobile-friendly interactions
- **PWA Ready**: Configured for mobile app-like experience
- **Islamic Theme**: Custom color palette with green primary colors and Islamic design patterns

## File Upload System
- **Storage**: Local file system storage with configurable upload directory
- **Validation**: Image-only uploads with 5MB size limit
- **Security**: File type validation and secure filename handling
- **Processing**: Automatic file cleanup and organized storage structure

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **Build Tools**: Vite, esbuild for production builds, TypeScript compiler
- **State Management**: TanStack React Query for server state caching and synchronization

## UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Styling**: Tailwind CSS with PostCSS processing and Autoprefixer
- **Icons**: Lucide React for consistent iconography
- **Utility Libraries**: clsx and tailwind-merge for conditional styling, class-variance-authority for component variants

## Backend and Database
- **Database**: Neon PostgreSQL serverless database (@neondatabase/serverless)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations and schema management
- **Validation**: Zod for schema validation and type safety
- **File Processing**: Multer for multipart form data and file uploads

## Development and Tooling
- **Type Safety**: TypeScript with strict configuration
- **Date Handling**: date-fns for date manipulation and formatting
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Development**: Replit-specific plugins for development environment integration

## Authentication and Security
- **Session Storage**: PostgreSQL-backed session storage
- **File Security**: Type validation and size limits for uploads
- **API Security**: Input validation and sanitization through Zod schemas