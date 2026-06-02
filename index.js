import express from "express";
import * as mundiales from "./data/mundiales.js";
import schema from "./routes/mundiales/search.schema.js";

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

// List every edition: slugs by default, full objects with ?include=full
app.get("/mundiales", (req, res) => {
  const isFull = req.query.include === "full";
  const editions = mundiales.getAll();
  const contents = isFull ? editions : editions.map((item) => item.slug);
  res.json(contents);
});

// Detail of a single edition by slug
app.get("/mundial/:slug", (req, res) => {
  const edition = mundiales.getBySlug(req.params.slug);
  res.json(edition);
});

// Slugs of the editions won by a given champion country
app.get("/campeon/:pais", (req, res) => {
  const editions = mundiales.getByChampion(req.params.pais);
  res.json(editions.map((item) => item.slug));
});

// A random edition
app.get("/random", (req, res) => {
  res.json(mundiales.getRandom());
});

// Search the text across all the fields of every edition (validated with Zod)
app.get("/search/:text", (req, res) => {
  const result = schema.safeParse(req.params);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  const editions = mundiales.search(result.data.text);
  res.json(editions.map((item) => item.slug));
});

// Serve the edition images as static files
app.use("/imagenes", express.static("public/imagenes"));

app.listen(PORT, HOST, () => {
  console.log(`Server at http://${HOST}:${PORT}/`);
});
