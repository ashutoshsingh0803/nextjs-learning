// EXAMPLE 7: Custom Hook - useLocalStorage
// Location: src/lib/hooks/useLocalStorage.ts and example

"use client";

import { useState, useEffect } from "react";

// Custom Hook
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoading, setIsLoading] = useState(true);

  // Read from localStorage on mount
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      setIsLoading(false);
    }
  }, [key]);

  // Write to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  };

  return [storedValue, setValue] as const;
}

// Example using custom hook
export function CustomHookExample() {
  const [favorites, setFavorites] = useLocalStorage<string[]>("favorites", []);
  const [newItem, setNewItem] = useState("");

  const addFavorite = () => {
    if (newItem.trim() && !favorites.includes(newItem)) {
      setFavorites([...favorites, newItem]);
      setNewItem("");
    }
  };

  const removeFavorite = (item: string) => {
    setFavorites(favorites.filter((fav) => fav !== item));
  };

  return (
    <div style={{ border: "1px solid #9b59b6", padding: "1rem", margin: "1rem 0" }}>
      <h2>Custom Hook - useLocalStorage</h2>
      <p style={{ fontSize: "0.9em", color: "#666" }}>
        Custom hook persists data to localStorage
      </p>

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add favorite..."
          onKeyPress={(e) => e.key === "Enter" && addFavorite()}
          style={{ padding: "0.5rem", marginRight: "0.5rem" }}
        />
        <button onClick={addFavorite}>Add</button>
      </div>

      <div>
        <h3>Your Favorites:</h3>
        {favorites.length === 0 ? (
          <p style={{ color: "#999" }}>No favorites yet</p>
        ) : (
          <ul>
            {favorites.map((item) => (
              <li
                key={item}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.5rem",
                  backgroundColor: "#f5f5f5",
                  marginBottom: "0.25rem",
                  borderRadius: "4px",
                }}
              >
                <span>{item}</span>
                <button
                  onClick={() => removeFavorite(item)}
                  style={{
                    padding: "0.25rem 0.5rem",
                    backgroundColor: "#e74c3c",
                    color: "white",
                    border: "none",
                    borderRadius: "3px",
                    cursor: "pointer",
                    fontSize: "0.8em",
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
