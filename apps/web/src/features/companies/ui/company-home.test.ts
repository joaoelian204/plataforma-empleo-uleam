import { describe, expect, it } from "vitest";
import { companyHomeSummary } from "./company-home";

const now = "2027-01-10T12:00:00.000Z";

function application(
  id: string,
  vacancyId: string,
  status: string,
  interview: { at: string; status: string } | null = null,
) {
  return {
    id,
    vacancyId,
    candidateId: `c-${id}`,
    status,
    interview: interview && {
      mode: "virtual",
      location: "https://x.test",
      message: "",
      proposal: null,
      reason: "",
      log: [],
      ...interview,
    },
  };
}

const vacancies = [
  { id: "v1", companyId: "co1", title: "Uno", status: "published" },
  { id: "v2", companyId: "co1", title: "Dos", status: "draft" },
  { id: "v3", companyId: "co2", title: "Ajena", status: "published" },
];

const input = (applications: ReturnType<typeof application>[]) =>
  ({ companyId: "co1", vacancies, applications, now }) as Parameters<
    typeof companyHomeSummary
  >[0];

describe("companyHomeSummary", () => {
  it("cuenta solo vacantes publicadas de la empresa y las postulaciones por estado", () => {
    const result = companyHomeSummary(
      input([
        application("a1", "v1", "submitted"),
        application("a2", "v1", "submitted"),
        application("a3", "v1", "in_review"),
        application("a4", "v2", "offer"),
        application("a5", "v1", "rejected"),
        application("a6", "v3", "submitted"),
      ]),
    );
    expect(result.published).toBe(1);
    expect(result.newApplications).toBe(2);
    expect(result.inProcess).toBe(2);
  });

  it("lista entrevistas futuras pendientes o confirmadas, ordenadas y limitadas a 5", () => {
    const days = [9, 3, 1, 20, 2, 4, 5];
    const apps = days.map((d, i) =>
      application(`i${i}`, "v1", "interview", {
        at: `2027-01-${String(10 + d).padStart(2, "0")}T10:00`,
        status: i % 2 ? "confirmed" : "pending",
      }),
    );
    apps.push(
      application("past", "v1", "interview", {
        at: "2027-01-01T10:00",
        status: "confirmed",
      }),
      application("canc", "v1", "interview", {
        at: "2027-01-15T10:00",
        status: "cancelled",
      }),
      application("rej", "v1", "rejected", {
        at: "2027-01-15T10:00",
        status: "confirmed",
      }),
      application("other", "v3", "interview", {
        at: "2027-01-15T10:00",
        status: "confirmed",
      }),
    );
    const { upcoming } = companyHomeSummary(input(apps));
    expect(upcoming).toHaveLength(5);
    expect(upcoming.map((item) => item.application.id)).toEqual([
      "i2",
      "i4",
      "i1",
      "i5",
      "i6",
    ]);
    expect(upcoming[0].vacancy.title).toBe("Uno");
  });

  it("cuenta propuestas de nuevo horario solo en postulaciones activas", () => {
    const result = companyHomeSummary(
      input([
        application("r1", "v1", "interview", {
          at: "2027-02-01T10:00",
          status: "reschedule_requested",
        }),
        application("r2", "v1", "rejected", {
          at: "2027-02-01T10:00",
          status: "reschedule_requested",
        }),
      ]),
    );
    expect(result.rescheduleRequests).toBe(1);
    expect(result.upcoming).toHaveLength(0);
  });

  it("no cuenta propuestas de nuevo horario fuera del estado entrevista", () => {
    const result = companyHomeSummary(
      input(
        ["shortlisted", "evaluation"].map((status, i) =>
          application(`x${i}`, "v1", status, {
            at: "2027-02-01T10:00",
            status: "reschedule_requested",
          }),
        ),
      ),
    );
    expect(result.rescheduleRequests).toBe(0);
  });
});
