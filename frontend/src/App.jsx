import { useState } from "react";

export default function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getJoke = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:3001/api/joke");
      if (!res.ok) throw new Error("Network response not ok");
      const data = await res.json();
      setJoke(`${data.setup} ${data.punchline}`);
    } catch (e) {
      setError("Failed to fetch joke");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>Random Joke Generator</h1>
      <button onClick={getJoke} disabled={loading}>
        {loading ? "Loading..." : "Get Joke"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {joke && <p style={{ marginTop: 20 }}>{joke}</p>}
    </div>
  );
}
