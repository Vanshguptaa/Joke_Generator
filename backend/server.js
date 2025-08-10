import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/joke", async (req, res) => {
  const r = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await r.json();
  res.json(data);
});

app.listen(3001, () => console.log("Server running on http://localhost:3001"));
