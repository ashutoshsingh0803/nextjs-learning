// EXAMPLE 2: Home Page
// Location: src/app/page.tsx
// This is the root page (/)

export default function Home() {
  return (
    <div>
      <h1>Welcome to Next.js Learning!</h1>
      <p>This is your home page. Navigate using the links above.</p>
      <section style={{ marginTop: "2rem" }}>
        <h2>What you'll learn:</h2>
        <ul>
          <li>📄 Pages and Routing</li>
          <li>🔌 API Routes</li>
          <li>📊 Data Fetching</li>
          <li>⚛️ Components (Server & Client)</li>
          <li>🎨 Styling with Tailwind CSS</li>
          <li>🖼️ Image Optimization</li>
          <li>🔀 Dynamic Routes</li>
          <li>⚙️ Middleware</li>
        </ul>
      </section>
    </div>
  );
}
