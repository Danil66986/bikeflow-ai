import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "BikeFlow IA gratuite fonctionne 🚀" });
});

app.post("/api/coach", (req, res) => {
  const { message, profile, analysis } = req.body;
  const text = String(message || "").toLowerCase();

  let reply = "Je te conseille une semaine simple : 1 endurance, 1 intensité courte, 1 technique, 1 sortie longue et 2 jours de récupération.";

  if (text.includes("course") || text.includes("compétition")) {
    reply = `Pour ta course en ${profile?.discipline || "vélo"}, fais 2 séances intensité, 1 technique, 1 sortie longue et garde du repos avant la course.`;
  }

  if (text.includes("fatigue") || text.includes("repos")) {
    reply = "Si tu es fatigué, fais repos ou sortie très légère 30-45 min. La récupération = progression.";
  }

  if (text.includes("enduro") || text.includes("vtt")) {
    reply = "Travaille freinage, virages, trajectoires et relances. La technique fait gagner énormément en enduro.";
  }

  if (text.includes("plan")) {
    reply = "Plan simple : lundi repos, mardi intensité, mercredi technique, jeudi endurance, vendredi repos, samedi long, dimanche récup.";
  }

  if (text.includes("poids")) {
    reply = "Pour perdre du poids : endurance Z2, bonne alimentation et sommeil. Pas de restriction extrême.";
  }

  res.json({ reply });
});

app.listen(PORT, () => {
  console.log("BikeFlow IA gratuite lancée");
});
