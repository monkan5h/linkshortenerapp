---
description: Read this before implementing server actions for data mutations in the project.
---

# Server Actions Instructions

Server actions handle all data mutations in the Link Shortener App. Follow these standards to ensure consistency, type safety, and security.

## Core Principles

- **All data mutations must use server actions** — never mutate data directly from client components
- **Server actions are called from client components** — client components invoke actions, actions perform mutations
- **Type safety first** — validate all inputs with Zod and use proper TypeScript types
- **Security checks required** — all server actions must verify user authentication before database operations
- **Return error/success objects** — never throw errors; instead return an object with `error` or `success` properties

## File Organization

### Naming Convention

- Server action files must be named `actions.ts`
- Colocate `actions.ts` with the component directory that calls it

### Directory Structure Example

```
components/
  links/
    LinkForm.tsx          # Client component
    actions.ts            # Server actions called by LinkForm
  header/
    Header.tsx            # Client component
    actions.ts            # Server actions called by Header
```

## Implementation Pattern

### 1. Define Types (Not FormData)

Always use explicit TypeScript types, never the FormData type:

```typescript
// ✓ DO THIS
type CreateLinkInput = {
  originalUrl: string;
  customSlug?: string;
};

// ✗ DO NOT USE FormData
type CreateLinkInput = FormData;
```

### 2. Validate with Zod

All inputs must be validated using Zod schemas:

```typescript
import { z } from "zod";

const createLinkSchema = z.object({
  originalUrl: z.string().url("Invalid URL"),
  customSlug: z.string().optional(),
});

type CreateLinkInput = z.infer<typeof createLinkSchema>;
```

### 3. Check User Authentication

Every server action must verify the user is logged in:

```typescript
"use server";

import { auth } from "@clerk/nextjs/server";
import { createLink } from "@/data/links";

export async function createLinkAction(input: CreateLinkInput) {
  // Always check authentication first
  const { userId } = await auth();
  if (!userId) {
    return { error: "Unauthorized" };
  }

  // Validate input
  const validatedInput = createLinkSchema.parse(input);

  // Use data helper functions (not direct drizzle)
  const result = await createLink(userId, validatedInput);
  return { success: result };
}
```

### 4. Use Data Helper Functions

Database operations must go through helper functions in `/data/` directory:

```typescript
// ✓ data/links.ts - Helper function that wraps Drizzle
export async function createLink(userId: string, input: CreateLinkInput) {
  return db
    .insert(links)
    .values({
      userId,
      originalUrl: input.originalUrl,
      customSlug: input.customSlug,
    })
    .returning();
}

// ✓ components/links/actions.ts - Server action uses the helper
export async function createLinkAction(input: CreateLinkInput) {
  const { userId } = await auth();
  if (!userId) return { error: "Unauthorized" };

  const validatedInput = createLinkSchema.parse(input);
  const result = await createLink(userId, validatedInput);
  return { success: result };
}
```

### 5. Call from Client Components

Client components call server actions with `'use client'`:

```typescript
'use client';

import { createLinkAction } from './actions';

export function LinkForm() {
  async function handleSubmit(formData: FormData) {
    const url = formData.get('url') as string;
    const result = await createLinkAction({ originalUrl: url });
    // Handle result
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
    </form>
  );
}
```

## Complete Example

### components/links/LinkForm.tsx

```typescript
'use client';

import { createLinkAction } from './actions';

export function LinkForm() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const url = formData.get('url') as string;

    const result = await createLinkAction({ originalUrl: url });

    if (result.error) {
      // Show error message
      console.error(result.error);
    } else if (result.success) {
      // Show success and handle data
      console.log(result.success);
    }
  }

  return <form onSubmit={handleSubmit}>{/* ... */}</form>;
}
```

### components/links/actions.ts

```typescript
"use server";

import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { createLink } from "@/data/links";

const createLinkSchema = z.object({
  originalUrl: z.string().url(),
});

type CreateLinkInput = z.infer<typeof createLinkSchema>;

export async function createLinkAction(input: CreateLinkInput) {
  const { userId } = await auth();
  if (!userId) {
    return { error: "Unauthorized" };
  }

  try {
    const validatedInput = createLinkSchema.parse(input);
    const result = await createLink(userId, validatedInput);
    return { success: result };
  } catch (error) {
    return { error: "Failed to create link" };
  }
}
```

## Error Handling Pattern

Server actions must never throw errors. Instead, return an object with either `error` or `success` property:

```typescript
// ✓ CORRECT - Return error/success object
export async function myAction(input: MyInput) {
  if (!condition) {
    return { error: "Something went wrong" };
  }

  const result = await someOperation();
  return { success: result };
}

// ✗ WRONG - Do not throw
export async function myAction(input: MyInput) {
  if (!condition) {
    throw new Error("Something went wrong");
  }
}
```

This pattern ensures errors are handled gracefully on the client without try/catch blocks.

## Key Checklist

- [ ] File named `actions.ts` and colocated with component
- [ ] All inputs have explicit TypeScript types (no FormData type)
- [ ] Zod schema defined and used for validation
- [ ] Authentication check (`auth()` from Clerk) before DB operations
- [ ] Database operations use helper functions from `/data/`
- [ ] No direct Drizzle queries in server actions
- [ ] Return `{ error: string }` or `{ success: data }` instead of throwing
- [ ] Proper error and success feedback on client
