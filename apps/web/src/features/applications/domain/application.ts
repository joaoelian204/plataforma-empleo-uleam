import { z } from "zod";
import { date } from "../../../shared/domain/validation";
import { interviewSchema } from "./interview";

export const applicationStatus = z.enum([
  "submitted",
  "in_review",
  "shortlisted",
  "interview",
  "evaluation",
  "offer",
  "hired",
  "rejected",
  "withdrawn",
]);
export type ApplicationStatus = z.infer<typeof applicationStatus>;
export const applicationSchema = z.object({
  id: z.string(),
  vacancyId: z.string(),
  candidateId: z.string(),
  status: applicationStatus,
  createdAt: z.string(),
  consentVersion: z.string(),
  note: z.string(),
  /** Carta de presentación opcional del candidato (A.6, hasta 1.500 caracteres). */
  coverLetter: z.string().default(""),
  /** Calificación interna del reclutador de 1 a 5 (A.7); null si no se calificó. */
  rating: z.number().int().min(1).max(5).nullable().default(null),
  /** Entrevista estructurada (propuesta, respuesta del candidato); null si no hay. */
  interview: interviewSchema.nullable().default(null),
  interviewAt: z.string(),
  interviewPlace: z.string(),
  interviewResponse: z
    .enum(["pending", "accepted", "proposed", "declined"])
    .default("pending"),
  proposedInterviewAt: z.string().default(""),
  interviewResponseReason: z.string().default(""),
  startDate: z.union([date, z.literal("")]),
  confirmed: z.boolean(),
  rejectionReason: z.string().default(""),
  /** Solicitud del candidato de revisión humana (sección 10.5, derecho de reclamo). */
  reviewRequest: z.string().default(""),
  reviewResponse: z.string().default(""),
  history: z.array(
    z.object({ status: applicationStatus, at: z.string(), note: z.string() }),
  ),
});
export type Application = z.infer<typeof applicationSchema>;
export const transitions: Record<ApplicationStatus, ApplicationStatus[]> = {
  submitted: ["in_review", "rejected"],
  in_review: ["shortlisted", "rejected"],
  shortlisted: ["interview", "rejected"],
  interview: ["evaluation", "rejected"],
  evaluation: ["offer", "rejected"],
  offer: ["hired", "rejected"],
  hired: [],
  rejected: [],
  withdrawn: [],
};
