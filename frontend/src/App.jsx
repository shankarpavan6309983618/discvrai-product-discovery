
import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import AskBox from "./components/AskBox";

function App() {
  const [products, setProducts] = useState([]);
  const [summary, setSummary] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Discovery with AI</h1>
      <AskBox setProducts={setProducts} setSummary={setSummary} />
      {summary && <p><strong>AI Summary:</strong> {summary}</p>}
      <ProductList products={products} />
    </div>
  );
}

export default App;
