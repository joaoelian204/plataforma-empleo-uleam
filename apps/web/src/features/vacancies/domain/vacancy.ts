import { z } from "zod";
import { catalogs, demoConfig } from "../../../data/catalogs";
import { amount, date, text } from "../../../shared/domain/validation";
import { skillSchema } from "../../candidates/domain/profile";

export const vacancyStatus = z.enum([
  "draft",
  "in_review",
  "observed",
  "published",
  "paused",
  "closed",
  "expired",
]);
export type VacancyStatus = z.infer<typeof vacancyStatus>;
export const dependentContracts: readonly string[] = [
  "Indefinido",
  "Plazo fijo",
];
export const vacancyFields = z.object({
  title: text(5, 100),
  description: text(100, 3000),
  career: z.enum(catalogs.careers),
  city: z.enum(catalogs.cities),
  modality: z.enum(catalogs.modalities),
  contract: z.enum(catalogs.contracts),
  workday: z.enum(catalogs.workdays),
  experience: z.enum(catalogs.experiences),
  benefits: text(0, 500),
  salaryMin: amount,
  salaryMax: amount,
  positions: z.coerce
    .number()
    .int("Ingresa un número entero de plazas.")
    .min(1, "Ofrece al menos 1 plaza.")
    .max(500, "Ofrece como máximo 500 plazas."),
  opens: date,
  closes: date,
  skills: z.array(skillSchema).min(3, "Selecciona al menos 3 competencias."),
});
export const vacancyInputSchema = vacancyFields
  .refine((value) => value.salaryMax >= value.salaryMin, {
    path: ["salaryMax"],
    message: "El máximo debe ser igual o mayor al mínimo.",
  })
  .refine(
    (value) =>
      !dependentContracts.includes(value.contract) ||
      value.salaryMin >= demoConfig.minimumSalary,
    {
      path: ["salaryMin"],
      message: `En relación de dependencia el mínimo es USD ${demoConfig.minimumSalary} (SBU de demostración).`,
    },
  )
  .refine((value) => value.closes > value.opens, {
    path: ["closes"],
    message: "El cierre debe ser posterior a la publicación.",
  });
export const vacancySchema = vacancyFields.extend({
  // Vacantes guardadas antes de añadir estos campos se leen con valores neutros.
  workday: z.enum(catalogs.workdays).default("Completa"),
  experience: z.enum(catalogs.experiences).default("Sin experiencia"),
  benefits: z.string().default(""),
  id: z.string(),
  companyId: z.string(),
  status: vacancyStatus,
  reviewNote: z.string(),
});
export type Vacancy = z.infer<typeof vacancySchema>;

/** Una vacante abierta cuya fecha de cierre ya pasó se muestra como vencida. */
export function effectiveStatus(
  vacancy: Vacancy,
  today: string,
): VacancyStatus {
  return ["published", "paused"].includes(vacancy.status) &&
    vacancy.closes < today
    ? "expired"
    : vacancy.status;
}
