---
description: Read this before creating or modifying UI components in the project.
---

# UI Components - shadcn/ui Guidelines

This document provides guidelines for building the user interface using shadcn/ui components in the Link Shortener App.

## Overview

**shadcn/ui** is the exclusive component library for this application. All UI elements must be built using shadcn/ui components. No custom UI components should be created.

### Font Standard

**Geist** is the standard font family for this application. The project uses:

- **Geist Sans** (`--font-geist-sans`) - Primary UI font
- **Geist Mono** (`--font-geist-mono`) - Code and monospace content

Both fonts are loaded via Next.js Google Fonts integration and automatically applied globally. No additional font configuration is needed in components.

## Core Requirements

### Component Library

- **shadcn/ui** is the only permitted component library
- All UI elements must use shadcn/ui components
- Do NOT create custom components; use existing shadcn/ui components instead
- Components are located in the `components/ui/` directory

### Installation & Import Pattern

When adding a new shadcn/ui component:

```bash
npx shadcn-ui@latest add <component-name>
```

This automatically generates the component in `components/ui/` with proper TypeScript types and Tailwind styling.

### Component Import

All shadcn/ui components are imported from the local `components/ui/` directory:

```typescript
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
```

Do NOT import directly from npm packages like `@radix-ui/*` or similar. Always use the generated local components.

## Common Components & Usage

### Button

```typescript
import { Button } from '@/components/ui/button';

<Button>Click Me</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive">Delete</Button>
<Button disabled>Disabled</Button>
```

### Input & Forms

```typescript
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="Enter email" />
</div>
```

### Card

```typescript
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
  <CardFooter>
    {/* Footer content */}
  </CardFooter>
</Card>
```

### Dialog & Modal

```typescript
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

<Dialog>
  <DialogTrigger>Open Dialog</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
    </DialogHeader>
    {/* Content */}
  </DialogContent>
</Dialog>
```

## Styling Guidelines

### Tailwind CSS

- All shadcn/ui components use Tailwind CSS v4 for styling
- Extend component styling using Tailwind classes on wrapper elements
- Do NOT modify component `className` directly; instead, wrap components or use CSS modules for additional styling

```typescript
// Good: Wrap component in a container
<div className="w-full max-w-md">
  <Input placeholder="Fullwidth input" />
</div>

// Avoid: Adding classNames to component directly (if not explicitly supported)
<Input className="custom-class" />
```

### Dark Mode

- All components automatically support dark mode through Tailwind's dark mode configuration
- Ensure responsive design works in both light and dark themes
- Use Tailwind's `dark:` prefix for theme-specific styling when needed

## Best Practices

### 1. **Use Composition Over Nesting**

Prefer composing shadcn/ui components rather than nesting complex structures:

```typescript
// Good: Clear composition
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>

// Avoid: Deeply nested divs
<Card>
  <div className="p-6">
    <h2>Title</h2>
    <p>Content</p>
  </div>
</Card>
```

### 2. **Leverage Component Variants**

Most shadcn/ui components support variants for different styles (e.g., `Button` has `variant`, `size`, `disabled`):

```typescript
<Button variant="outline" size="lg" disabled={isLoading}>
  {isLoading ? 'Loading...' : 'Submit'}
</Button>
```

### 3. **Type Safety**

All shadcn/ui components are fully typed. Import prop types when needed:

```typescript
import { Button } from "@/components/ui/button";
import type { ButtonProps } from "@/components/ui/button";

interface MyComponentProps extends ButtonProps {
  customProp?: string;
}
```

### 4. **Accessibility**

shadcn/ui components follow WAI-ARIA standards. Always:

- Use semantic HTML elements (`<button>`, `<input>`, `<label>`)
- Provide proper `id` and `htmlFor` attributes for form controls
- Use ARIA attributes when required (e.g., `aria-label`, `aria-disabled`)

```typescript
<Label htmlFor="username">Username</Label>
<Input id="username" placeholder="Enter username" />
```

## When to Add New Components

If a required component is not yet in the project:

1. **Check the [shadcn/ui component library](https://ui.shadcn.com/)** to ensure it exists
2. **Run**: `npx shadcn-ui@latest add <component-name>`
3. **Test** the component in the application
4. **Import** from `@/components/ui/` in your code

Never create a custom component if a shadcn/ui equivalent exists.

## Prohibited

- ❌ Creating custom UI components (use shadcn/ui instead)
- ❌ Importing components from external UI libraries (except shadcn/ui)
- ❌ Using unstyled HTML elements for complex UI (wrap them with shadcn components)
- ❌ Modifying generated component source files in `components/ui/` (regenerate if needed)
