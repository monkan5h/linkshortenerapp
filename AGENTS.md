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

## Document Guide

This document is organized with agent instructions split into separate markdown files for clarity and maintainability:

For detailed guidelines on specific topics, refer to the modular documentation in the `/docs` directory:

- [Authentication](/docs/authentication.md) - Clerk authentication, route protection, and access control
- [UI Components](/docs/ui-components.md) - shadcn/ui component guidelines and best practices

### ⚠️ CRITICAL: ALWAYS Read Relevant Docs Before Coding

**It is INCREDIBLY IMPORTANT to ALWAYS read the relevant individual instructions file within the `/docs` directory BEFORE generating any code.** These files contain essential patterns, standards, and requirements specific to each feature area. Failing to consult them first will result in code that does not follow project conventions and may require rework.

## Core Principles

When assisting with this project, adhere to these core principles:

### 1. **Type Safety First**

- Use TypeScript's strict mode throughout
- Avoid `any` types unless absolutely necessary (and document why)
- Use generics to create reusable, type-safe utilities
- Properly type React components and hooks

### 2. **Consistency**

- Follow the existing code style and patterns
- Maintain consistent file and folder naming conventions
- Use the same patterns for similar features across the codebase
- Adhere to this configuration for all new code

### 3. **Performance & Optimization**

- Leverage React Server Components for data fetching
- Use dynamic imports for code splitting
- Optimize images with Next.js Image component
- Minimize client-side bundle size

### 4. **User Experience**

- Implement dark mode support with TailwindCSS
- Ensure responsive design for all screen sizes
- Follow Clerk's authentication best practices
- Validate user input on both client and server

### 5. **Maintainability**

- Write clear, self-documenting code
- Add comments for complex logic
- Keep components small and focused
- Use utility functions to reduce code duplication

## Before Implementing

**First and foremost, ALWAYS read the relevant `/docs` file for the feature area you're working on.** This is non-negotiable.

When asked to add features or fix issues:

1. **Consult documentation first** - Read the relevant `/docs/*.md` file immediately
2. **Check existing patterns** - Look at similar code in the project to understand conventions
3. **Understand the architecture** - Review the project structure before making changes
4. **Consider database impact** - Ensure any new features work with the Drizzle ORM schema
5. **Test authentication flows** - Verify auth works correctly for public/protected routes
6. **Validate styling** - Ensure responsive design and dark mode compatibility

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
