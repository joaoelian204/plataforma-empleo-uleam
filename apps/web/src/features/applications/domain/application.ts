import { z } from "zod";
import { date } from "../../../shared/domain/validation";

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
  interviewAt: z.string(),
  interviewPlace: z.string(),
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
