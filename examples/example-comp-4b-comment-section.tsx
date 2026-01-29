// EXAMPLE 4b: Client Comment Section Component
// Location: src/app/examples/comment-section.tsx

"use client";

import { useState, useEffect } from "react";

export function CommentSection({ postId }: { postId: number }) {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    // Fetch comments on client side
    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      });
  }, [postId]);

  const displayedComments = showAll ? comments : comments.slice(0, 2);

  return (
    <section style={{ marginTop: "1.5rem" }}>
      <h4>Comments ({comments.length})</h4>

      {loading ? (
        <p>Loading comments...</p>
      ) : (
        <>
          {displayedComments.map((comment) => (
            <div
              key={comment.id}
              style={{
                backgroundColor: "#f5f5f5",
                padding: "0.75rem",
                marginBottom: "0.5rem",
                borderRadius: "4px",
                fontSize: "0.9em",
              }}
            >
              <strong>{comment.email}</strong>
              <p style={{ margin: "0.25rem 0 0 0" }}>{comment.body}</p>
            </div>
          ))}

          {comments.length > 2 && (
            <button
              onClick={() => setShowAll(!showAll)}
              style={{
                marginTop: "0.5rem",
                padding: "0.5rem 1rem",
                backgroundColor: "#fff",
                border: "1px solid #ddd",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              {showAll
                ? "Show Less"
                : `Show All ${comments.length} Comments`}
            </button>
          )}
        </>
      )}
    </section>
  );
}
