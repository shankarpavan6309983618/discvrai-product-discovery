
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const products = require("./products");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/ask", async (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ error: "Query is required" });
  }

  try {
    const prompt = `
You are a product search assistant.

User query: "${query}"

Available products:
${JSON.stringify(products)}

Return ONLY valid JSON:
{
  "productIds": ["P001"],
  "summary": "Short explanation"
}
`;

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        }
      }
    );

    const rawText = response.data.choices[0].message.content;

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      return res.status(500).json({
        error: "Failed to parse AI response."
      });
    }

    const matchedProducts = products.filter(p =>
      parsed.productIds?.includes(p.id)
    );

    res.json({
      products: matchedProducts,
      summary: parsed.summary || ""
    });

  } catch (error) {
    res.status(502).json({
      error: "AI service temporarily unavailable. Please try again."
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
