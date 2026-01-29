# API Routes - Practice Exercises

## Exercise 1: Create Basic API Endpoints
**Difficulty:** Easy | **Time:** 15 minutes

Create simple GET API endpoints:
- `/api/status` - Returns server status
- `/api/info` - Returns app information
- `/api/time` - Returns current server time

**What to do:**
1. Create folder structure:
   ```
   src/app/api/
   ├── status/route.ts
   ├── info/route.ts
   └── time/route.ts
   ```
2. Each endpoint should export a `GET` function
3. Return JSON with appropriate data
4. Test with browser or API client (curl, Postman)

**Example response:**
```json
GET /api/status → { "status": "ok", "uptime": "2 hours" }
```

---

## Exercise 2: Query Parameters & Filtering
**Difficulty:** Easy | **Time:** 20 minutes

Create an API that filters data by query parameters:
- `/api/products` - GET all products or filter by category/price
- Accept query params: `?category=electronics&maxPrice=1000`

**What to do:**
1. Create `src/app/api/products/route.ts`
2. Create sample product data
3. In GET handler:
   - Extract query parameters from request
   - Filter products based on params
   - Return filtered results
4. Test with different query strings:
   - `/api/products`
   - `/api/products?category=electronics`
   - `/api/products?maxPrice=500`
   - `/api/products?category=books&maxPrice=30`

---

## Exercise 3: POST Request - Create Data
**Difficulty:** Medium | **Time:** 20 minutes

Create a POST endpoint for creating new items:
- `/api/todos` - GET all todos and POST to create new todo

**What to do:**
1. Create `src/app/api/todos/route.ts`
2. Implement GET to return mock todos
3. Implement POST to:
   - Parse request JSON body
   - Validate required fields (title, description)
   - Add validation: title minimum 3 characters
   - Create new todo object with ID and timestamp
   - Return 201 status with created todo
4. Handle errors with 400 status for invalid data

**Test with curl:**
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn API Routes","description":"Master Next.js APIs"}'
```

---

## Exercise 4: Dynamic Routes - Get, Update, Delete
**Difficulty:** Medium | **Time:** 25 minutes

Create CRUD operations for individual items:
- `/api/todos/[id]` - GET, PUT, DELETE individual todo

**What to do:**
1. Create `src/app/api/todos/[id]/route.ts`
2. Create mock todo database
3. Implement:
   - **GET**: Return single todo or 404 if not found
   - **PUT**: Update todo fields with validation
   - **DELETE**: Remove todo and return success message
4. Test all operations:
   - GET /api/todos/1
   - PUT /api/todos/1 with updated data
   - DELETE /api/todos/1

---

## Exercise 5: Nested Routes
**Difficulty:** Medium | **Time:** 25 minutes

Create nested API structure:
- `/api/articles` - List articles
- `/api/articles/[id]` - Get article details
- `/api/articles/[id]/comments` - Get/post comments

**What to do:**
1. Create folder structure:
   ```
   src/app/api/articles/
   ├── route.ts
   └── [id]/
       ├── route.ts
       └── comments/route.ts
   ```
2. Articles endpoint:
   - GET: List all articles
   - POST: Create new article
3. Article detail endpoint:
   - GET: Return single article
4. Comments endpoint:
   - GET: List comments for article
   - POST: Add comment to article
5. Test nested routes

---

## Exercise 6: Error Handling & Validation
**Difficulty:** Hard | **Time:** 30 minutes

Create robust API with proper error handling:
- `/api/users` - POST to create user with validation
- `/api/users/[id]` - GET, PUT, DELETE with error handling

**What to do:**
1. Create user API endpoints
2. Implement validation:
   - Email format validation
   - Name length (min 2 characters)
   - Required fields
3. Return appropriate HTTP status codes:
   - 400 for validation errors
   - 404 for not found
   - 201 for created
   - 200 for success
4. Include error messages in responses
5. Handle unexpected errors with 500 status

**Error response example:**
```json
{
  "error": "Validation failed",
  "details": [
    "Email is invalid",
    "Name must be at least 2 characters"
  ]
}
```

---

## Exercise 7: Authentication & Headers
**Difficulty:** Hard | **Time:** 35 minutes

Create secured API with authentication:
- `/api/protected` - Protected endpoint requiring token
- `/api/login` - Return auth token
- All protected routes check Authorization header

**What to do:**
1. Create login endpoint that returns a token
2. Create protected endpoint that:
   - Checks Authorization header
   - Validates token format (Bearer token)
   - Returns error if unauthorized
3. Implement token validation logic
4. Set response headers appropriately
5. Test:
   - GET /api/protected (without token → 401)
   - GET /api/protected with invalid token → 401
   - GET /api/protected with valid token → 200

---

## Exercise 8: Build Complete API
**Difficulty:** Hard | **Time:** 60 minutes

Build a complete REST API for a resource (e.g., Blog Posts):

**Endpoints to create:**
- `GET /api/blog` - List all posts (with pagination)
- `POST /api/blog` - Create post
- `GET /api/blog/[id]` - Get single post
- `PUT /api/blog/[id]` - Update post
- `DELETE /api/blog/[id]` - Delete post
- `GET /api/blog/[id]/comments` - List comments
- `POST /api/blog/[id]/comments` - Add comment

**Features:**
- Pagination support (limit, offset)
- Input validation
- Proper status codes
- Error handling
- Mock data in variables (simulating database)

**Bonus:**
- Rate limiting
- CORS headers
- Request logging
- Caching strategies

---

## Checklist

- [ ] Exercise 1 completed
- [ ] Exercise 2 completed
- [ ] Exercise 3 completed
- [ ] Exercise 4 completed
- [ ] Exercise 5 completed
- [ ] Exercise 6 completed
- [ ] Exercise 7 completed
- [ ] Exercise 8 completed
- [ ] All endpoints return correct status codes
- [ ] Error handling works properly
- [ ] Query parameters parsed correctly
