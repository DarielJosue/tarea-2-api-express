import * as mundiales from "../../data/mundiales.js";

export const getByChampion = (req, res) => {
  const editions = mundiales.getByChampion(req.params.pais);
  const slugs = editions.map((item) => item.slug);
  res.json(slugs);
};
