// EXAMPLE 7: Client Component with useEffect
// Location: src/app/client-fetch/page.tsx
// Fetch data on the client side using useEffect

"use client";

import { useState, useEffect } from "react";

export default function ClientFetch() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Function to fetch data
    const fetchData = async () => {
      try {
        const res = await fetch("/api/hello"); // Use your own API endpoint
        if (!res.ok) {
          throw new Error("Failed to fetch");
        }
        const json = await res.json();
        setData(json);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        setLoading(false);
      }
    };

    // Call fetch function
    fetchData();

    // Dependency array: runs once on mount
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <p>⏳ Loading data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ backgroundColor: "#ffe6e6", padding: "1rem" }}>
        <p style={{ color: "#c00" }}>Error: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Client-Side Data Fetching</h1>
      <p style={{ color: "#666", fontSize: "0.9em" }}>
        This data was fetched in the browser using useEffect.
      </p>
      <div style={{ marginTop: "1rem", backgroundColor: "#f5f5f5", padding: "1rem" }}>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    </div>
  );
}
