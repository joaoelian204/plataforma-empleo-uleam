import { describe, it, expect } from "vitest";
import { testRuntime } from "../../../shared/application/test-runtime";
import { FieldValidationError } from "../../../shared/domain/validation";
import { applicationService, type AdvanceDetails } from "./application-service";

const details: AdvanceDetails = {
  note: "",
  reason: "",
  interviewAt: "2026-12-20T10:00",
  interviewPlace: "Oficina central, Manta",
  interviewMode: "in_person",
  interviewMessage: "Trae tu cédula",
  startDate: "",
};

async function setup() {
  const runtime = await testRuntime();
  const service = applicationService(runtime);
  service.apply("candidate-demo", "vacancy-data", true);
  const id = runtime.repository.read().applications[0].id;
  service.advance("company-demo", id, "in_review", details);
  service.advance("company-demo", id, "shortlisted", details);
  return { runtime, service, id };
}
const read = (r: Awaited<ReturnType<typeof testRuntime>>) =>
  r.repository.read().applications[0];

describe("agenda de entrevistas", () => {
  it("invita, confirma y valida la fecha del candidato", async () => {
    const { runtime, service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    let app = read(runtime);
    expect(app.interview?.status).toBe("pending");
    expect(app.interview?.log[0].text).toBe("Invitación enviada");
    expect(app.interviewAt).toBe("2026-12-20T10:00");
    expect(app.interviewPlace).toBe("Oficina central, Manta");
    service.respondInterview("candidate-demo", id, { action: "accept" });
    expect(read(runtime).interview?.status).toBe("confirmed");
    // ya confirmada: no admite otra respuesta
    expect(() =>
      service.respondInterview("candidate-demo", id, { action: "accept" }),
    ).toThrow("Esta entrevista ya no admite cambios.");
    app = read(runtime);
    expect(app.interview?.log.at(-1)?.text).toBe(
      "Entrevista confirmada por el candidato",
    );
  });

  it("valida la invitación", async () => {
    const { service, id } = await setup();
    try {
      service.advance("company-demo", id, "interview", {
        ...details,
        interviewMode: "virtual",
        interviewPlace: "http://x",
      });
      expect.unreachable();
    } catch (error) {
      expect((error as FieldValidationError).errors).toHaveProperty(
        "interviewPlace",
      );
    }
  });

  it("propuesta del candidato, aceptación y cancelación de la empresa", async () => {
    const { runtime, service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    try {
      service.respondInterview("candidate-demo", id, {
        action: "propose",
        at: "2026-12-01T10:00",
        note: "",
      });
      expect.unreachable();
    } catch (error) {
      expect((error as FieldValidationError).errors).toHaveProperty("at");
    }
    try {
      service.respondInterview("candidate-demo", id, {
        action: "propose",
        at: "2026-12-22T10:00",
        note: "x".repeat(501),
      });
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(FieldValidationError);
      expect((error as FieldValidationError).errors).toHaveProperty("note");
    }
    service.respondInterview("candidate-demo", id, {
      action: "propose",
      at: "2026-12-22T10:00",
      note: "Tengo clase",
    });
    expect(read(runtime).interview?.status).toBe("reschedule_requested");
    expect(read(runtime).interview?.proposal?.at).toBe("2026-12-22T10:00");
    service.manageInterview("company-demo", id, { action: "accept_proposal" });
    const app = read(runtime);
    expect(app.interview?.status).toBe("confirmed");
    expect(app.interview?.at).toBe("2026-12-22T10:00");
    expect(app.interview?.proposal).toBeNull();
    expect(app.interviewAt).toBe("2026-12-22T10:00");
    expect(() =>
      service.manageInterview("company-demo", id, { action: "accept_proposal" }),
    ).toThrow("Esta entrevista ya no admite cambios.");
    service.manageInterview("company-demo", id, {
      action: "cancel",
      reason: "Cambio de planes",
    });
    expect(read(runtime).interview?.status).toBe("cancelled");
    expect(read(runtime).interview?.reason).toBe("Cambio de planes");
    expect(() =>
      service.manageInterview("company-demo", id, {
        action: "cancel",
        reason: "Otra vez",
      }),
    ).toThrow("Esta entrevista ya no admite cambios.");
  });

  it("la empresa reprograma y exige motivo de cancelación", async () => {
    const { runtime, service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    service.respondInterview("candidate-demo", id, { action: "accept" });
    service.manageInterview("company-demo", id, {
      action: "reschedule",
      mode: "virtual",
      at: "2026-12-21T09:00",
      location: "https://meet.example.com/abc",
      message: "Nuevo enlace",
    });
    const app = read(runtime);
    expect(app.interview?.status).toBe("pending");
    expect(app.interview?.mode).toBe("virtual");
    expect(app.interviewPlace).toBe("https://meet.example.com/abc");
    expect(() =>
      service.manageInterview("company-demo", id, {
        action: "cancel",
        reason: "no",
      }),
    ).toThrow();
  });

  it("rechaza reprogramar a una fecha pasada con errores en at", async () => {
    const { service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    try {
      service.manageInterview("company-demo", id, {
        action: "reschedule",
        mode: "in_person",
        at: "2026-12-01T10:00",
        location: "Oficina central, Manta",
        message: "",
      });
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(FieldValidationError);
      expect((error as FieldValidationError).errors).toHaveProperty("at");
    }
  });

  it("bloquea a otro candidato y a postulaciones finalizadas", async () => {
    const { runtime, service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    const state = runtime.repository.read();
    const other = structuredClone(
      state.users.find((u) => u.id === "candidate-demo")!,
    );
    state.users.push({ ...other, id: "candidate-2", email: "otro@example.com" });
    runtime.repository.write(state);
    expect(() =>
      service.respondInterview("candidate-2", id, { action: "accept" }),
    ).toThrow();
    service.advance("company-demo", id, "rejected", {
      ...details,
      reason: "Experiencia insuficiente para el cargo",
    });
    expect(() =>
      service.respondInterview("candidate-demo", id, { action: "accept" }),
    ).toThrow("Esta entrevista ya no admite cambios.");
    expect(() =>
      service.manageInterview("company-demo", id, {
        action: "cancel",
        reason: "Motivo válido",
      }),
    ).toThrow("Esta entrevista ya no admite cambios.");
  });

  it("permite reprogramar una entrevista cancelada y mantiene cerrado lo demás", async () => {
    const { runtime, service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    service.manageInterview("company-demo", id, {
      action: "cancel",
      reason: "Cambio de planes",
    });
    expect(() =>
      service.respondInterview("candidate-demo", id, { action: "accept" }),
    ).toThrow("Esta entrevista ya no admite cambios.");
    expect(() =>
      service.manageInterview("company-demo", id, { action: "accept_proposal" }),
    ).toThrow("Esta entrevista ya no admite cambios.");
    expect(() =>
      service.manageInterview("company-demo", id, {
        action: "cancel",
        reason: "Otra vez",
      }),
    ).toThrow("Esta entrevista ya no admite cambios.");
    service.manageInterview("company-demo", id, {
      action: "reschedule",
      mode: "in_person",
      at: "2026-12-23T11:00",
      location: "Oficina central, Manta",
      message: "",
    });
    const interview = read(runtime).interview!;
    expect(interview.status).toBe("pending");
    expect(interview.reason).toBe("");
    expect(interview.proposal).toBeNull();
    expect(interview.at).toBe("2026-12-23T11:00");
    expect(interview.log.at(-1)?.text).toBe("Entrevista reprogramada");
  });

  it("rechaza aceptar una propuesta cuya fecha ya pasó", async () => {
    const { runtime, service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    service.respondInterview("candidate-demo", id, {
      action: "propose",
      at: "2026-12-22T10:00",
      note: "",
    });
    const state = runtime.repository.read();
    state.applications[0].interview!.proposal!.at = "2026-12-01T10:00";
    runtime.repository.write(state);
    try {
      service.manageInterview("company-demo", id, { action: "accept_proposal" });
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(FieldValidationError);
      expect((error as FieldValidationError).errors.at).toBe(
        "Selecciona una fecha y hora futuras.",
      );
    }
    expect(read(runtime).interview?.status).toBe("reschedule_requested");
  });

  it("rechaza confirmar una entrevista pendiente cuya fecha ya pasó", async () => {
    const { runtime, service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    const state = runtime.repository.read();
    state.applications[0].interview!.at = "2026-12-01T10:00";
    runtime.repository.write(state);
    try {
      service.respondInterview("candidate-demo", id, { action: "accept" });
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(FieldValidationError);
      expect((error as FieldValidationError).errors.at).toBe(
        "Selecciona una fecha y hora futuras.",
      );
    }
    expect(read(runtime).interview?.status).toBe("pending");
  });

  it("bloquea a una segunda empresa aprobada", async () => {
    const { runtime, service, id } = await setup();
    service.advance("company-demo", id, "interview", details);
    const state = runtime.repository.read();
    const user = structuredClone(
      state.users.find((u) => u.id === "company-demo")!,
    );
    const company = structuredClone(
      state.companies.find((c) => c.userId === "company-demo")!,
    );
    state.users.push({ ...user, id: "company-2", email: "otra@example.com" });
    state.companies.push({
      ...company,
      id: "company-2-co",
      userId: "company-2",
      status: "approved",
    });
    runtime.repository.write(state);
    expect(() =>
      service.manageInterview("company-2", id, {
        action: "cancel",
        reason: "Motivo válido",
      }),
    ).toThrow("No puedes gestionar esta postulación.");
    expect(read(runtime).interview?.status).toBe("pending");
  });
});
