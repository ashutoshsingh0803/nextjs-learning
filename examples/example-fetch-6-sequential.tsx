// EXAMPLE 6: Sequential Requests (Dependent)
// Location: src/app/sequential-fetch/page.tsx
// Fetch data where one request depends on another

export default async function SequentialFetch() {
  try {
    // First request: Get a specific user
    const userRes = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );
    const user = await userRes.json();

    // Second request: Get posts for that user (depends on user.id)
    const postsRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
    );
    const posts = await postsRes.json();

    // Third request: Get comments for the first post
    const firstPostId = posts.length > 0 ? posts[0].id : 1;
    const commentsRes = await fetch(
      `https://jsonplaceholder.typicode.com/comments?postId=${firstPostId}`
    );
    const comments = await commentsRes.json();

    return (
      <div>
        <h1>Sequential Data Fetching</h1>
        <p style={{ color: "#666", fontSize: "0.9em" }}>
          Requests are made sequentially when each depends on the previous
          result.
        </p>

        <section style={{ marginTop: "2rem" }}>
          <h2>User: {user.name}</h2>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Company:</strong> {user.company.name}
          </p>
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>User's Posts: {posts.length}</h2>
          {posts.map((post: any) => (
            <div
              key={post.id}
              style={{
                border: "1px solid #ddd",
                padding: "1rem",
                marginBottom: "1rem",
              }}
            >
              <h3>{post.title}</h3>
              <p>{post.body.substring(0, 80)}...</p>
            </div>
          ))}
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>Comments on Post {firstPostId}: {comments.length}</h2>
          {comments.slice(0, 3).map((comment: any) => (
            <div
              key={comment.id}
              style={{
                backgroundColor: "#f5f5f5",
                padding: "1rem",
                marginBottom: "1rem",
              }}
            >
              <strong>{comment.name}</strong>
              <p>{comment.body}</p>
            </div>
          ))}
        </section>
      </div>
    );
  } catch (error) {
    return <div>Error loading data</div>;
  }
}
