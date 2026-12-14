import { describe, expect, it } from "vitest";
import { applicationSchema } from "./application";
import {
  interviewIcs,
  interviewStatusLabels,
  validateInterviewSlot,
  type Interview,
} from "./interview";

const now = "2027-01-10T08:00:00.000Z";

describe("interview domain", () => {
  it("defaults interview to null for legacy applications", () => {
    const legacy = {
      id: "a1",
      vacancyId: "v1",
      candidateId: "c1",
      status: "submitted",
      createdAt: "2027-01-01T00:00:00.000Z",
      consentVersion: "1",
      note: "",
      interviewAt: "",
      interviewPlace: "",
      startDate: "",
      confirmed: false,
      history: [],
    };
    expect(applicationSchema.parse(legacy).interview).toBeNull();
  });

  it("rejects a past date and a short in-person place", () => {
    expect(
      validateInterviewSlot(
        { mode: "in_person", at: "2027-01-01T10:00", location: "Aula" },
        now,
      ),
    ).toEqual({
      at: "Selecciona una fecha y hora futuras.",
      location: "Indica el lugar (mínimo 5 caracteres).",
    });
  });

  it("rejects non-https and unsafe virtual links", () => {
    const base = { mode: "virtual" as const, at: "2027-02-01T10:00" };
    const message = "Ingresa un enlace https válido.";
    expect(
      validateInterviewSlot({ ...base, location: "http://x" }, now),
    ).toEqual({ location: message });
    expect(
      validateInterviewSlot({ ...base, location: "https://x<script>" }, now),
    ).toEqual({ location: message });
  });

  it("accepts a valid future slot", () => {
    expect(
      validateInterviewSlot(
        { mode: "virtual", at: "2027-02-01T10:00", location: "https://meet.test/abc" },
        now,
      ),
    ).toEqual({});
  });

  it("labels every status", () => {
    expect(interviewStatusLabels).toEqual({
      pending: "Pendiente de respuesta",
      confirmed: "Confirmada",
      reschedule_requested: "Reprogramación solicitada",
      cancelled: "Cancelada",
    });
  });

  it("builds an escaped ics with one hour duration", () => {
    const interview: Interview = {
      mode: "in_person",
      at: "2027-01-15T10:30",
      location: "Aula 1, Edificio; Norte",
      message: "",
      status: "pending",
      proposal: null,
      reason: "",
      log: [],
    };
    const ics = interviewIcs({
      title: "Analista, Senior",
      company: "Acme",
      interview,
    });
    expect(ics).toContain("BEGIN:VCALENDAR\r\n");
    expect(ics).toContain("BEGIN:VEVENT");
    expect(ics).toContain("DTSTART:20270115T103000");
    expect(ics).toContain("DTEND:20270115T113000");
    expect(ics).toContain("SUMMARY:Entrevista: Analista\\, Senior - Acme");
    expect(ics).toContain("LOCATION:Aula 1\\, Edificio\\; Norte");
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
  });
});
