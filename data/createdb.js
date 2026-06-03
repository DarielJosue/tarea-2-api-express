import { DatabaseSync } from "node:sqlite";
import data from "./data.json" with { type: "json" };
import { cwd } from "node:process";
import { readFileSync } from "node:fs";

const DATABASE_FILE = `${cwd()}/data/mundiales.db`;
const CREATE_SCRIPT = `${cwd()}/data/CREATE.SQL`;

// Open the database (the file is created if it does not exist)
const db = new DatabaseSync(DATABASE_FILE);

// Read the SQL script, run it and create the tables in SQLite
const sql = readFileSync(CREATE_SCRIPT, "utf-8");
db.exec(sql);

// Insert every edition from data.json into the table
const insert = db.prepare(
  `INSERT INTO mundiales
     (nombre, anio, sede, campeon, subcampeon, goleador, equipos, imagen, slug, resumen, descripcion)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);

for (const item of data) {
  insert.run(
    item.nombre,
    item.anio,
    item.sede,
    item.campeon,
    item.subcampeon,
    item.goleador,
    item.equipos,
    item.imagen,
    item.slug,
    item.resumen,
    item.descripcion
  );
}

console.log(`Database created with ${data.length} editions at ${DATABASE_FILE}`);
db.close();
