// EXAMPLE 5: Nested Dynamic Routes
// Location: src/app/products/[category]/[id]/page.tsx
// Handle multiple dynamic segments

interface ProductPageProps {
  params: {
    category: string;
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div>
      <h1>Product Details</h1>
      <section style={{ backgroundColor: "#f0f0f0", padding: "1rem" }}>
        <p>
          <strong>Category:</strong> {params.category}
        </p>
        <p>
          <strong>Product ID:</strong> {params.id}
        </p>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h3>Multiple Dynamic Segments:</h3>
        <code>
          src/app/products/[category]/[id]/page.tsx<br />
          Access: /products/electronics/1, /products/clothing/5, etc.
        </code>
      </section>

      <p style={{ marginTop: "1rem" }}>
        Try visiting:
        <ul>
          <li>/products/electronics/1</li>
          <li>/products/clothing/42</li>
          <li>/products/books/99</li>
        </ul>
      </p>
    </div>
  );
}
