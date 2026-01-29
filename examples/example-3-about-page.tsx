// EXAMPLE 3: Static Page
// Location: src/app/about/page.tsx
// A simple static page at /about route

export default function About() {
  return (
    <div>
      <h1>About Us</h1>
      <p>This is a static page at /about route.</p>
      <p>
        Every page.tsx file corresponds to a route. The folder structure
        determines the URL path.
      </p>
      <section style={{ marginTop: "2rem", backgroundColor: "#f0f0f0", padding: "1rem" }}>
        <h2>How it works:</h2>
        <code>src/app/about/page.tsx → /about</code>
      </section>
    </div>
  );
}
