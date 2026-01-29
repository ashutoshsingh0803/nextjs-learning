// EXAMPLE 3: Server Component - Revalidation (ISR)
// Location: src/app/revalidated-posts/page.tsx
// Caches data but revalidates every 30 seconds

export default async function RevalidatedPosts() {
  // next: { revalidate: 30 } means revalidate every 30 seconds
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 30 },
  });

  if (!res.ok) {
    return <div>Failed to fetch posts</div>;
  }

  const posts = await res.json();
  const now = new Date().toLocaleTimeString();

  return (
    <div>
      <h1>All Posts (Revalidated every 30s)</h1>
      <p style={{ color: "#666", fontSize: "0.9em" }}>
        This data is cached but revalidates every 30 seconds. Last fetched at:{" "}
        {now}
      </p>
      <div style={{ marginTop: "1rem" }}>
        {posts.slice(0, 5).map((post: any) => (
          <article
            key={post.id}
            style={{
              border: "1px solid #ddd",
              padding: "1rem",
              marginBottom: "1rem",
            }}
          >
            <h3>{post.title}</h3>
            <p>{post.body.substring(0, 100)}...</p>
            <small>Post #{post.id}</small>
          </article>
        ))}
      </div>
    </div>
  );
}
