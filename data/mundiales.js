import { DatabaseSync } from "node:sqlite";
import { cwd } from "node:process";

const DATABASE_FILE = `${cwd()}/data/mundiales.db`;

// Open the SQLite database created by data/createdb.js
const db = new DatabaseSync(DATABASE_FILE);

// Return every edition
export const getAll = () => {
  return db.prepare("SELECT * FROM mundiales").all();
};

// Return a single edition that matches the slug (or undefined)
export const getBySlug = (slug) => {
  return db.prepare("SELECT * FROM mundiales WHERE slug = ?").get(slug);
};

// Return every edition won by the given champion country
export const getByChampion = (champion) => {
  return db
    .prepare("SELECT * FROM mundiales WHERE LOWER(campeon) = LOWER(?)")
    .all(champion);
};

// Return a random edition
export const getRandom = () => {
  return db.prepare("SELECT * FROM mundiales ORDER BY RANDOM() LIMIT 1").get();
};

// Return every edition whose text contains the search query
export const search = (text) => {
  const query = `%${text.toLowerCase()}%`;
  return db
    .prepare(
      `SELECT * FROM mundiales
       WHERE LOWER(nombre || ' ' || sede || ' ' || campeon || ' ' ||
                   subcampeon || ' ' || goleador || ' ' || resumen || ' ' ||
                   descripcion) LIKE ?`
    )
    .all(query);
};
