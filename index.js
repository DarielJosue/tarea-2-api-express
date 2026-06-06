import express from "express";
import { getAll } from "./routes/mundiales/getAll.js";
import { getBySlug } from "./routes/mundiales/getBySlug.js";
import { getByChampion } from "./routes/mundiales/getByChampion.js";
import { random } from "./routes/mundiales/random.js";
import { search } from "./routes/mundiales/search.js";

const app = express();
app.enable("strict routing");

const HOST = "localhost";
const PORT = 4321;

// Root route: information about the API
app.get("/", (req, res) =>
  res.json({
    name: "Copa Mundial FIFA API",
    version: "1.0",
    description: "API REST sobre las ediciones de la Copa Mundial de la FIFA",
    endpoints: {
      "/mundiales": "Lista de slugs (acepta ?include=full)",
      "/mundial/:slug": "Detalle de una edicion por slug",
      "/campeon/:pais": "Slugs de las ediciones ganadas por un pais",
      "/random": "Una edicion al azar",
      "/search/:text": "Busqueda por texto (minimo 3 caracteres)",
      "/imagenes/*": "Imagenes estaticas de las ediciones",
    },
  })
);

app.get("/mundiales", getAll);
app.get("/mundial/:slug", getBySlug);
app.get("/campeon/:pais", getByChampion);
app.get("/random", random);
app.get("/search/:text", search);

app.use("/imagenes", express.static("public/imagenes"));

app.use((req, res) => {
  res.status(404).json({ error: "Path not found" });
});

app.listen(PORT, HOST, () => {
  console.log(`Server at http://${HOST}:${PORT}/`);
});
