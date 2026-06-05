import * as mundiales from "../../data/mundiales.js";

export const getAll = (req, res) => {
  const isFull = req.query.include === "full";
  const editions = mundiales.getAll();
  const contents = isFull ? editions : editions.map((item) => item.slug);
  res.json(contents);
};
