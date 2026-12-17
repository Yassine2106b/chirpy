import { z } from "zod";

export const RegisterSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Au moins 3 caractères")
    .max(20, "Au plus 20 caractères")
    .regex(/^[a-z0-9_]+$/i, "Lettres, chiffres, underscore uniquement"),
  password: z.string().min(6, "Au moins 6 caractères"),
  displayName: z.string().trim().min(1, "Nom affiché requis").max(40, "Au plus 40 caractères"),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;