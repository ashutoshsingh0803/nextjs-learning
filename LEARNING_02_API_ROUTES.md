# API Routes in Next.js

## Overview
**API Routes** let you build backend API endpoints in Next.js. Files in `src/app/api/` become HTTP endpoints automatically. You can handle GET, POST, PUT, DELETE requests without a separate backend server.

## Key Concepts

### 1. **File-Based API Routes**
- Files in `src/app/api/` create API endpoints
- `src/app/api/hello/route.ts` → `GET /api/hello`
- Supports GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS
- Each route file exports handler functions

### 2. **Route Handlers**
- Export functions named after HTTP methods: `GET()`, `POST()`, `DELETE()`, etc.
- Receive `Request` and return `Response`
- Access query params, body, headers, cookies

### 3. **Request & Response**
```tsx
export async function GET(request: Request) {
  // Read URL params: request.nextUrl.searchParams
  // Return JSON response
  return Response.json({ message: "Hello" });
}

export async function POST(request: Request) {
  // Parse request body
  const body = await request.json();
  // Process and return response
  return Response.json({ success: true });
}
```

### 4. **Dynamic API Routes**
- Use `[param]` for dynamic segments: `/api/users/[id]`
- Access params in second argument: `{ params: { id } }`

### 5. **HTTP Methods**
- **GET** - Fetch data
- **POST** - Create data
- **PUT** - Update entire resource
- **PATCH** - Partial update
- **DELETE** - Remove data
- **HEAD** - Like GET but no body
- **OPTIONS** - CORS preflight

## Example Project Structure

```
src/app/api/
├── route.ts                    # GET /api
├── hello/
│   └── route.ts                # GET /api/hello
├── users/
│   ├── route.ts                # GET /api/users (list) / POST (create)
│   └── [id]/
│       └── route.ts            # GET /api/users/1, PUT, DELETE
├── posts/
│   ├── route.ts                # GET /api/posts
│   └── [id]/
│       ├── route.ts            # GET /api/posts/1, DELETE
│       └── comments/
│           └── route.ts        # GET /api/posts/1/comments
└── search/
    └── route.ts                # GET /api/search?q=term
```

## Basic API Route Examples

### Simple GET Request
```tsx
// src/app/api/hello/route.ts
export async function GET() {
  return Response.json({ message: "Hello World" });
}
// Access: GET /api/hello
```

### GET with Query Parameters
```tsx
// src/app/api/search/route.ts
export async function GET(request: Request) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');
  
  return Response.json({ query, results: [] });
}
// Access: GET /api/search?q=javascript
```

### POST Request with Body
```tsx
// src/app/api/users/route.ts
export async function POST(request: Request) {
  const body = await request.json();
  
  return Response.json({
    message: "User created",
    data: body
  }, { status: 201 });
}
```

### Dynamic Route with ID
```tsx
// src/app/api/users/[id]/route.ts
interface Params {
  params: { id: string };
}

export async function GET(request: Request, { params }: Params) {
  return Response.json({
    userId: params.id,
    name: "John Doe"
  });
}
// Access: GET /api/users/123
```

### Multiple Methods in One Route
```tsx
// src/app/api/posts/[id]/route.ts
interface Params {
  params: { id: string };
}

export async function GET(request: Request, { params }: Params) {
  return Response.json({ postId: params.id, title: "Blog Post" });
}

export async function PUT(request: Request, { params }: Params) {
  const body = await request.json();
  return Response.json({ message: "Post updated", id: params.id });
}

export async function DELETE(request: Request, { params }: Params) {
  return Response.json({ message: "Post deleted", id: params.id });
}
```

## Handling Errors

```tsx
export async function GET(request: Request) {
  try {
    // Your logic
    return Response.json({ data: "success" });
  } catch (error) {
    return Response.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
```

## Working with Request Data

```tsx
export async function POST(request: Request) {
  // Parse JSON body
  const json = await request.json();
  
  // Get headers
  const contentType = request.headers.get('content-type');
  
  // Get cookies
  const cookie = request.cookies.get('sessionId');
  
  // Get URL parameters
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page');
  
  return Response.json({ received: json });
}
```

## Response Status Codes
- **200** - OK (default)
- **201** - Created (for POST)
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **500** - Server Error

## Important Notes
- API routes run on the **server-side only**
- You can use environment variables safely
- Direct database queries are safe
- Response size limit: 4MB
- Timeout: varies by deployment platform
- CORS headers can be set in responses
