// EXAMPLE 1: Server Component - Fetch Data
// Location: src/app/examples/server-component/page.tsx
// Server Components run only on server, can fetch data directly

export default async function ServerComponentExample() {
  // This runs on the server, API key is safe
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users/1"
  );
  const user = await response.json();

  return (
    <div style={{ border: "1px solid blue", padding: "1rem", margin: "1rem 0" }}>
      <h2>Server Component Example</h2>
      <p style={{ fontSize: "0.9em", color: "#666" }}>
        This data was fetched on the server (no JavaScript needed in browser)
      </p>
      <div style={{ backgroundColor: "#f0f0ff", padding: "1rem", borderRadius: "4px" }}>
        <h3>{user.name}</h3>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <p>Company: {user.company.name}</p>
      </div>
      <small>
        Fetched at: {new Date().toLocaleTimeString()} (server time)
      </small>
    </div>
  );
}
