import { describe, expect, it } from "vitest";
import { applicationSchema } from "./application";
import {
  interviewDisplayStatus,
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
        {
          mode: "virtual",
          at: "2027-02-01T10:00",
          location: "https://meet.test/abc",
        },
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
      uid: "app-123",
      now: "2027-01-10T13:05:09.000Z",
    });
    expect(ics).toContain("BEGIN:VCALENDAR\r\n");
    expect(ics).toContain("BEGIN:VEVENT");
    expect(ics).toContain("DTSTART:20270115T103000");
    expect(ics).toContain("DTEND:20270115T113000");
    expect(ics).toContain("SUMMARY:Entrevista: Analista\\, Senior - Acme");
    expect(ics).toContain("LOCATION:Aula 1\\, Edificio\\; Norte");
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
  });

  it("stamps the event in UTC from now and uses a unique uid", () => {
    const ics = interviewIcs({
      title: "Analista",
      company: "Acme",
      interview: { ...baseInterview, at: "2027-01-15T10:30" },
      uid: "app-123",
      now: "2027-01-10T13:05:09.000Z",
    });
    expect(ics).toMatch(/\r\nDTSTAMP:\d{8}T\d{6}Z\r\n/);
    expect(ics).toContain("DTSTAMP:20270110T130509Z\r\n");
    expect(ics).toMatch(/\r\nUID:[^\r]*app-123[^\r]*\r\n/);
  });

  it("folds lines longer than 75 octets", () => {
    const location = `Edificio Central de Postgrado, Avenida Circunvalación, ${"Sala ñandú ".repeat(8)}`;
    const ics = interviewIcs({
      title: "Analista",
      company: "Acme",
      interview: { ...baseInterview, location },
      uid: "app-123",
      now: "2027-01-10T13:05:09.000Z",
    });
    const lines = ics.split("\r\n");
    const encoder = new TextEncoder();
    for (const line of lines)
      expect(encoder.encode(line).length).toBeLessThanOrEqual(75);
    const unfolded = ics.replace(/\r\n /g, "");
    expect(unfolded).toContain(`LOCATION:${location.replace(/,/g, "\\,")}\r\n`);
    expect(lines.some((line) => line.startsWith(" "))).toBe(true);
  });
});

const baseInterview: Interview = {
  mode: "in_person",
  at: "2027-01-15T10:30",
  location: "Aula 1",
  message: "",
  status: "pending",
  proposal: null,
  reason: "",
  log: [],
};

describe("interviewDisplayStatus", () => {
  it("shows the normal label while the process is open", () => {
    expect(interviewDisplayStatus("interview", baseInterview)).toEqual({
      label: "Pendiente de respuesta",
      closed: false,
    });
  });

  it("closes a stale interview once the application is rejected or withdrawn", () => {
    for (const status of ["rejected", "withdrawn"] as const)
      expect(interviewDisplayStatus(status, baseInterview)).toEqual({
        label: "Proceso finalizado",
        closed: true,
      });
  });

  it("keeps a cancelled interview as cancelled", () => {
    expect(
      interviewDisplayStatus("rejected", { ...baseInterview, status: "cancelled" }),
    ).toEqual({ label: "Cancelada", closed: false });
  });

  it("adds DESCRIPTION and SEQUENCE to the calendar event", () => {
    const ics = interviewIcs({
      title: "Analista",
      company: "Acme",
      interview: {
        ...baseInterview,
        message: "Trae tu cédula, y CV",
        log: [
          { at: "2027-01-01T00:00:00.000Z", text: "a" },
          { at: "2027-01-02T00:00:00.000Z", text: "b" },
        ],
      },
      uid: "app-123",
      now: "2027-01-10T13:05:09.000Z",
    });
    expect(ics).toContain("DESCRIPTION:Trae tu cédula\\, y CV\r\n");
    expect(ics).toContain("SEQUENCE:2\r\n");
  });

  it("omits DESCRIPTION when the message is empty", () => {
    const ics = interviewIcs({
      title: "Analista",
      company: "Acme",
      interview: baseInterview,
      uid: "app-123",
      now: "2027-01-10T13:05:09.000Z",
    });
    expect(ics).not.toContain("DESCRIPTION");
    expect(ics).toContain("SEQUENCE:0\r\n");
  });
});
