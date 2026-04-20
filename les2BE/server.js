import "dotenv/config";
import { callAssistant } from "./chat.js";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/test", async (req, res) => {
  const response = await callAssistant("waarom is de lucht rood?");
  res.json({ response });
});

app.post("/api/chat", async (req, res) => {
  const message = req.body?.message ?? "geen prompt";
  const response = await callAssistant(message);
  res.json({ response });
});

app.listen(3000, () => console.log(`Server on http://localhost:3000`));
