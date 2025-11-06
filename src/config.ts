import { z } from "zod";

export const configSchema = z.object({
  VITE_TITLE: z.string().min(1),
  VITE_API_URL: z.url(),
  VITE_MY_MODE: z.union([
    z.literal("development"),
    z.literal("staging"),
    z.literal("production"),
  ]),
});

export const config = configSchema.parse(import.meta.env);
