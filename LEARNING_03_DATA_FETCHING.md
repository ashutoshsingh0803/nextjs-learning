# Data Fetching in Next.js

## Overview
**Data Fetching** is how you retrieve data from databases, APIs, or external sources in Next.js. Next.js 13+ uses **Server Components** by default, allowing you to fetch data directly in components with `async/await`.

## Key Concepts

### 1. **Server Components (Default)**
- Components run on the **server only**
- Can fetch data directly without exposing API keys
- Cannot use hooks like `useState`, `useEffect`
- Data is fetched during server-side rendering
- No JavaScript sent to browser for data fetching

### 2. **fetch() API**
Next.js extends the native `fetch()` with:
- **Automatic caching** - Requests are cached by default
- **Revalidation** - Control how often to revalidate cached data
- **Deduplication** - Duplicate requests are merged

```tsx
// Server Component - fetch directly
export default async function Page() {
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();
  return <div>{data.title}</div>;
}
```

### 3. **Caching Strategies**

#### **Static Rendering (Default)**
- Fetch at build time, cache permanently
- Fastest, but data doesn't update until rebuild
```tsx
const res = await fetch('https://api.example.com/data');
```

#### **Revalidation (Incremental Static Regeneration)**
- Cache but revalidate at intervals
- Keeps data fresh without full rebuild
```tsx
// Revalidate every 60 seconds
const res = await fetch('https://api.example.com/data', {
  next: { revalidate: 60 }
});
```

#### **No Cache (Dynamic)**
- Fetch fresh data on every request
- Slowest but always up-to-date
```tsx
// Don't cache - fetch fresh every request
const res = await fetch('https://api.example.com/data', {
  cache: 'no-store'
});
```

### 4. **Client Components with useEffect**
For client-side data fetching, use hooks:
```tsx
'use client';
import { useState, useEffect } from 'react';

export default function Page() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  return <div>{data.title}</div>;
}
```

### 5. **Streaming & Suspense**
Show loading states while data fetches:
```tsx
import { Suspense } from 'react';

function DataComponent() {
  // This can take time to fetch
  const data = await fetchData();
  return <div>{data.title}</div>;
}

export default function Page() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <DataComponent />
    </Suspense>
  );
}
```

## Fetch Patterns

### Server Component - Static Data
```tsx
// src/app/posts/page.tsx
export default async function Posts() {
  // Fetch at build time, cache forever
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}
```

### Server Component - Dynamic Data
```tsx
export default async function Page() {
  // Fetch fresh on every request
  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store'
  });
  const data = await res.json();
  return <div>{data.message}</div>;
}
```

### Server Component - Revalidated Data
```tsx
export default async function Page() {
  // Cache but revalidate every 3600 seconds (1 hour)
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 }
  });
  const data = await res.json();
  return <div>{data.message}</div>;
}
```

### Client Component - With useEffect
```tsx
'use client';
import { useEffect, useState } from 'react';

export default function Page() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return <div>{data.title}</div>;
}
```

### Parallel Requests
```tsx
export default async function Page() {
  // Fetch multiple resources in parallel
  const [postsRes, usersRes, commentsRes] = await Promise.all([
    fetch('https://api.example.com/posts'),
    fetch('https://api.example.com/users'),
    fetch('https://api.example.com/comments'),
  ]);

  const [posts, users, comments] = await Promise.all([
    postsRes.json(),
    usersRes.json(),
    commentsRes.json(),
  ]);

  return <div>...</div>;
}
```

### Sequential Requests (with dependencies)
```tsx
export default async function Page() {
  // Fetch user first
  const userRes = await fetch(`https://api.example.com/users/1`);
  const user = await userRes.json();

  // Then fetch user's posts
  const postsRes = await fetch(
    `https://api.example.com/users/${user.id}/posts`
  );
  const posts = await postsRes.json();

  return <div>{user.name}'s posts: {posts.length}</div>;
}
```

## Error Handling
```tsx
export default async function Page() {
  try {
    const res = await fetch('https://api.example.com/data');
    
    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const data = await res.json();
    return <div>{data.title}</div>;
  } catch (error) {
    return <div>Error loading data: {error.message}</div>;
  }
}
```

## When to Use What

| Method | Use Case |
|--------|----------|
| **Server + Static** | Blog posts, product lists, public data |
| **Server + Revalidate** | Updated every X seconds (news, prices) |
| **Server + No Cache** | Real-time data (user profiles, weather) |
| **Client Component** | User interactions, real-time updates, protected data |
| **Suspense** | Show loading state while fetching |
| **Parallel** | Multiple independent requests |
| **Sequential** | When one request depends on another |

## Important Notes
- **Server Components** are the default - prefer them for data fetching
- **Never expose API keys** in client components - use Server Components
- **Cache** data when possible to improve performance
- **Revalidate** frequently-changing data with appropriate intervals
- **Error handling** is essential in production apps
- **Suspense** provides better UX than loading states
