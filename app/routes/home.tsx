import { Link } from "react-router";

export default function Home() {
  return (
    <main style={{ padding: "1rem" }}>
      <h1>React Router v7 Counter App</h1>
      <Link to="/counter">Open Counter</Link>
    </main>
  );
}