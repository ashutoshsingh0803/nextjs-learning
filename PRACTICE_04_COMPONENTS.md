# Components: Server & Client - Practice Exercises

## Exercise 1: Create a Simple Server Component
**Difficulty:** Easy | **Time:** 15 minutes

Create a page that fetches and displays data server-side:
- `/about-us` - Server component that fetches team member data

**What to do:**
1. Create `src/app/about-us/page.tsx` as Server Component
2. Fetch team data from: `https://jsonplaceholder.typicode.com/users?_limit=4`
3. Display team members with their information
4. Add styling with inline CSS or Tailwind
5. Verify no JavaScript needed for this component

---

## Exercise 2: Create an Interactive Client Component
**Difficulty:** Easy | **Time:** 15 minutes

Build a component with interactive features:
- `/settings` - Settings page with toggles and inputs

**What to do:**
1. Create `src/app/settings/page.tsx` with `'use client'` directive
2. Use `useState` for:
   - Notifications toggle (boolean)
   - Theme selection (light/dark)
   - Email input (string)
3. Show current state values
4. Add buttons/inputs to modify state
5. Verify changes happen instantly on interaction

---

## Exercise 3: Server Component Passing Data to Client
**Difficulty:** Medium | **Time:** 20 minutes

Combine server data with client interactivity:
- `/products` - Server fetches, Client component displays with filters

**What to do:**
1. Create `src/app/products/page.tsx` (Server Component)
2. Fetch products: `https://jsonplaceholder.typicode.com/posts?_limit=6`
3. Pass to `<ProductList products={posts} />` (Client Component)
4. Client Component should:
   - Accept products as props
   - Allow sorting (by title, by ID)
   - Allow filtering (search by text)
   - Use useState for filter/sort state
5. Server data + client interactivity

---

## Exercise 4: Dynamic Page with Server & Client Mix
**Difficulty:** Medium | **Time:** 25 minutes

Create a blog post page with mixed components:
- `/blog/[id]` - Show post (server) + comments (client)

**What to do:**
1. Create `src/app/blog/[id]/page.tsx` (Server Component)
2. Fetch post from URL param (use params.id)
3. Display post content
4. Include client component for comments:
   - `<CommentSection postId={params.id} />`
4. Client component fetches comments on load
5. Allow adding new comment (in memory)
6. Test with `/blog/1`, `/blog/2`, etc.

---

## Exercise 5: useContext - Shared State
**Difficulty:** Medium | **Time:** 25 minutes

Implement context for shared state across components:
- Theme context (light/dark mode)
- User context (logged-in user info)

**What to do:**
1. Create `src/app/providers.tsx`:
   - Create ThemeContext and Provider
   - Create UserContext and Provider
2. Wrap app in providers in `src/app/layout.tsx`
3. Create multiple components that use context:
   - Header (displays theme, user name)
   - ThemeToggle (changes theme)
   - UserInfo (shows user data)
4. Verify state is shared across components
5. Changes in one component affect others

---

## Exercise 6: Custom Hook
**Difficulty:** Medium | **Time:** 30 minutes

Create and use a custom hook:
- `useFetch` - Fetch data with loading/error states
- `useForm` - Handle form state and validation

**What to do:**
1. Create `src/lib/hooks/useFetch.ts`:
   - Takes URL as parameter
   - Returns { data, loading, error }
   - Fetches in useEffect
2. Create `src/lib/hooks/useForm.ts`:
   - Takes initial values and onSubmit callback
   - Returns { values, errors, handleChange, handleSubmit }
3. Use `useFetch` in a component to display data
4. Use `useForm` in a form component
5. Test both hooks work correctly

---

## Exercise 7: Component Composition - Server with Client Children
**Difficulty:** Hard | **Time:** 30 minutes

Master component composition pattern:

**What to do:**
1. Create Server Component that:
   - Fetches article content
   - Renders title, body, author
   - Includes `{children}` prop
2. Create Client Components:
   - Like/Share buttons
   - Comments section
   - Related articles
3. Combine in page:
   ```tsx
   <Article id={1}>
     <LikeButton />
     <CommentsSection />
   </Article>
   ```
4. Ensure client components are interactive
5. Server data flows to client components via props

---

## Exercise 8: Todo App with Multiple Components
**Difficulty:** Hard | **Time:** 45 minutes

Build a complete todo app:

**Structure:**
- `src/app/todos/page.tsx` (Server Component page)
- `src/components/TodoForm.tsx` (Client Component)
- `src/components/TodoList.tsx` (Client Component)
- `src/components/TodoItem.tsx` (Client Component)

**Features:**
- Add, complete, delete todos
- Filter by status (all, active, completed)
- Count total/active/completed todos
- Persist to localStorage
- Real-time updates

**What to do:**
1. Create server page that displays the app structure
2. Create client form component for adding todos
3. Create list component showing todos
4. Create individual todo item with actions
5. Use useState for todo state
6. Use localStorage for persistence

---

## Exercise 9: Real-time Data with useEffect
**Difficulty:** Hard | **Time:** 35 minutes

Create components with real-time data updates:

**What to do:**
1. Create `/clock` page (Client Component):
   - Display current time
   - Update every second with useEffect
2. Create `/users-list` page:
   - Client component fetches users
   - Auto-refresh every 10 seconds
   - Show loading state between refreshes
3. Create `/notifications` page:
   - Simulated notifications
   - useEffect listens for updates
   - Display notification count and list

---

## Exercise 10: Full Featured App
**Difficulty:** Hard | **Time:** 60 minutes

Build a complete app demonstrating all patterns:

**App: Simple Social Feed**

**Pages:**
- `/` - Feed (server fetches posts, client handles interactions)
- `/profile` - User profile (context-based)
- `/compose` - Create post (client form with validation)
- `/settings` - App settings (context + localStorage)
- `/api/posts` - Custom API endpoint

**Features:**
- Server-side post fetching
- Client-side sorting/filtering
- Like/unlike posts (client state)
- Comments on posts (client-side)
- User profile in context
- Theme toggle (context)
- Form validation (custom hook)
- Custom hooks for data fetching

**Requirements:**
- Mix of server and client components
- Context for shared state
- Custom hooks for logic
- Proper component composition
- Error handling
- Loading states
- localStorage persistence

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
- [ ] Exercise 9 completed
- [ ] Exercise 10 completed
- [ ] Server components fetch data correctly
- [ ] Client components handle interactions
- [ ] Props flow from server to client
- [ ] Context works across components
- [ ] Custom hooks are reusable
- [ ] useState triggers re-renders
- [ ] useEffect handles side effects
