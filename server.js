import express from "express";
import cors from "cors";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// route test
app.get("/", (req, res) => {
  res.json({
    message: "BikeFlow AI backend fonctionne 🚀",
  });
});

// route IA
app.post("/api/coach", async (req, res) => {
  try {
    const { message, profile, analysis, recommendation, history } = req.body;

    const systemPrompt = `
Tu es un coach vélo expert (route, VTT XC, enduro).
Tu aides l'utilisateur à progresser.

Règles :
- Réponds en français
- Sois motivant
- Donne des conseils précis
- Adapte toi au profil

Profil :
${JSON.stringify(profile)}

Analyse :
${JSON.stringify(analysis)}

Recommandation :
${recommendation}
`;

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: [
        { role: "system", content: systemPrompt },
        ...(history || []).map((msg) => ({
          role: msg.role === "user" ? "user" : "assistant",
          content: msg.text,
        })),
        { role: "user", content: message },
      ],
    });

    res.json({
      reply: response.output_text,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      reply: "Erreur serveur IA ❌",
    });
  }
});

app.listen(PORT, () => {
  console.log("Serveur lancé sur port " + PORT);
});
