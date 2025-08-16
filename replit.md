# CryptoTrade Pro

## Overview

CryptoTrade Pro is a full-stack cryptocurrency trading platform built with React, Express, TypeScript, and PostgreSQL. The application provides users with the ability to view cryptocurrency prices, create accounts, purchase cryptocurrencies, manage portfolios, and track trading history. The platform features a modern UI built with Tailwind CSS and shadcn/ui components, real-time price updates, and a complete trading workflow from authentication to payment processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Context for authentication state, TanStack Query for server state management
- **UI Framework**: Tailwind CSS with shadcn/ui component library using Radix UI primitives
- **Form Management**: React Hook Form with Zod validation for type-safe form handling
- **CSS Architecture**: CSS Variables for theming with dark mode support

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API structure with JSON responses
- **Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot module replacement with Vite middleware in development

### Data Layer
- **ORM**: Drizzle ORM for type-safe database interactions
- **Database**: PostgreSQL with Neon Database serverless connection
- **Schema**: Three main entities - users, portfolios, and transactions
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development and PostgreSQL for production
- **Migrations**: Drizzle Kit for database schema migrations

### Authentication System
- **Strategy**: Simple email/password authentication without sessions
- **Storage**: User state persisted in localStorage for client-side authentication
- **Validation**: Zod schemas for login/signup data validation
- **Security**: Password validation with strength indicators

### Trading Workflow
- **Crypto Data**: Static cryptocurrency data with mock prices and changes
- **Purchase Flow**: Multi-step process (crypto selection → order confirmation → payment details → success)
- **Payment Processing**: Mock payment form with card details validation
- **Portfolio Management**: Real-time portfolio tracking with purchase history

### UI/UX Design
- **Design System**: Consistent component library with variants for different use cases
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Animation**: CSS transitions and animations for smooth user interactions
- **Theme**: Professional blue color scheme with custom CSS variables

### Development Tools
- **Build System**: Vite for fast development and optimized production builds
- **Code Quality**: TypeScript for type safety, ESLint for code standards
- **Development Experience**: Hot reload, error overlays, and development banners
- **Path Mapping**: TypeScript path aliases for cleaner imports

## External Dependencies

### Database
- **Neon Database**: Serverless PostgreSQL database for production
- **Connection**: @neondatabase/serverless for database connectivity
- **ORM**: Drizzle ORM with PostgreSQL dialect for database operations

### UI Components
- **Radix UI**: Comprehensive set of accessible, unstyled components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI

### Form Management
- **React Hook Form**: Performance-focused form library
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Data Fetching
- **TanStack Query**: Powerful data fetching and caching library
- **Fetch API**: Native browser fetch for HTTP requests

### Development Tools
- **Vite**: Next-generation frontend tooling for development and build
- **TypeScript**: Static type checking for JavaScript
- **PostCSS**: CSS processing with autoprefixer support

### Fonts and Assets
- **Google Fonts**: Inter font family for modern typography
- **Unsplash**: Stock images for cryptocurrency logos and backgrounds

### Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Development tooling integration