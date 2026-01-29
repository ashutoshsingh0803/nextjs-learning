// EXAMPLE 6: Route Groups (No URL Impact)
// Location: src/app/(auth)/login/page.tsx
// Route groups organize code without affecting URLs

export default function Login() {
  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h1>Login</h1>
      <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>

      <section style={{ marginTop: "2rem", backgroundColor: "#f0f0f0", padding: "1rem" }}>
        <h3>Route Groups:</h3>
        <code>
          src/app/(auth)/login/page.tsx → /login<br />
          src/app/(auth)/signup/page.tsx → /signup
        </code>
        <p style={{ marginTop: "0.5rem" }}>
          The (auth) folder organizes related pages but doesn't affect the URL.
        </p>
      </section>
    </div>
  );
}
