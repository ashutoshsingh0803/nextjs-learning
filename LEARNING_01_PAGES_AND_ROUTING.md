# Pages and Routing in Next.js

## Overview
Next.js uses a **file-based routing system** where the folder structure in `src/app/` automatically creates routes. Each folder is a route segment, and `page.tsx` files define what's displayed.

## Key Concepts

### 1. **File-Based Routing**
- Folder structure = URL path
- `src/app/page.tsx` → `/` (home page)
- `src/app/about/page.tsx` → `/about`
- `src/app/products/details/page.tsx` → `/products/details`

### 2. **Layouts**
- `layout.tsx` wraps child routes with shared UI
- Layouts wrap their child pages and other layouts
- Each layout can have its own styling and structure
- Example: A navbar in the root layout appears on all pages

### 3. **Dynamic Routes**
- Use `[param]` syntax to create dynamic segments
- `src/app/blog/[id]/page.tsx` → `/blog/1`, `/blog/2`, etc.
- Access params with `params` prop: `{ params: { id } }`

### 4. **Route Groups**
- Parentheses `()` create route groups without affecting the URL
- Organize routes without changing structure
- Example: `(auth)` folder groups auth-related pages

### 5. **Special Files**
- **`page.tsx`** - The actual page UI component
- **`layout.tsx`** - Persistent UI wrapper for this segment and children
- **`error.tsx`** - Error boundary for this segment
- **`loading.tsx`** - Loading UI for this segment (Suspense)
- **`not-found.tsx`** - Custom 404 page for this segment

## Example Project Structure

```
src/app/
├── layout.tsx           # Root layout (navbar, footer)
├── page.tsx             # Home page (/)
├── about/
│   └── page.tsx         # About page (/about)
├── blog/
│   ├── page.tsx         # Blog list (/blog)
│   ├── [id]/
│   │   ├── page.tsx     # Dynamic blog post (/blog/1, /blog/2)
│   │   └── layout.tsx   # Layout for blog posts
│   └── layout.tsx       # Layout for blog section
├── (auth)/              # Route group (no URL impact)
│   ├── login/
│   │   └── page.tsx     # Login page (/login)
│   └── signup/
│       └── page.tsx     # Signup page (/signup)
└── admin/
    ├── page.tsx         # Admin dashboard (/admin)
    ├── error.tsx        # Error boundary for admin
    └── loading.tsx      # Loading state for admin
```

## Routing Examples

### Static Page
```tsx
// src/app/about/page.tsx
export default function About() {
  return <h1>About Us</h1>;
}
// URL: /about
```

### Dynamic Page
```tsx
// src/app/blog/[id]/page.tsx
export default function BlogPost({ params }: { params: { id: string } }) {
  return <h1>Blog Post #{params.id}</h1>;
}
// URL: /blog/1, /blog/2, etc.
```

### Layout Wrapper
```tsx
// src/app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <nav>Navigation Bar</nav>
        {children}
        <footer>Footer</footer>
      </body>
    </html>
  );
}
```

## URL Generation
- `/` → `src/app/page.tsx`
- `/about` → `src/app/about/page.tsx`
- `/blog` → `src/app/blog/page.tsx`
- `/blog/1` → `src/app/blog/[id]/page.tsx` (with `params.id = "1"`)
- `/login` → `src/app/(auth)/login/page.tsx`

## Navigation
Use the `Link` component for client-side navigation:
```tsx
import Link from 'next/link';

export default function Home() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blog/1">Blog Post 1</Link>
    </nav>
  );
}
```

## Important Notes
- **Nested layouts** compound – each parent layout wraps its children
- **Dynamic segments** can have **multiple levels**: `[category]/[id]`
- **Catch-all routes** use `[...slug]` to match any number of segments
- **Optional catch-all** uses `[[...slug]]` to match with or without segments
