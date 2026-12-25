import { z } from "zod";

const schema = z.object({
  firstname: z.string().trim().min(2).max(40),
  lastname: z.string().trim().min(2).max(40),
  email: z.string().email().max(120),
  telephoneNumber: z.string().max(20),
  message: z.string().max(1000),
  // Language of the page the form was sent from. Older clients send no
  // language and get German.
  lang: z.enum(["de", "en"]).default("de"),
});

export default schema;
