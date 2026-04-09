# Link Shortener App - Agent Instructions

This file contains coding standards and best practices for LLMs assisting with development on this Next.js link shortener project. These guidelines ensure consistency, maintainability, and quality across the codebase.

## Project Overview

**Link Shortener App** is a modern Next.js application that allows users to create, manage, and track shortened URLs. The application features user authentication, database persistence, and a responsive UI.

### Tech Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **Language**: TypeScript (strict mode)
- **UI Framework**: React 19
- **Styling**: TailwindCSS v4
- **Components**: shadcn/ui
- **Authentication**: Clerk
- **Database**: Drizzle ORM with Neon PostgreSQL
- **Linting**: ESLint (Next.js + TypeScript)

## Common Development Tasks

### Adding a New Page

- Create a new directory in `app/` with `page.tsx`
- Import Clerk auth for protected routes
- Use TailwindCSS for styling
- Follow component composition patterns

### Creating a New Component

- Place in `components/` directory
- Use TypeScript for prop types
- Export as default or named export
- Include proper TypeScript interfaces for props

### Adding Database Schema

- Update schemas in `db/`
- Use Drizzle ORM table definitions
- Create corresponding migrations
- Follow naming conventions for tables and columns

### Form Handling

- Use React's form APIs
- Validate on both client and server
- Consider Zod or similar for schema validation
- Show appropriate error/success states

## Commands Reference

```bash
# Development
npm run dev          # Start development server

# Build & Deploy
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## Important Notes

- **Path aliases**: Use `@/` prefix for imports (configured in tsconfig.json)
- **Environment variables**: Check `.env` file for required configuration
- **Dependencies**: Verify all imports are in package.json before using them
- **Database migrations**: Always create migrations for schema changes
- **Type checking**: Run TypeScript compiler before submitting code

## Questions & Need Help?

Refer to the specific documentation files listed above for detailed information on each aspect of the project. These standards ensure the codebase remains clean, maintainable, and performant.
