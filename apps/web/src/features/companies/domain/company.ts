import { z } from "zod";
import { catalogs } from "../../../data/catalogs";
import {
  consent,
  email,
  fileSchema,
  httpsUrl,
  phone,
  text,
  validRuc,
} from "../../../shared/domain/validation";

export const companyStatus = z.enum([
  "pending",
  "observed",
  "approved",
  "rejected",
  "suspended",
]);
export const companyInputSchema = z.object({
  name: text(3, 150),
  ruc: z
    .string()
    .refine(
      validRuc,
      "Ingresa 13 dígitos: cédula válida + 001, o RUC de estructura pública o privada.",
    ),
  sector: z.enum(catalogs.sectors),
  city: z.enum(catalogs.cities),
  address: text(10, 200),
  email,
  phone,
  website: httpsUrl,
  representative: text(3, 120),
  representativeRole: text(3, 80),
  representativeEmail: email,
  representativePhone: phone,
  description: text(100, 1500),
  documents: z
    .array(fileSchema)
    .length(3, "Adjunta RUC, nombramiento y cédula del representante en PDF."),
  privacy: consent,
});
export const companySchema = companyInputSchema.extend({
  // Empresas guardadas antes de añadir los datos del representante se leen vacías.
  representativeRole: z.string().default(""),
  representativeEmail: z.string().default(""),
  representativePhone: z.string().default(""),
  id: z.string(),
  userId: z.string(),
  status: companyStatus,
  reviewNote: z.string(),
  consentVersion: z.string(),
  submittedAt: z.string().default(""),
});
export type Company = z.infer<typeof companySchema>;

/** SOP fase 4: la verificación se resuelve en un máximo de 48 horas laborables. */
export const verificationBusinessDays = 2;

export function verificationDeadline(submittedAt: string): Date {
  const deadline = new Date(submittedAt);
  let remaining = verificationBusinessDays;
  while (remaining > 0) {
    deadline.setUTCDate(deadline.getUTCDate() + 1);
    if (![0, 6].includes(deadline.getUTCDay())) remaining--;
  }
  return deadline;
}
