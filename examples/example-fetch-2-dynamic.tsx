// EXAMPLE 2: Server Component - Dynamic Data (No Cache)
// Location: src/app/dynamic-posts/page.tsx
// Fetches fresh data on every request

export default async function DynamicPosts() {
  // cache: 'no-store' means fetch fresh every request
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });

  if (!res.ok) {
    return <div>Failed to fetch posts</div>;
  }

  const posts = await res.json();
  const now = new Date().toLocaleTimeString();

  return (
    <div>
      <h1>All Posts (Dynamic)</h1>
      <p style={{ color: "#666", fontSize: "0.9em" }}>
        This data is fetched fresh on every request. Fetched at: {now}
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
