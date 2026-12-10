import { z } from "zod";
import { catalogs } from "../../../data/catalogs";
import {
  consent,
  date,
  fileSchema,
  httpsUrl,
  phone,
  text,
  validCedula,
} from "../../../shared/domain/validation";

export const skillSchema = z.object({
  name: z.enum(catalogs.skills),
  level: z.enum(catalogs.levels),
});
export const languageSchema = z.object({
  name: z.enum(catalogs.languages),
  level: z.enum(catalogs.languageLevels),
});
export const educationSchema = z
  .object({
    institution: text(3, 120),
    title: text(3, 120),
    start: date,
    end: date,
  })
  .refine((value) => value.end >= value.start, {
    path: ["end"],
    message: "La fecha final debe ser igual o posterior al inicio.",
  });
export const experienceSchema = z
  .object({
    company: text(3, 120),
    position: text(3, 100),
    start: date,
    end: z.union([date, z.literal("")]),
    description: text(0, 1000),
  })
  .refine((value) => !value.end || value.end >= value.start, {
    path: ["end"],
    message: "La fecha final debe ser igual o posterior al inicio.",
  });
export const profileSchema = z
  .object({
    userId: z.string(),
    cedula: z
      .string()
      .refine(
        validCedula,
        "Ingresa una cédula de prueba válida de 10 dígitos.",
      ),
    phone,
    birthDate: date,
    city: z.enum(catalogs.cities),
    career: z.enum(catalogs.careers),
    academicState: z.enum(catalogs.academicStates),
    summary: text(100, 800),
    portfolio: httpsUrl,
    skills: z
      .array(skillSchema)
      .min(3, "Selecciona al menos 3 competencias.")
      .max(15),
    languages: z
      .array(languageSchema)
      .max(catalogs.languages.length)
      .refine(
        (items) => new Set(items.map((item) => item.name)).size === items.length,
        "Cada idioma puede registrarse una sola vez.",
      )
      .default([]),
    education: z
      .array(educationSchema)
      .min(1, "Agrega tu formación académica.")
      .max(10),
    experience: z.array(experienceSchema).max(10),
    noExperience: z.boolean(),
    certificates: z.array(fileSchema).max(5),
    visible: z.boolean(),
    matchingConsent: z.boolean(),
    privacy: consent,
    consentVersion: z.string(),
    updatedAt: z.string(),
  })
  .refine((value) => value.noExperience || value.experience.length > 0, {
    path: ["experience"],
    message: "Agrega una experiencia o marca «Sin experiencia».",
  });
export type CandidateProfile = z.infer<typeof profileSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type Language = z.infer<typeof languageSchema>;

export function isAdult(birthDate: string, today: string): boolean {
  const birthday = new Date(birthDate + "T00:00:00Z");
  birthday.setUTCFullYear(birthday.getUTCFullYear() + 18);
  return birthday.toISOString().slice(0, 10) <= today;
}
