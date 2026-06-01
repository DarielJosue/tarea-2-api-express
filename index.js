import express from "express";
import data from "./data/data.json" with { type: "json" };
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
  const contents = isFull ? data : data.map((item) => item.slug);
  res.json(contents);
});

// Detail of a single edition by slug
app.get("/mundial/:slug", (req, res) => {
  const edition = data.find((item) => item.slug === req.params.slug);
  res.json(edition);
});

// Slugs of the editions won by a given champion country
app.get("/campeon/:pais", (req, res) => {
  const pais = req.params.pais.toLowerCase();
  const editions = data.filter((item) => item.campeon.toLowerCase() === pais);
  res.json(editions.map((item) => item.slug));
});

// A random edition
app.get("/random", (req, res) => {
  const edition = data[Math.floor(Math.random() * data.length)];
  res.json(edition);
});

// Search the text across all the fields of every edition (validated with Zod)
app.get("/search/:text", (req, res) => {
  const result = schema.safeParse(req.params);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  const text = result.data.text;
  const editions = data.filter((item) =>
    `${item.nombre} ${item.sede} ${item.campeon} ${item.subcampeon} ${item.goleador} ${item.resumen} ${item.descripcion}`
      .toLowerCase()
      .includes(text)
  );
  res.json(editions.map((item) => item.slug));
});

// Serve the edition images as static files
app.use("/imagenes", express.static("public/imagenes"));

app.listen(PORT, HOST, () => {
  console.log(`Server at http://${HOST}:${PORT}/`);
});
