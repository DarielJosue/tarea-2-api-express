import * as mundiales from "../../data/mundiales.js";

export const getBySlug = (req, res) => {
  const edition = mundiales.getBySlug(req.params.slug);
  res.json(edition);
};
