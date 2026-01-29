// EXAMPLE 3b: Client Component - UserCard
// Location: src/app/examples/user-card.tsx

"use client";

import { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: { name: string };
}

export function ClientUserCard({ user }: { user: User }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        backgroundColor: "#f9f9f9",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "1rem",
        cursor: "pointer",
        transition: "all 0.3s",
      }}
      onClick={() => setExpanded(!expanded)}
      onMouseOver={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <h3 style={{ margin: "0 0 0.5rem 0" }}>{user.name}</h3>
      <p style={{ margin: "0.25rem 0", fontSize: "0.9em" }}>{user.email}</p>
      
      {expanded && (
        <div style={{ marginTop: "1rem", borderTop: "1px solid #ddd", paddingTop: "1rem" }}>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Company:</strong> {user.company.name}
          </p>
        </div>
      )}
      
      <small style={{ color: "#999" }}>
        Click to {expanded ? "collapse" : "expand"}
      </small>
    </div>
  );
}
