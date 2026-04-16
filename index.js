import express from "express";
import cors from "cors";

import { games } from "./fakeDB.js";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (_, res) => {
  return res.send("Game Manager API");
});

app.get("/api/games", (_, res) => {
  return res.json({ data: games });
});

app.get("/api/games/:id", (req, res) => {
  const { id } = req.params;
  const game = games.find((game) => game.id === +id);

  if (!game) {
    return res.status(404).json({ message: "Game not found" });
  }

  return res.json({ data: game });
});

app.post("/api/games", (req, res) => {
  const data = req.body;
  games.push({ ...data, id: Date.now() });

  return res.status(201).json({ message: "Game added successfully" });
});

app.patch("/api/games/:id", (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const index = games.findIndex((game) => game.id === +id);

  if (index === -1) {
    return res.status(404).json({ message: "Game not found" });
  }
  console.log(data);
  games[index] = { ...games[index], ...data };
  return res.json({ message: "Game updated successfully" });
});

app.delete("/api/games/:id", (req, res) => {
  const { id } = req.params;
  const index = games.findIndex((game) => game.id === +id);

  if (index === -1) {
    return res.status(404).json({ message: "Game not found" });
  }

  games.splice(index, 1);
  return res.json({ message: "Game deleted successfully" });
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
