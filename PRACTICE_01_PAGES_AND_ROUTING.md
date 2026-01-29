# Pages and Routing - Practice Exercises

## Exercise 1: Create Static Pages
**Difficulty:** Easy | **Time:** 10 minutes

Create the following static pages in your app:
- `/services` - Services page
- `/contact` - Contact page
- `/testimonials` - Testimonials page

**What to do:**
1. Create the folder structure:
   ```
   src/app/
   ├── services/
   │   └── page.tsx
   ├── contact/
   │   └── page.tsx
   └── testimonials/
       └── page.tsx
   ```
2. Add simple content to each page
3. Update the root layout to include links to these pages
4. Test by navigating to `/services`, `/contact`, `/testimonials`

**Tip:** Every `page.tsx` automatically becomes a route!

---

## Exercise 2: Create Dynamic Routes for Products
**Difficulty:** Medium | **Time:** 15 minutes

Create a product showcase with dynamic routing:
- `/products` - List of products (link to /products/1, /products/2, etc.)
- `/products/[id]` - Individual product page

**What to do:**
1. Create folder structure:
   ```
   src/app/products/
   ├── page.tsx (list page)
   └── [id]/
       └── page.tsx (detail page)
   ```
2. In `products/page.tsx`, create links to product IDs (1, 2, 3, 4, 5)
3. In `products/[id]/page.tsx`, display:
   - Product ID from params
   - Product name (use a simple mapping like Example 4)
   - Product description
4. Test by clicking links and visiting `/products/1`, `/products/2`, etc.

**Bonus:** Add a "Go Back" link to return to the products list

---

## Exercise 3: Create Nested Dynamic Routes
**Difficulty:** Medium | **Time:** 20 minutes

Create a blog with categories and posts:
- `/blog/[category]` - List posts in category
- `/blog/[category]/[postId]` - View individual post

**What to do:**
1. Create folder structure:
   ```
   src/app/blog/
   ├── page.tsx (main blog page)
   └── [category]/
       ├── page.tsx (category page)
       └── [postId]/
           └── page.tsx (post page)
   ```
2. Create sample data with categories: "javascript", "react", "nextjs"
3. In `[category]/page.tsx`, show posts from that category
4. In `[category]/[postId]/page.tsx`, display full post details
5. Test URLs like `/blog/javascript/1`, `/blog/react/2`

**Tip:** Access nested params: `params.category` and `params.postId`

---

## Exercise 4: Use Route Groups
**Difficulty:** Medium | **Time:** 15 minutes

Organize authentication pages using route groups:
- Create `(auth)` folder that doesn't affect URLs
- Create `/login` page
- Create `/signup` page
- Create `/forgot-password` page

**What to do:**
1. Create folder structure:
   ```
   src/app/(auth)/
   ├── login/
   │   └── page.tsx
   ├── signup/
   │   └── page.tsx
   └── forgot-password/
       └── page.tsx
   ```
2. Add simple form UI to each page
3. Add navigation links between auth pages
4. Test URLs: `/login`, `/signup`, `/forgot-password`
5. Verify the folder structure doesn't appear in URLs

**Key Point:** Route groups help organize related pages!

---

## Exercise 5: Create Nested Layouts
**Difficulty:** Hard | **Time:** 25 minutes

Create a dashboard with a sidebar layout:
- `/dashboard` - Dashboard main page
- `/dashboard/profile` - User profile
- `/dashboard/settings` - User settings
- All using a shared sidebar layout

**What to do:**
1. Create folder structure:
   ```
   src/app/dashboard/
   ├── layout.tsx (sidebar layout)
   ├── page.tsx (main dashboard)
   ├── profile/
   │   └── page.tsx
   └── settings/
       └── page.tsx
   ```
2. In `dashboard/layout.tsx`, create:
   - Sidebar with navigation to dashboard, profile, settings
   - Main content area with `{children}`
3. Each sub-page should display in the main area while keeping sidebar visible
4. Test navigation between dashboard pages

**Challenge:** Style the sidebar nicely with CSS!

---

## Exercise 6: Combine Everything
**Difficulty:** Hard | **Time:** 45 minutes

Create an e-commerce site structure with:
- Home page (`/`)
- Products listing (`/products`)
- Product details (`/products/[id]`)
- Categories (`/products/[category]`)
- Category products (`/products/[category]/[id]`)
- Auth pages: `/login`, `/signup` (in route group)
- User dashboard at `/dashboard` with nested layout
- Admin area at `/admin` with nested layout

**What to do:**
1. Plan your folder structure before creating
2. Implement all the pages and routes
3. Ensure all links work properly
4. Test navigation throughout the entire site
5. Make sure layouts wrap content correctly

**Bonus Ideas:**
- Add breadcrumb navigation
- Create a 404 custom page with `not-found.tsx`
- Add loading states with `loading.tsx`
- Style everything with Tailwind CSS

---

## Checklist

- [-] Exercise 1 completed
- [-] Exercise 2 completed
- [-] Exercise 3 completed
- [-] Exercise 4 completed
- [-] Exercise 5 completed
- [-] Exercise 6 completed
- [-] All links work correctly
- [-] URL structure matches expectations
- [-] Layouts wrap content properly
