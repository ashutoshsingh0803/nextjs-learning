// EXAMPLE 4: Server Component - With Error Handling
// Location: src/app/posts-with-error/page.tsx
// Shows proper error handling and fallback UI

export default async function PostsWithError() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
    }

    const posts = await res.json();

    return (
      <div>
        <h1>Posts with Error Handling</h1>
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
            </article>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";

    return (
      <div style={{ backgroundColor: "#ffe6e6", padding: "1rem", borderRadius: "4px" }}>
        <h2 style={{ color: "#c00" }}>❌ Error Loading Posts</h2>
        <p>{errorMessage}</p>
        <p style={{ fontSize: "0.9em", color: "#666" }}>
          Please try refreshing the page or contact support.
        </p>
      </div>
    );
  }
}
