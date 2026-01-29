// EXAMPLE 7: Nested Layout
// Location: src/app/blog/layout.tsx
// Layout for the blog section - wraps all blog pages

import Link from "next/link";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <aside style={{ flex: "0 0 200px", backgroundColor: "#f0f0f0", padding: "1rem" }}>
        <h3>Blog Posts</h3>
        <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <Link href="/blog">All Posts</Link>
          <Link href="/blog/1">Understanding React Hooks</Link>
          <Link href="/blog/2">Next.js Best Practices</Link>
          <Link href="/blog/3">TypeScript in 2024</Link>
          <Link href="/blog/4">Tailwind CSS Tips</Link>
        </nav>
      </aside>

      <main style={{ flex: 1 }}>{children}</main>
    </div>
  );
}
