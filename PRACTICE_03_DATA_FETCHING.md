# Data Fetching - Practice Exercises

## Exercise 1: Static Page - Build Time Fetch
**Difficulty:** Easy | **Time:** 15 minutes

Create a page that fetches data at build time and caches it:
- `/products` - Display products with static data

**What to do:**
1. Create `src/app/products/page.tsx` as a Server Component
2. Use `fetch()` without any cache options (default static)
3. Fetch from: `https://jsonplaceholder.typicode.com/posts`
4. Display first 10 items
5. Build the project: `npm run build`
6. Verify data is fetched at build time (check build logs)

**Note:** This page will show the same data until you rebuild.

---

## Exercise 2: Dynamic Page - Fresh Data Every Request
**Difficulty:** Easy | **Time:** 15 minutes

Create a page that fetches fresh data on every request:
- `/live-updates` - Show data that updates on each request

**What to do:**
1. Create `src/app/live-updates/page.tsx` as a Server Component
2. Use `cache: 'no-store'` option in fetch
3. Display current timestamp with data
4. Fetch from: `https://jsonplaceholder.typicode.com/comments`
5. Show first 5 items with timestamp
6. Refresh page multiple times - timestamp should change

---

## Exercise 3: Revalidation - ISR (Incremental Static Regeneration)
**Difficulty:** Medium | **Time:** 20 minutes

Create a page with cached data that updates periodically:
- `/news` - News feed that revalidates every 60 seconds

**What to do:**
1. Create `src/app/news/page.tsx`
2. Use `next: { revalidate: 60 }` in fetch options
3. Fetch from: `https://jsonplaceholder.typicode.com/posts`
4. Display current time and 8 posts
5. Visit page - note the timestamp
6. Wait 60+ seconds and refresh - data updates
7. Between refreshes (before 60s) - data is cached

---

## Exercise 4: Error Handling - Try/Catch
**Difficulty:** Medium | **Time:** 20 minutes

Implement proper error handling for API failures:
- `/users` - Fetch users with error handling

**What to do:**
1. Create `src/app/users/page.tsx`
2. Use try/catch block around fetch
3. Check `res.ok` for HTTP errors
4. Handle JSON parsing errors
5. Return error UI on failure with helpful message
6. Test error handling by:
   - Using a fake URL to trigger error
   - Verify error message displays
7. Switch back to real URL to verify success case

---

## Exercise 5: Parallel Requests - Promise.all
**Difficulty:** Medium | **Time:** 25 minutes

Fetch multiple resources at the same time:
- `/dashboard` - Show users, posts, and comments together

**What to do:**
1. Create `src/app/dashboard/page.tsx`
2. Fetch from 3 different endpoints in parallel:
   - `/users` (get 5 users)
   - `/posts` (get 5 posts)
   - `/comments` (get 10 comments)
3. Use `Promise.all()` to fetch simultaneously
4. Display all data together
5. Note: Should be faster than sequential requests
6. Verify all data loads on page load

**API endpoints:**
- `https://jsonplaceholder.typicode.com/users?_limit=5`
- `https://jsonplaceholder.typicode.com/posts?_limit=5`
- `https://jsonplaceholder.typicode.com/comments?_limit=10`

---

## Exercise 6: Sequential Requests - Dependent Data
**Difficulty:** Medium | **Time:** 25 minutes

Fetch data where second request depends on first:
- `/user-profile/[id]` - Show user with their posts and comments

**What to do:**
1. Create `src/app/user-profile/[id]/page.tsx`
2. First fetch: Get user by ID
3. Second fetch: Get user's posts (using user.id)
4. Third fetch: Get comments on first post
5. Display all related data
6. Test with URLs:
   - `/user-profile/1`
   - `/user-profile/2`
   - `/user-profile/5`

---

## Exercise 7: Client-Side Fetching with useEffect
**Difficulty:** Medium | **Time:** 25 minutes

Create a client component that fetches data in browser:
- `/search` - Search page with client-side data fetching

**What to do:**
1. Create `src/app/search/page.tsx` as Client Component (`'use client'`)
2. Use `useState` for data, loading, error states
3. Use `useEffect` to fetch data on mount
4. Display loading indicator while fetching
5. Show error message if fetch fails
6. Display data when loaded
7. Verify component is interactive (use browser DevTools)

**What to fetch:**
- Use your own `/api/hello` endpoint or JSONPlaceholder

---

## Exercise 8: Dynamic Pages - Fetch with URL Params
**Difficulty:** Hard | **Time:** 30 minutes

Create dynamic pages that fetch data based on URL params:
- `/posts` - List of posts
- `/posts/[id]` - Individual post details with related comments

**What to do:**
1. Create `src/app/posts/page.tsx`:
   - Fetch list of posts
   - Use `cache: 'no-store'`
   - Show first 10 posts
   - Link to `/posts/[id]`

2. Create `src/app/posts/[id]/page.tsx`:
   - Access post ID from params
   - Fetch that specific post
   - Fetch comments for that post
   - Use sequential fetching (one depends on other)
   - Display post + comments

3. Test navigation between pages

---

## Exercise 9: Custom Hook - useFetch
**Difficulty:** Hard | **Time:** 40 minutes

Create a custom hook for client-side data fetching:

**What to do:**
1. Create `src/lib/hooks/useFetch.ts`:
   ```tsx
   export function useFetch<T>(url: string) {
     const [data, setData] = useState<T | null>(null);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState<Error | null>(null);

     useEffect(() => {
       // Fetch logic
     }, [url]);

     return { data, loading, error };
   }
   ```

2. Use hook in multiple client components
3. Test in `/about-us` page
4. Verify hook works with different endpoints

---

## Exercise 10: Full App - Multi-tier Data Fetching
**Difficulty:** Hard | **Time:** 60 minutes

Build a complete app demonstrating all data fetching methods:

**Pages to create:**
- `/` - Home (parallel requests, multiple data sources)
- `/blog` - Static blog list (ISR cached)
- `/blog/[id]` - Blog post (sequential: post → comments)
- `/users` - User list (client-side fetching)
- `/dashboard` - Protected area with real-time data
- `/api/status` - Custom API endpoint

**Requirements:**
- Mix of static, revalidated, and dynamic pages
- Both server and client components
- Proper error handling everywhere
- Loading states and Suspense
- Link between pages

**Bonus:**
- Add pagination
- Implement search functionality
- Add caching strategy explanation comments
- Use `Loading.tsx` for loading states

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
- [ ] All pages load data successfully
- [ ] Error handling works properly
- [ ] Loading states display appropriately
- [ ] Different caching strategies implemented
