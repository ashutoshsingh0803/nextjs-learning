import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // ========== Image Optimization ==========
  // Configure image handling and optimization
  // images: {
  //   domains: ['example.com'], // Allow external domains for Image component
  //   formats: ['image/avif', 'image/webp'], // Supported image formats
  //   deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], // Responsive breakpoints
  //   imageSizes: [16, 32, 48, 64, 96, 128, 256, 384], // Image sizes for different use cases
  // },

  // ========== Environment Variables ==========
  // Expose environment variables to the browser (public)
  // env: {
  //   API_URL: process.env.API_URL || 'http://localhost:3001',
  //   APP_NAME: 'My Next.js App',
  // },

  // ========== Internationalization (i18n) ==========
  // Configure multi-language support
  // i18n: {
  //   locales: ['en', 'es', 'fr'],
  //   defaultLocale: 'en',
  //   localeDetection: true,
  // },

  // ========== Redirects & Rewrites ==========
  // Redirect old URLs to new ones or rewrite URLs silently
  // async redirects() {
  //   return [
  //     {
  //       source: '/old-page',
  //       destination: '/new-page',
  //       permanent: true, // 301 redirect (permanent)
  //     },
  //   ];
  // },
  // async rewrites() {
  //   return [
  //     {
  //       source: '/api/:path*',
  //       destination: 'https://external-api.com/api/:path*', // Proxy requests
  //     },
  //   ];
  // },

  // ========== Headers Configuration ==========
  // Add custom HTTP headers to responses
  // async headers() {
  //   return [
  //     {
  //       source: '/:path*',
  //       headers: [
  //         {
  //           key: 'X-Custom-Header',
  //           value: 'My Custom Value',
  //         },
  //         {
  //           key: 'Cache-Control',
  //           value: 'public, max-age=3600', // Cache for 1 hour
  //         },
  //       ],
  //     },
  //   ];
  // },

  // ========== Webpack Configuration ==========
  // Customize webpack build configuration
  // webpack: (config, { isServer }) => {
  //   if (!isServer) {
  //     config.optimization.splitChunks.cacheGroups = {
  //       ...config.optimization.splitChunks.cacheGroups,
  //       vendor: {
  //         test: /[\\/]node_modules[\\/]/,
  //         name: 'vendors',
  //         priority: 10,
  //       },
  //     };
  //   }
  //   return config;
  // },

  // ========== Build & Output ==========
  // Configure how and where Next.js builds your app
  // productionBrowserSourceMaps: false, // Disable source maps in production for smaller bundle
  // swcMinify: true, // Use SWC for minification (default: true)
  // generateEtags: true, // Generate ETags for caching optimization

  // ========== Experimental Features ==========
  // Enable bleeding-edge Next.js features (use with caution)
  // experimental: {
  //   optimizePackageImports: true, // Auto-optimize package imports
  //   turbopack: false, // Enable Turbopack for faster builds
  // },

  // ========== Security & Performance ==========
  // powerByHeader: false, // Remove 'X-Powered-By' header
  // compress: true, // Enable gzip compression (default: true)
  // reactStrictMode: true, // Enable strict mode for development warnings

  // ========== Module Aliases ==========
  // Define path aliases for cleaner imports (also set in tsconfig.json)
  // paths: {
  //   '@/*': ['./src/*'],
  //   '@components/*': ['./src/components/*'],
  //   '@lib/*': ['./src/lib/*'],
  // },
};

export default nextConfig;
