// EXAMPLE 1: Root Layout
// Location: src/app/layout.tsx
// This wraps every page in your app

export const metadata = {
  title: "Next.js Learning App",
  description: "Learning Pages and Routing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header style={{ borderBottom: "2px solid #ccc", padding: "1rem" }}>
          <nav style={{ display: "flex", gap: "2rem" }}>
            <a href="/">🏠 Home</a>
            <a href="/about">ℹ️ About</a>
            <a href="/blog">📝 Blog</a>
            <a href="/products">🛍️ Products</a>
            <a href="/login">🔐 Login</a>
          </nav>
        </header>

        <main style={{ padding: "2rem" }}>{children}</main>

        <footer
          style={{
            borderTop: "2px solid #ccc",
            padding: "1rem",
            marginTop: "2rem",
            textAlign: "center",
          }}
        >
          <p>&copy; 2024 Next.js Learning. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
