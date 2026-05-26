import express from "express";

const app = express();
app.enable("strict routing");

const HOST = "localhost";
const PORT = 4321;

app.listen(PORT, HOST, () => {
  console.log(`Server at http://${HOST}:${PORT}/`);
});
