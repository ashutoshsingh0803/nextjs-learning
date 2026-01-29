// EXAMPLE 4: Dynamic Route Page
// Location: src/app/blog/[id]/page.tsx
// Access dynamic route params using the params prop

interface BlogPostProps {
  params: {
    id: string;
  };
}

export default function BlogPost({ params }: BlogPostProps) {
  // Sample blog data (in real apps, fetch from database)
  const blogs: Record<string, string> = {
    "1": "Understanding React Hooks",
    "2": "Next.js Best Practices",
    "3": "TypeScript in 2024",
    "4": "Tailwind CSS Tips",
  };

  const title = blogs[params.id] || "Blog Post Not Found";

  return (
    <article>
      <h1>{title}</h1>
      <p>Blog Post ID: {params.id}</p>
      <section style={{ marginTop: "2rem", backgroundColor: "#f0f0f0", padding: "1rem" }}>
        <h3>How dynamic routes work:</h3>
        <code>
          src/app/blog/[id]/page.tsx<br />
          Access: /blog/1, /blog/2, /blog/3, etc.
        </code>
      </section>
      <p style={{ marginTop: "1rem" }}>
        Try visiting: /blog/1, /blog/2, /blog/3, /blog/4
      </p>
    </article>
  );
}
