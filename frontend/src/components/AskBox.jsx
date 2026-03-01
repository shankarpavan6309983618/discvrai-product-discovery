
import { useState } from "react";

const AskBox = ({ setProducts, setSummary }) => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query })
      });

      if (!response.ok) {
        throw new Error("Failed request");
      }

      const data = await response.json();
      setProducts(data.products);
      setSummary(data.summary);

    } catch (err) {
      setError("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask about products..."
      />
      <button onClick={handleAsk} disabled={loading}>
        {loading ? "Searching..." : "Ask"}
      </button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default AskBox;
