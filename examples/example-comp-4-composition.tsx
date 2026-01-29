// EXAMPLE 4: Server Component with Client Component Children
// Location: src/app/examples/composition/page.tsx

// Server Component
export default async function CompositionExample() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts/1"
  );
  const post = await response.json();

  return (
    <div style={{ border: "1px solid orange", padding: "1rem", margin: "1rem 0" }}>
      <h2>Composition Pattern: Server + Client</h2>
      <p style={{ fontSize: "0.9em", color: "#666" }}>
        Server Component fetches data, wraps Client Component as children
      </p>

      <article style={{ backgroundColor: "#fffaf0", padding: "1rem", borderRadius: "4px" }}>
        <h3>{post.title}</h3>
        <p>{post.body}</p>

        {/* Client Component uses the server data */}
        <CommentSection postId={post.id} />
      </article>
    </div>
  );
}

// Client Component - Interactive
import { CommentSection } from "./comment-section";
