// EXAMPLE 5: Parallel Requests
// Location: src/app/parallel-fetch/page.tsx
// Fetch multiple resources at the same time

export default async function ParallelFetch() {
  try {
    // Fetch multiple resources in parallel with Promise.all
    const [postsRes, usersRes, commentsRes] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/posts"),
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/comments"),
    ]);

    // Parse all responses
    const [posts, users, comments] = await Promise.all([
      postsRes.json(),
      usersRes.json(),
      commentsRes.json(),
    ]);

    return (
      <div>
        <h1>Parallel Data Fetching</h1>
        <p style={{ color: "#666", fontSize: "0.9em" }}>
          All three requests were made in parallel for faster loading.
        </p>

        <section style={{ marginTop: "2rem" }}>
          <h2>Posts: {posts.length}</h2>
          <p>First 3 posts:</p>
          {posts.slice(0, 3).map((post: any) => (
            <div key={post.id} style={{ marginBottom: "1rem" }}>
              <strong>{post.title}</strong>
            </div>
          ))}
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>Users: {users.length}</h2>
          <p>First 3 users:</p>
          {users.slice(0, 3).map((user: any) => (
            <div key={user.id} style={{ marginBottom: "1rem" }}>
              <strong>{user.name}</strong> ({user.email})
            </div>
          ))}
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>Comments: {comments.length}</h2>
          <p>First 3 comments:</p>
          {comments.slice(0, 3).map((comment: any) => (
            <div
              key={comment.id}
              style={{
                marginBottom: "1rem",
                backgroundColor: "#f5f5f5",
                padding: "0.5rem",
              }}
            >
              <strong>{comment.email}</strong>: {comment.body.substring(0, 50)}...
            </div>
          ))}
        </section>
      </div>
    );
  } catch (error) {
    return <div>Error loading data</div>;
  }
}
