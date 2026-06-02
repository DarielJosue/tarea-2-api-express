import data from "./data.json" with { type: "json" };

// Return every edition
export const getAll = () => {
  return data;
};

// Return a single edition that matches the slug (or undefined)
export const getBySlug = (slug) => {
  return data.find((item) => item.slug === slug);
};

// Return every edition won by the given champion country
export const getByChampion = (champion) => {
  return data.filter(
    (item) => item.campeon.toLowerCase() === champion.toLowerCase()
  );
};

// Return a random edition
export const getRandom = () => {
  return data[Math.floor(Math.random() * data.length)];
};

// Return every edition whose text contains the search query
export const search = (text) => {
  const query = text.toLowerCase();
  return data.filter((item) =>
    `${item.nombre} ${item.sede} ${item.campeon} ${item.subcampeon} ${item.goleador} ${item.resumen} ${item.descripcion}`
      .toLowerCase()
      .includes(query)
  );
};
