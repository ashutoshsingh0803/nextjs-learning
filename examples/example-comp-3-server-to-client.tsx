// EXAMPLE 3: Server passes data to Client Component
// Location: src/app/examples/server-to-client/page.tsx (Server Component)
//           src/app/examples/user-card.tsx (Client Component)

// Server Component - Fetches data
export default async function ServerToClientExample() {
  // Fetch data on server
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users?_limit=3"
  );
  const users = await response.json();

  return (
    <div style={{ border: "1px solid purple", padding: "1rem", margin: "1rem 0" }}>
      <h2>Server to Client Data Passing</h2>
      <p style={{ fontSize: "0.9em", color: "#666" }}>
        Server fetches data, passes to Client Component as props
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
        {users.map((user: any) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

// Client Component - Receives data and handles interaction
import { ClientUserCard } from "./user-card";

// Replace above with:
export default async function ServerToClientExample() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users?_limit=3"
  );
  const users = await response.json();

  return (
    <div style={{ border: "1px solid purple", padding: "1rem", margin: "1rem 0" }}>
      <h2>Server to Client Data Passing</h2>
      <p style={{ fontSize: "0.9em", color: "#666" }}>
        Server fetches data, passes to Client Component as props
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
        {users.map((user: any) => (
          <ClientUserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
