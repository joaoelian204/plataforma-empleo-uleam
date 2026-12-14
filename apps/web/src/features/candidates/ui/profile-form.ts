import { z } from "zod";
import { fileSchema } from "../../../shared/domain/validation";
import { languageSchema, skillSchema } from "../domain/profile";
import type { FieldSpec } from "../../../shared/ui/Field";
import { catalogs } from "../../../data/catalogs";

export const profileDraftSchema = z.object({
  cedula: z.string(),
  phone: z.string(),
  birthDate: z.string(),
  city: z.string(),
  career: z.string(),
  academicState: z.string(),
  summary: z.string(),
  portfolio: z.string(),
  skills: z.array(skillSchema),
  languages: z.array(languageSchema),
  education: z.array(
    z.object({
      institution: z.string(),
      title: z.string(),
      start: z.string(),
      end: z.string(),
    }),
  ),
  experience: z.array(
    z.object({
      company: z.string(),
      position: z.string(),
      start: z.string(),
      end: z.string(),
      description: z.string(),
    }),
  ),
  noExperience: z.boolean(),
  certificates: z.array(fileSchema),
  preferredModalities: z.array(z.enum(catalogs.modalities)),
  savedVacancyIds: z.array(z.string()),
  hiddenVacancyIds: z.array(z.string()),
  visible: z.boolean(),
  matchingConsent: z.boolean(),
  privacy: z.boolean(),
});
export type ProfileDraft = z.output<typeof profileDraftSchema>;
export const emptyProfile: ProfileDraft = {
  cedula: "",
  phone: "",
  birthDate: "",
  city: "",
  career: "",
  academicState: "",
  summary: "",
  portfolio: "",
  skills: [],
  languages: [],
  education: [],
  experience: [],
  noExperience: false,
  certificates: [],
  preferredModalities: [],
  savedVacancyIds: [],
  hiddenVacancyIds: [],
  visible: false,
  matchingConsent: false,
  privacy: false,
};
export const profileFields: FieldSpec[] = [
  {
    name: "cedula",
    label: "Cédula de prueba",
    required: true,
    hint: "Ejemplo sintético: 1300000005.",
  },
  { name: "phone", label: "Celular de prueba", type: "tel", required: true },
  {
    name: "birthDate",
    label: "Fecha de nacimiento",
    type: "date",
    required: true,
  },
  {
    name: "city",
    label: "Cantón de residencia",
    options: catalogs.cities,
    required: true,
  },
  {
    name: "career",
    label: "Carrera",
    options: catalogs.careers,
    required: true,
  },
  {
    name: "academicState",
    label: "Estado académico",
    options: catalogs.academicStates,
    required: true,
  },
  {
    name: "portfolio",
    label: "Portafolio",
    type: "url",
    hint: "Opcional. Debe comenzar por https://.",
  },
  {
    name: "summary",
    label: "Resumen profesional",
    type: "textarea",
    required: true,
    hint: "Entre 100 y 800 caracteres.",
  },
];
