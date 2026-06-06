import * as mundiales from "../../data/mundiales.js";

const notFound = (res, message) => {
  return res.status(404).json({ error: message });
};

export const getBySlug = (req, res) => {
  const edition = mundiales.getBySlug(req.params.slug);
  if (!edition) return notFound(res, "World Cup edition not found");
  res.json(edition);
};
