import { Router } from "express";
import { teams } from "../data/teams";
import type { Team } from "../../../src/types/team";

const router = Router();

// Routes:
//   GET    /       → list all teams
//   GET    /:id    → get one team
//   POST   /       → create a team
//   PUT    /:id    → replace a team
//   PATCH  /:id    → partially update a team
//   DELETE /:id    → delete a team

// Checks that a value is an array where every item is a string.
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

// GET / → list all teams
router.get("/", (req, res) => {
  res.json(teams);
});

// GET /:id → get one team
router.get("/:id", (req, res) => {
  const team = teams.find((t) => t.id === req.params.id);

  if (!team) {
    res.status(404).json({ error: `Team ${req.params.id} not found` });
    return;
  }

  res.json(team);
});

// POST / → create a team
router.post("/", (req, res) => {
  const { name, pokemon } = req.body ?? {};

  if (typeof name !== "string" || name.trim() === "") {
    res.status(400).json({ error: "name is required and must be a non-empty string" });
    return;
  }
  if (!isStringArray(pokemon)) {
    res.status(400).json({ error: "pokemon is required and must be an array of strings" });
    return;
  }

  // Next id = highest existing id + 1 (ids are stored as strings).
  const nextId = teams.reduce((max, t) => Math.max(max, Number(t.id)), 0) + 1;

  const newTeam: Team = { id: String(nextId), name: name.trim(), pokemon };
  teams.push(newTeam);

  res.status(201).json(newTeam);
});

// PUT /:id → replace a team (name and pokemon are both required)
router.put("/:id", (req, res) => {
  const index = teams.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    res.status(404).json({ error: `Team ${req.params.id} not found` });
    return;
  }

  const { name, pokemon } = req.body ?? {};

  if (typeof name !== "string" || name.trim() === "") {
    res.status(400).json({ error: "name is required and must be a non-empty string" });
    return;
  }
  if (!isStringArray(pokemon)) {
    res.status(400).json({ error: "pokemon is required and must be an array of strings" });
    return;
  }

  // Keep the id from the URL; replace everything else.
  const updatedTeam: Team = { id: req.params.id, name: name.trim(), pokemon };
  teams[index] = updatedTeam;

  res.json(updatedTeam);
});

// PATCH /:id → partially update a team (only the fields sent are changed)
router.patch("/:id", (req, res) => {
  const team = teams.find((t) => t.id === req.params.id);

  if (!team) {
    res.status(404).json({ error: `Team ${req.params.id} not found` });
    return;
  }

  const { name, pokemon } = req.body ?? {};

  if (name === undefined && pokemon === undefined) {
    res.status(400).json({ error: "send at least one field to update: name or pokemon" });
    return;
  }
  if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
    res.status(400).json({ error: "name must be a non-empty string" });
    return;
  }
  if (pokemon !== undefined && !isStringArray(pokemon)) {
    res.status(400).json({ error: "pokemon must be an array of strings" });
    return;
  }

  if (name !== undefined) team.name = name.trim();
  if (pokemon !== undefined) team.pokemon = pokemon;

  res.json(team);
});

// DELETE /:id → delete a team
router.delete("/:id", (req, res) => {
  const index = teams.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    res.status(404).json({ error: `Team ${req.params.id} not found` });
    return;
  }

  teams.splice(index, 1);

  // 204 No Content: success, with no response body.
  res.status(204).send();
});

export default router;
