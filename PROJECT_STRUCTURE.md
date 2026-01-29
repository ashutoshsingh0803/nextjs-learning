# Next.js Project Structure Guide

When you create a new Next.js app, you'll see the following files and folders:

## Root Level Files

- **`package.json`** - Contains project metadata, dependencies, and scripts. Run `npm run dev` to start development server and `npm run build` for production.

- **`package-lock.json` or `pnpm-lock.yaml`** - Lock file that ensures consistent dependency versions across different machines and installations.

- **`next.config.ts`** - Next.js configuration file where you can customize build behavior, environment variables, and Next.js specific settings.

- **`tsconfig.json`** - TypeScript configuration file that defines compiler options and rules for type checking across your project.

- **`eslint.config.mjs`** - ESLint configuration for code quality and linting. Helps maintain consistent code style and catch potential errors.

- **`postcss.config.mjs`** - PostCSS configuration for CSS processing. Essential for Tailwind CSS to work properly in your project.

- **`tailwind.config.ts`** (if Tailwind is installed) - Tailwind CSS configuration for customizing colors, spacing, fonts, and other design tokens.

## Folders

- **`src/app/`** - (Modern App Router) Contains your application pages and layouts. Each folder represents a route, and `page.tsx` is the UI for that route.

- **`src/components/`** - Reusable React components used across pages. Helps keep code modular and DRY (Don't Repeat Yourself).

- **`src/lib/`** - Utility functions, helpers, and shared logic. Perfect for API calls, data formatting, and common operations.

- **`public/`** - Static assets like images, fonts, and favicons. Files here are served as-is at the root URL (`/image.png`).

- **`node_modules/`** - Contains all installed dependencies and packages. Never edit directly; managed by npm.

## Key Files Inside `src/app/`

- **`layout.tsx`** - Root layout component that wraps all pages. Define global styles, metadata, and common UI elements here.

- **`page.tsx`** - The home page component shown at the root URL (`/`). Modify this to see changes immediately in the browser.

- **`globals.css`** - Global styles applied to the entire application. Perfect for Tailwind CSS imports and base styling.
