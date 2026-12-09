import { z } from "zod";
import {
  consent,
  email,
  password,
  personName,
  text,
} from "../../../shared/domain/validation";

export const roleSchema = z.enum(["candidate", "company", "admin"]);
export type Role = z.infer<typeof roleSchema>;
export const userSchema = z.object({
  id: z.string(),
  name: text(2, 120),
  email,
  role: roleSchema,
  verified: z.boolean(),
  passwordHash: z.string(),
  salt: z.string(),
  consentVersion: z.string(),
  consentAt: z.string(),
  failedAttempts: z.number().int().min(0).default(0),
  lockedUntil: z.string().default(""),
});
export type User = z.infer<typeof userSchema>;
export const registrationSchema = z
  .object({
    name: personName,
    email,
    password,
    confirmation: z.string(),
    role: z.enum(["candidate", "company"]),
    terms: consent,
  })
  .refine((value) => value.password === value.confirmation, {
    path: ["confirmation"],
    message: "Las contraseñas deben coincidir.",
  });
export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Ingresa tu contraseña de prueba."),
});
