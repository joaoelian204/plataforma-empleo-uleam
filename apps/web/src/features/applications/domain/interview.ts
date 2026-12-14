import { z } from "zod";
import type { FieldErrors } from "../../../shared/domain/validation";
import type { ApplicationStatus } from "./application";

export const interviewStatus = z.enum([
  "pending",
  "confirmed",
  "reschedule_requested",
  "cancelled",
]);
export type InterviewStatus = z.infer<typeof interviewStatus>;

export const interviewSchema = z.object({
  mode: z.enum(["in_person", "virtual"]),
  /** Fecha y hora local, como la entrega `<input type="datetime-local">`. */
  at: z.string(),
  /** Dirección (presencial) o enlace https (virtual). */
  location: z.string(),
  message: z.string(),
  status: interviewStatus,
  proposal: z.object({ at: z.string(), note: z.string() }).nullable(),
  reason: z.string(),
  log: z.array(z.object({ at: z.string(), text: z.string() })),
});
export type Interview = z.infer<typeof interviewSchema>;

export const interviewStatusLabels: Record<InterviewStatus, string> = {
  pending: "Pendiente de respuesta",
  confirmed: "Confirmada",
  reschedule_requested: "Reprogramación solicitada",
  cancelled: "Cancelada",
};

/**
 * Estado a mostrar: una entrevista no cancelada de una postulación ya
 * rechazada o retirada deja de estar vigente.
 */
export function interviewDisplayStatus(
  applicationStatus: ApplicationStatus,
  interview: Interview,
): { label: string; closed: boolean } {
  if (
    (applicationStatus === "rejected" || applicationStatus === "withdrawn") &&
    interview.status !== "cancelled"
  )
    return { label: "Proceso finalizado", closed: true };
  return { label: interviewStatusLabels[interview.status], closed: false };
}

export function validateInterviewSlot(
  input: { mode: Interview["mode"]; at: string; location: string },
  now: string,
): FieldErrors {
  const errors: FieldErrors = {};
  const at = Date.parse(input.at);
  if (Number.isNaN(at) || at <= Date.parse(now))
    errors.at = "Selecciona una fecha y hora futuras.";
  const location = input.location.trim();
  if (input.mode === "in_person") {
    if (location.length < 5)
      errors.location = "Indica el lugar (mínimo 5 caracteres).";
  } else if (!/^https:\/\/\S+$/i.test(location) || /[<>]/.test(location)) {
    errors.location = "Ingresa un enlace https válido.";
  }
  return errors;
}

const escapeText = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n|\r|\n/g, "\\n");

/** "2027-01-15T10:30" -> "20270115T103000" (hora flotante, sin zona). */
function icsLocal(value: string, addMinutes = 0): string {
  const [datePart, timePart = "00:00"] = value.split("T");
  const [y, mo, d] = datePart.split("-").map(Number);
  const [h, mi] = timePart.split(":").map(Number);
  const moment = new Date(Date.UTC(y, mo - 1, d, h, mi + addMinutes));
  const pad = (n: number, len = 2) => String(n).padStart(len, "0");
  return (
    `${pad(moment.getUTCFullYear(), 4)}${pad(moment.getUTCMonth() + 1)}${pad(moment.getUTCDate())}` +
    `T${pad(moment.getUTCHours())}${pad(moment.getUTCMinutes())}00`
  );
}

/** Marca ISO -> "20270110T130509Z" (UTC). */
function icsUtc(value: string): string {
  return new Date(value).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
}

/** Pliega líneas de más de 75 octetos (RFC 5545 §3.1) sin partir caracteres UTF-8. */
function foldLine(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    const limit = parts.length ? 74 : 75;
    if (size + bytes > limit) {
      parts.push(current);
      current = "";
      size = 0;
    }
    current += char;
    size += bytes;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

export function interviewIcs(input: {
  title: string;
  company: string;
  interview: Interview;
  /** Identificador estable del evento (id de la postulación). */
  uid: string;
  /** Marca ISO del momento de generación. */
  now: string;
}): string {
  const { interview } = input;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ULEAM//Plataforma de Empleo//ES",
    "BEGIN:VEVENT",
    `UID:${escapeText(input.uid)}@uleam.test`,
    `DTSTAMP:${icsUtc(input.now)}`,
    `DTSTART:${icsLocal(interview.at)}`,
    `DTEND:${icsLocal(interview.at, 60)}`,
    `SUMMARY:${escapeText(`Entrevista: ${input.title} - ${input.company}`)}`,
    `LOCATION:${escapeText(interview.location)}`,
    ...(interview.message.trim()
      ? [`DESCRIPTION:${escapeText(interview.message.trim())}`]
      : []),
    `SEQUENCE:${interview.log.length}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
