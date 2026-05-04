import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 NÃO exponha no front
const API_KEY = "";
const ENDPOINT = "";

app.post("/chat", async (req, res) => {
  try {
    const pergunta = req.body.pergunta;

    // ✅ valida entrada
    if (!pergunta) {
      return res.json({ error: "Digite uma pergunta." });
    }

    // ✅ valida configuração
    if (!API_KEY || !ENDPOINT) {
      return res.json({
        error: "Configure a API_KEY e o ENDPOINT no server.js antes de usar."
      });
    }

    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": API_KEY,
      },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content: "Você é especialista em pizzas. Seja direto e amigável.",
          },
          {
            role: "user",
            content: pergunta,
          },
        ],
        temperature: 0.3,
        max_tokens: 500,
      }),
    });

    const data = await response.json();

    // ✅ tratamento erro Azure
    if (data.error) {
      return res.json({ error: data.error.message });
    }

    res.json(data);

  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});