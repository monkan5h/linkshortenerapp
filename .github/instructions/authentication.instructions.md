---
description: Read this before implementing or modifying authentication in the project.
---

# Authentication - Clerk Implementation

This document provides guidelines for implementing authentication in the Link Shortener App using Clerk as the sole authentication provider.

## Overview

**Clerk** is the exclusive authentication provider for this application. No alternative authentication methods should be implemented.

## Core Requirements

### Authentication Provider

- **Clerk** is the only supported authentication method
- All user authentication flows must use Clerk APIs and components
- No custom authentication logic, OAuth alternatives, or other providers are permitted

### Route Protection

#### Protected Routes

- **`/dashboard`** - Accessible only to authenticated users
  - Users must be logged in to view this page
  - Use `useAuth()` or `useUser()` hook to verify authentication state

#### Public Routes

- **`/`** (Homepage)
  - Accessible to both authenticated and unauthenticated users
  - **Redirect Logic**: If user is already logged in, automatically redirect to `/dashboard`
  - Use `useAuth()` or `useUser()` hook to check authentication status and redirect

### Modal Behavior

- **Sign In & Sign Up**: Must always launch as a modal dialog
- Should NOT be full-page routes
- Use Clerk's modal components (e.g., `SignIn()` with `routing="hash"` or modal mode)
- Modals should overlay the current page and allow users to close without losing context

## Implementation Patterns

### Checking Authentication Status

```typescript
import { useAuth, useUser } from '@clerk/nextjs';

// Server-side (App Router)
import { auth, currentUser } from '@clerk/nextjs/server';

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // Handle authenticated request
}

// Client-side
export function MyComponent() {
  const { isSignedIn, userId } = useAuth();
  const user = useUser();

  if (!isSignedIn) {
    return <div>Please sign in</div>;
  }

  return <div>Welcome, {user.user?.firstName}</div>;
}
```

### Protecting Routes

#### Using Middleware (Recommended for Server Components)

Create or update `middleware.ts` at the root level:

```typescript
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware((auth, req) => {
  if (isProtectedRoute(req)) {
    auth().protect();
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
```

#### Using useAuth Hook (Client-side Check)

For client components that need to check auth status and redirect:

```typescript
'use client';

import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function DashboardWrapper() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/');
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded || !isSignedIn) {
    return <div>Loading...</div>;
  }

  return <div>Dashboard content</div>;
}
```

### Homepage Redirect Logic

On the homepage (`app/page.tsx`), redirect logged-in users to dashboard:

```typescript
'use client';

import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push('/dashboard');
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  // Render homepage for unauthenticated users
  return (
    <div>
      <h1>Link Shortener</h1>
      {!isSignedIn && <p>Sign in to create shortened links</p>}
    </div>
  );
}
```

### Sign In & Sign Up Modals

Use Clerk's modal components:

```typescript
import { SignIn, SignUp } from '@clerk/nextjs';

// Sign In modal
export function SignInModal() {
  return (
    <SignIn
      routing="hash"
      signUpUrl="/sign-up"
      redirectUrl="/dashboard"
    />
  );
}

// Sign Up modal
export function SignUpModal() {
  return (
    <SignUp
      routing="hash"
      signInUrl="/sign-in"
      redirectUrl="/dashboard"
    />
  );
}
```

Or create modal-triggering pages:

```typescript
// app/sign-in/[[...sign-in]]/page.tsx
import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return <SignIn />;
}

// app/sign-up/[[...sign-up]]/page.tsx
import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return <SignUp />;
}
```

## Access Control

### User Context

- Access the current user via `useUser()` hook or `currentUser()` function
- Use `userId` to associate resources with specific users
- Store user relationships in the database using Clerk's user IDs

### Logout

- Use Clerk's `signOut()` function from `@clerk/nextjs`
- Signing out will clear Clerk's session automatically

```typescript
import { useClerk } from '@clerk/nextjs';

export function LogoutButton() {
  const { signOut } = useClerk();

  return (
    <button onClick={() => signOut({ redirectUrl: '/' })}>
      Sign Out
    </button>
  );
}
```

## Environment Configuration

Ensure the following environment variables are set in `.env`:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

## Best Practices

1. **Always use Clerk** - Never implement custom authentication
2. **Server-side validation** - Verify authentication on the server for sensitive operations
3. **Type safety** - Use Clerk's provided types for user objects and session states
4. **Error handling** - Gracefully handle cases where Clerk is unavailable or user sessions expire
5. **Performance** - Leverage `isLoaded` state before rendering authenticated content to avoid flashing
6. **Explicit redirects** - Always explicitly redirect logged-in users from public routes
7. **Modal conventions** - Maintain consistent modal behavior across all sign-in/sign-up flows

## Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Clerk + Next.js Guide](https://clerk.com/docs/quickstarts/nextjs)
- [Clerk API Reference](https://clerk.com/docs/reference/backend-api)
