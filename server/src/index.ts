import express from "express";
import cors from "cors";
import pokemonRouter from "./routes/pokemon";

const app = express();
const PORT = 3000;

// Allow the React dev server (Vite) to call this API from the browser.
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/api/pokemon", pokemonRouter);

// Any route that doesn't exist → JSON 404 (instead of Express's default HTML page).
app.use((req, res) => {
  res.status(404).json({ error: `No route for ${req.method} ${req.path}` });
});

// Error handler: e.g. a request body that isn't valid JSON → JSON error response.
// Express recognizes this as an error handler because it takes 4 arguments,
// so _req and _next must stay even though they're unused (the _ marks them as intentionally unused).
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const status = err.status ?? 500;
  res
    .status(status)
    .json({ error: status === 400 ? "Request body is not valid JSON" : "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
