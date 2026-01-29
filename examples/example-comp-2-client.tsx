// EXAMPLE 2: Client Component - Interactive
// Location: src/app/examples/client-component.tsx
// Client Components run in browser, can use hooks

"use client";

import { useState } from "react";

export function ClientComponentExample() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState("");
  const [items, setItems] = useState<string[]>([]);

  const handleAddItem = () => {
    if (input.trim()) {
      setItems([...items, input]);
      setInput("");
    }
  };

  return (
    <div style={{ border: "1px solid green", padding: "1rem", margin: "1rem 0" }}>
      <h2>Client Component Example</h2>
      <p style={{ fontSize: "0.9em", color: "#666" }}>
        This component is interactive - runs in browser with JavaScript
      </p>

      <section style={{ marginBottom: "1.5rem" }}>
        <h3>Counter (useState)</h3>
        <p>Count: {count}</p>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button onClick={() => setCount(count + 1)}>Increment</button>
          <button onClick={() => setCount(count - 1)}>Decrement</button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </section>

      <section>
        <h3>Todo List (useState with array)</h3>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add an item..."
            onKeyPress={(e) => e.key === "Enter" && handleAddItem()}
            style={{ padding: "0.5rem", flex: 1 }}
          />
          <button onClick={handleAddItem}>Add</button>
        </div>
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
