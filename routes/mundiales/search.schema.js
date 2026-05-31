import { z } from "zod";

const schema = z.object({
  text: z
    .string()
    .trim()
    .nonempty("Search cannot be empty")
    .min(3, "Search must have at least 3 characters")
    .max(50, "Search cannot have more than 50 characters")
    .transform((value) => value.toLowerCase()),
});

export default schema;
