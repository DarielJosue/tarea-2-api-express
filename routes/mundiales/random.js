import * as mundiales from "../../data/mundiales.js";

export const random = (req, res) => {
  res.json(mundiales.getRandom());
};
