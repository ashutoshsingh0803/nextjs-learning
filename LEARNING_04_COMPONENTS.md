# Components: Server & Client in Next.js

## Overview
Next.js 13+ has two types of components: **Server Components** (default) and **Client Components**. Understanding when and how to use each is crucial for building performant Next.js apps.

## Key Concepts

### 1. **Server Components (Default)**
- Run **only on the server**
- Can directly access databases, APIs, and sensitive data
- **No JavaScript sent to browser** for that component
- Cannot use interactive hooks: `useState`, `useEffect`, `useContext`
- Great for fetching data, rendering static/dynamic content

```tsx
// This is a Server Component by default
export default async function ServerComponent() {
  const data = await fetch('...');
  return <div>{data}</div>;
}
```

### 2. **Client Components**
- Run in **the browser**
- Can use hooks: `useState`, `useEffect`, `useReducer`, `useContext`
- Handle user interactions, real-time updates
- Must be marked with `'use client'` directive
- Requires JavaScript to be sent to browser

```tsx
'use client';
import { useState } from 'react';

export default function ClientComponent() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### 3. **When to Use Server Components**
- ✅ Fetch data (no API needed)
- ✅ Access databases directly
- ✅ Use environment variables/secrets safely
- ✅ Keep large dependencies on server
- ✅ Render static content
- ✅ Initial page load without JavaScript

### 4. **When to Use Client Components**
- ✅ Use hooks (`useState`, `useEffect`, etc.)
- ✅ Listen to browser events (`onClick`, `onChange`)
- ✅ Real-time updates and animations
- ✅ Context and custom hooks
- ✅ User interactions
- ✅ Local state management

### 5. **Composition Patterns**

#### **Server Component wrapping Client Component**
```tsx
// Server Component
export default async function Page() {
  const data = await fetchData();
  
  return (
    <div>
      <Header title="My Page" />
      {/* Pass server data to client component */}
      <ClientComponent data={data} />
    </div>
  );
}

// Client Component
'use client';
export function ClientComponent({ data }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div onClick={() => setExpanded(!expanded)}>
      {expanded && <p>{data}</p>}
    </div>
  );
}
```

#### **Client Component using Server Component**
```tsx
// ❌ NOT possible - Client components cannot import Server components
// This will not work!
'use client';
import ServerComponent from './server-component'; // Error!
```

#### **Correct: Pass Server Component as child**
```tsx
// Server Component
export default async function Page() {
  const data = await fetchData();
  
  return (
    <ClientComponent>
      <ServerChild data={data} />
    </ClientComponent>
  );
}

// Client Component (can receive children)
'use client';
export function ClientComponent({ children }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div onClick={() => setExpanded(!expanded)}>
      {expanded && children}
    </div>
  );
}

// Server Component (rendered on server)
async function ServerChild({ data }) {
  return <p>{data}</p>;
}
```

## Component Patterns

### Simple Server Component
```tsx
// No 'use client' = Server Component
export default async function BlogPost({ params }: { params: { id: string } }) {
  const post = await fetchPost(params.id);
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <time>{post.publishedAt}</time>
    </article>
  );
}
```

### Simple Client Component
```tsx
'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

### Server Component with Interactive Client Component
```tsx
// app/page.tsx - Server Component
import { ClientButton } from './client-button';

export default async function Page() {
  const initialData = await fetchData();
  
  return (
    <div>
      <h1>Dashboard</h1>
      <DataDisplay data={initialData} />
      <ClientButton />
    </div>
  );
}

function DataDisplay({ data }) {
  return <p>{data.message}</p>;
}

// app/client-button.tsx - Client Component
'use client';
export function ClientButton() {
  const [clicked, setClicked] = useState(false);
  return (
    <button onClick={() => setClicked(!clicked)}>
      {clicked ? 'Clicked!' : 'Click me'}
    </button>
  );
}
```

### Passing Props Between Server & Client
```tsx
// Server Component
async function Page() {
  const data = await fetchServerData();
  
  return <ClientComponent data={data} />;
}

// Client Component
'use client';
export function ClientComponent({ data }) {
  const [selected, setSelected] = useState(data.id);
  
  return (
    <div>
      <h2>{data.title}</h2>
      <button onClick={() => setSelected(data.id)}>
        Select {data.title}
      </button>
    </div>
  );
}
```

## Common Patterns

### 1. **Fetch in Server, Display in Client**
```tsx
// Server: Fetch data
const data = await fetch('/api/data');

// Pass to Client Component
<InteractiveDisplay data={data} />
```

### 2. **Form with Server Action**
```tsx
'use client';
import { submitForm } from '@/app/actions';

export function ContactForm() {
  return (
    <form action={submitForm}>
      <input name="email" required />
      <button type="submit">Submit</button>
    </form>
  );
}
```

### 3. **List with Client Sorting**
```tsx
'use client';
import { useState } from 'react';

export function ItemList({ items }) {
  const [sorted, setSorted] = useState(false);
  
  const displayItems = sorted ? [...items].sort() : items;
  
  return (
    <div>
      <button onClick={() => setSorted(!sorted)}>
        {sorted ? 'Unsort' : 'Sort'}
      </button>
      {displayItems.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
```

## File Organization

```
src/app/
├── page.tsx                    # Server Component
├── components/
│   ├── server-components/      # Folder for Server Components
│   │   ├── UserProfile.tsx
│   │   └── DataDisplay.tsx
│   └── client-components/      # Folder for Client Components
│       ├── Counter.tsx
│       └── Form.tsx
└── layout.tsx                  # Server Component
```

## Component Boundaries

```
┌─────────────────────────────────┐
│   Server Component (page.tsx)   │  ← Can fetch data
├─────────────────────────────────┤
│  Client Component (Counter)     │  ← Interactive, useState
├─────────────────────────────────┤
│  Server Component (DataDisplay) │  ← Rendered as child
└─────────────────────────────────┘
```

## Key Rules

| Feature | Server | Client |
|---------|--------|--------|
| fetch() async | ✅ | ❌ (use API) |
| Database access | ✅ | ❌ |
| Environment secrets | ✅ | ❌ |
| useState | ❌ | ✅ |
| useEffect | ❌ | ✅ |
| useContext | ❌ | ✅ |
| onClick handlers | ❌ | ✅ |
| Import other Server Components | ✅ | ❌ |

## Best Practices

1. **Default to Server Components** - They're more efficient
2. **Use Client Components at boundaries** - Wrap interactive features
3. **Pass Server data as props** - Not possible to fetch in Client
4. **Use Server Actions** - For form submissions from Client Components
5. **Keep Client Components small** - Minimize JavaScript bundle
6. **Pass Server Component as children** - Composition pattern

## Important Notes

- Server Components are rendered once per request
- Client Components are interactive but send JavaScript to browser
- Mix and match: Server for data, Client for interactivity
- `'use client'` directive marks component and its imports as client-only
- Props must be serializable (JSON) when passed from Server to Client
