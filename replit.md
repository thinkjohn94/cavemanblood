# CavemanBlood: Primal Nutrition Platform

## Overview

CavemanBlood is a comprehensive web-based primal nutrition platform that teaches men ancestral nutrition principles through interactive content and personalized guidance. The platform combines educational resources, warrior assessment tools, AI-powered primal nutrition advice, meal planning capabilities, progress tracking, and brotherhood community features to help men master ancient nutrition wisdom with modern science.

The application is built as a full-stack TypeScript solution with a React frontend and Express backend, featuring a dark masculine theme targeting male users and focusing on whole foods nutrition, primal health optimization, and ancestral dietary principles.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Component Structure**: Modular component architecture with reusable UI components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints with structured routing
- **Authentication**: Replit Auth integration with session-based authentication
- **Database ORM**: Drizzle ORM for type-safe database operations
- **AI Integration**: Google Gemini AI for nutrition Q&A advisor functionality

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle migrations for database schema versioning
- **Session Storage**: PostgreSQL-backed session store for authentication
- **Data Models**: User profiles, nutrition assessments, meal plans, progress tracking, community posts, and ingredient library

### Authentication and Authorization
- **Provider**: Replit Auth (OpenID Connect based)
- **Session Management**: Server-side sessions with PostgreSQL storage
- **Security**: HTTP-only cookies, CSRF protection, secure session configuration
- **User Flow**: OAuth-based login with automatic user provisioning

### Key Application Features
- **Primal Knowledge Hub**: Interactive articles and educational content on ancestral nutrition
- **Warrior Assessment**: Multi-step primal nutrition assessment with personalized recommendations
- **Primal Wisdom AI**: Contextual AI responses using Gemini 2.5 Pro for ancestral nutrition guidance
- **Hunt Planner**: Meal planning interface with whole foods ingredient database
- **Progress Tracking**: Health metrics and primal nutrition journey tracking with charts
- **Warrior Brotherhood**: Community platform for men mastering primal nutrition

## External Dependencies

### Cloud Services and APIs
- **Neon Database**: Serverless PostgreSQL hosting for primary data storage
- **Google Gemini AI**: Large language model for nutrition Q&A functionality
- **Google Cloud Storage**: File storage for user uploads and static assets
- **Replit Authentication**: OAuth provider for user authentication

### Development and Deployment
- **Replit Platform**: Development environment and hosting infrastructure
- **Vite**: Frontend build tool and development server
- **Drizzle Kit**: Database migration and schema management tool

### UI and Visualization Libraries
- **Radix UI**: Headless UI components for accessibility and functionality
- **Recharts**: Data visualization library for progress charts and analytics
- **Lucide Icons**: Icon library for consistent UI iconography
- **Uppy**: File upload handling for user content

### Utility Libraries
- **Zod**: Runtime type validation for forms and API data
- **date-fns**: Date manipulation and formatting utilities
- **clsx/twMerge**: CSS class name management utilities
- **Wouter**: Lightweight client-side routing solution

The architecture prioritizes type safety, developer experience, and scalability while maintaining a clean separation of concerns between frontend presentation, backend business logic, and external service integrations.