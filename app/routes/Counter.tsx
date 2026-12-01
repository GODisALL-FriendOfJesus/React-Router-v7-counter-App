import { useState } from "react";
import { Link } from "react-router";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ padding: "2rem" }}>
      <h2>Count: {count}</h2>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <button onClick={() => setCount((c) => c + 1)} >+1</button>
        <button onClick={() => setCount((c) => c - 1)}>-1</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
      <Link to="/">Back to Home</Link>
    </main>
  );
}