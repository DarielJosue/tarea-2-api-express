import * as mundiales from "../../data/mundiales.js";
import schema from "./search.schema.js";

export const search = (req, res) => {
  const result = schema.safeParse(req.params);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  const editions = mundiales.search(result.data.text);
  const slugs = editions.map((item) => item.slug);
  res.json(slugs);
};
