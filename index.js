import express from "express";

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

app.listen(PORT, HOST, () => {
  console.log(`Server at http://${HOST}:${PORT}/`);
});
