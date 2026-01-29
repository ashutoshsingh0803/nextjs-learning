# Next.js Setup Guide

## Prerequisites for First-Time Users

Before building a Next.js app, ensure you have the following tools installed:

1. **Node.js** (v18.17 or later)
   - Download from [nodejs.org](https://nodejs.org)
   - Verify installation: `node --version` and `npm --version`

2. **npm** (comes with Node.js)
   - Package manager for installing dependencies

3. **Git** (optional but recommended)
   - Download from [git-scm.com](https://git-scm.com)
   - Useful for version control

4. **Code Editor** (recommended: VS Code)
   - Download from [code.visualstudio.com](https://code.visualstudio.com)

## Creating a New Next.js App

To create a new Next.js application from scratch, run:

```bash
npx create-next-app@latest my-app
cd my-app
```

You'll be prompted to configure:
- TypeScript (recommended)
- ESLint
- Tailwind CSS
- App Router
- Source directory (src/)
- Import alias (@/)

Or use this command for a quick setup with recommended defaults:

```bash
npx create-next-app@latest my-app --typescript --tailwind --eslint --src-dir
```

## Running Your Next.js App

After creating the app, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your app running.

## Building for Production

To create an optimized production build:

```bash
npm run build
npm start
```

This will bundle your application and run it in production mode.
