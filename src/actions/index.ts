import { defineAction } from "astro:actions";
import { z } from "astro/zod";
import { saveSignup } from "../lib/signups";

export const server = {
  signup: defineAction({
    accept: "form",
    input: z.object({
      name: z.string().trim().min(1).max(40),
      key: z.string().uuid(),
    }),
    handler: ({ name, key }) => saveSignup({ name, key }),
  }),
};