import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
const PORT = 5174;

app.use(cors());
app.use(express.json());

// Health check (to test in browser)
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.post("/api/chat", async (req, res) => {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Missing OPENAI_API_KEY in .env" });
    }

    const { messages } = req.body;
    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: "messages must be an array" });
    }

    const system = {
      role: "system",
      content:
        "You are FRAM customer support. Answer questions about FRAM (a sustainable Norwegian food delivery service) and partner farms. Be concise, friendly, and factual. If you are unsure, say so. Do not request or store sensitive personal data."
    };

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [system, ...messages],
        temperature: 0.4
      })
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      console.error("OpenAI API error:", response.status, text);
      return res.status(500).json({ error: "OpenAI error", details: text });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content ?? "Sorry, no reply.";

    return res.json({ reply });
  } catch (err) {
    return res.status(500).json({ error: "Server error", details: String(err) });
  }
});

app.listen(PORT, () => {
  console.log(`✅ AI server running on http://localhost:${PORT}`);
});