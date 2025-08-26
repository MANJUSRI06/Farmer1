import express from "express";
import fetch from "node-fetch";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// ⚠️ Don't hardcode API key directly in code.
// Use environment variable instead (safer).
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || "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";

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ reply: "❌ Message is required." });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.1-8b-instruct:free", // free model
        messages: [{ role: "user", content: message }],
      }),
    });

    // Log full response (debugging)
    const data = await response.json();
    console.log("🔍 OpenRouter response:", JSON.stringify(data, null, 2));

    if (data.error) {
      return res.status(500).json({ reply: "API Error: " + data.error.message });
    }

    if (!data.choices || !data.choices[0]?.message?.content) {
      return res.status(500).json({ reply: "⚠️ No valid response from AI." });
    }

    res.json({ reply: data.choices[0].message.content });
  } catch (error) {
    console.error("❌ Backend error:", error);
    res.status(500).json({ reply: "Server crashed: " + error.message });
  }
});

app.listen(3001, () =>
  console.log("✅ AgriCare AI running on port 3001 with OpenRouter")
);
