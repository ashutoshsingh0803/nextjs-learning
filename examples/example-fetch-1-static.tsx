// EXAMPLE 1: Server Component - Static Data
// Location: src/app/static-posts/page.tsx
// Fetches at build time and caches forever

export default async function StaticPosts() {
  // This will be fetched at build time and cached
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!res.ok) {
    return <div>Failed to fetch posts</div>;
  }

  const posts = await res.json();

  return (
    <div>
      <h1>All Posts (Static)</h1>
      <p style={{ color: "#666", fontSize: "0.9em" }}>
        This data is fetched at build time and cached.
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
