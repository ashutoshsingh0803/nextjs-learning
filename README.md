This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## Getting Started with This Project

First, run the development server:

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
