import { describe, it, expect } from "vitest";
import { testRuntime } from "../../../shared/application/test-runtime";
import { companyService } from "../../companies/application/company-service";
import { vacancyService } from "../../vacancies/application/vacancy-service";
import { applicationService } from "./application-service";
import { matchSkills, matchVacancy } from "../../matching/domain/match";
import { profileService } from "../../candidates/application/profile-service";
import { fieldErrors } from "../../../shared/domain/validation";
import { ZodError } from "zod";

describe("flujo de empleo y permisos", () => {
  it("impide publicar antes de la aprobación y modera las vacantes", async () => {
    const runtime = await testRuntime();
    const company = runtime.repository.read().companies[0];
    companyService(runtime).save("company-demo", company);
    const vacancy = runtime.repository.read().vacancies[0];
    expect(() =>
      vacancyService(runtime).create("company-demo", vacancy),
    ).toThrow("aprobada");
    expect(() =>
      companyService(runtime).review(
        "candidate-demo",
        company.id,
        "approved",
        "",
      ),
    ).toThrow("cuenta");
    companyService(runtime).review("admin-demo", company.id, "approved", "");
    const created = vacancyService(runtime).create("company-demo", vacancy);
    expect(created.status).toBe("in_review");
    expect(() =>
      applicationService(runtime).apply("candidate-demo", created.id, true),
    ).toThrow("disponible");
    vacancyService(runtime).review(
      "admin-demo",
      created.id,
      "observed",
      "Corregir descripción",
    );
    vacancyService(runtime).update("company-demo", created.id, {
      ...created,
      description:
        "Descripción corregida de una oportunidad ficticia. Se requiere colaborar con equipos, documentar procesos y revisar resultados de forma responsable.",
    });
    vacancyService(runtime).review("admin-demo", created.id, "published", "");
    expect(
      runtime.repository.read().vacancies.find((item) => item.id === created.id)
        ?.status,
    ).toBe("published");
  });
  it("impide duplicados, exige consentimiento y rechaza saltos de estado", async () => {
    const runtime = await testRuntime();
    const service = applicationService(runtime);
    expect(() =>
      service.apply("candidate-demo", "vacancy-react", false),
    ).toThrow("Autoriza");
    service.apply("candidate-demo", "vacancy-react", true);
    expect(() =>
      service.apply("candidate-demo", "vacancy-react", true),
    ).toThrow("Ya registraste");
    const application = runtime.repository.read().applications[0];
    expect(() =>
      service.advance("company-demo", application.id, "hired", {
        note: "",
        reason: "",
        interviewAt: "",
        interviewPlace: "",
        interviewMode: "in_person" as const,
        interviewMessage: "",
        startDate: "",
      }),
    ).toThrow("avance permitido");
    service.withdraw("candidate-demo", application.id);
    expect(() =>
      service.apply("candidate-demo", "vacancy-react", true),
    ).toThrow("Ya registraste");
  });
  it("completa selección, cierra plazas y confirma la contratación", async () => {
    const runtime = await testRuntime();
    const service = applicationService(runtime);
    service.apply("candidate-demo", "vacancy-data", true);
    const id = runtime.repository.read().applications[0].id;
    const details = {
      note: "",
      reason: "",
      interviewAt: "2026-12-10T14:00:00Z",
      interviewPlace: "Sala de demostración",
      interviewMode: "in_person" as const,
      interviewMessage: "",
      startDate: "2026-12-15",
    };
    for (const status of [
      "in_review",
      "shortlisted",
      "interview",
      "evaluation",
      "offer",
      "hired",
    ] as const)
      service.advance("company-demo", id, status, details);
    expect(
      runtime.repository
        .read()
        .vacancies.find((item) => item.id === "vacancy-data")?.status,
    ).toBe("closed");
    service.confirmHire("candidate-demo", id);
    expect(runtime.repository.read().applications[0].confirmed).toBe(true);
    expect(runtime.repository.read().applications[0].history).toHaveLength(7);
  });
  it("suspender una empresa retira sus vacantes y bloquea nuevos avances", async () => {
    const runtime = await testRuntime();
    companyService(runtime).review(
      "admin-demo",
      "company-example",
      "suspended",
      "Revisión pendiente",
    );
    expect(
      runtime.repository
        .read()
        .vacancies.every((item) => item.status === "paused"),
    ).toBe(true);
    expect(() =>
      applicationService(runtime).apply(
        "candidate-demo",
        "vacancy-react",
        true,
      ),
    ).toThrow();
  });
  it("calcula matching únicamente con autorización y competencias", async () => {
    const state = (await testRuntime()).repository.read();
    const profile = state.profiles[0];
    expect(matchSkills(profile, state.vacancies[0].skills)?.score).toBe(100);
    const weighted = matchSkills(profile, state.vacancies[0].skills);
    expect(weighted?.explanation).toContain(
      "No utiliza edad, género, discapacidad",
    );
    const vacancyMatch = matchVacancy(profile, state.vacancies[0]);
    expect(vacancyMatch?.score).toBeGreaterThanOrEqual(70);
    expect(vacancyMatch?.explanation).toContain("70 % competencias");
    expect(
      matchSkills(
        { ...profile, matchingConsent: false },
        state.vacancies[0].skills,
      ),
    ).toBeNull();
  });
  it("mantiene el consentimiento y registra vacantes guardadas u ocultas", async () => {
    const runtime = await testRuntime();
    const profiles = profileService(runtime);
    const initial = runtime.repository.read().profiles[0];
    const saved = profiles.save("candidate-demo", initial);
    expect(saved.privacyAcceptedAt).toBe(initial.privacyAcceptedAt);
    const state = runtime.repository.read();
    state.profiles[0].consentVersion = "v0.9";
    state.profiles[0].privacyAcceptedAt = "2026-01-01T00:00:00.000Z";
    runtime.repository.write(state);
    const reaccepted = profiles.save("candidate-demo", state.profiles[0]);
    expect(reaccepted.privacyAcceptedAt).toBe(runtime.now());
    profiles.setVacancyPreference(
      "candidate-demo",
      "vacancy-react",
      "saved",
      true,
    );
    profiles.setVacancyPreference(
      "candidate-demo",
      "vacancy-data",
      "hidden",
      true,
    );
    const updated = runtime.repository.read().profiles[0];
    expect(updated.savedVacancyIds).toContain("vacancy-react");
    expect(updated.hiddenVacancyIds).toContain("vacancy-data");
    profiles.setVacancyPreference(
      "candidate-demo",
      "vacancy-data",
      "hidden",
      false,
    );
    expect(
      runtime.repository.read().profiles[0].hiddenVacancyIds,
    ).not.toContain("vacancy-data");
  });
  it("registra respuestas de entrevista sin confundirlas con retirar la postulación", async () => {
    const runtime = await testRuntime();
    const service = applicationService(runtime);
    const details = {
      note: "",
      reason: "",
      interviewAt: "2026-12-10T14:00:00Z",
      interviewPlace: "Sala de demostración",
      startDate: "",
    };
    service.apply("candidate-demo", "vacancy-react", true);
    const firstId = runtime.repository.read().applications[0].id;
    for (const status of ["in_review", "shortlisted", "interview"] as const)
      service.advance("company-demo", firstId, status, details);
    expect(() =>
      service.respondToInterview("candidate-demo", firstId, "proposed", {
        proposedAt: "2026-12-08T14:00",
        reason: "Necesito coordinar el horario con mis clases.",
      }),
    ).toThrow("fecha y hora futuras");
    service.respondToInterview("candidate-demo", firstId, "proposed", {
      proposedAt: "2026-12-12T14:00",
      reason: "Necesito coordinar el horario con mis clases.",
    });
    const proposed = runtime.repository.read().applications[0];
    expect(proposed.status).toBe("interview");
    expect(proposed.interviewResponse).toBe("proposed");
    expect(proposed.proposedInterviewAt).toBe("2026-12-12T14:00");
    expect(proposed.history.at(-1)?.note).toContain("Propuso otro horario");
    expect(() =>
      service.respondToInterview("candidate-demo", firstId, "accepted", {
        proposedAt: "",
        reason: "",
      }),
    ).toThrow("Ya registraste");
    service.withdraw("candidate-demo", firstId);
    const withdrawn = runtime.repository.read().applications[0];
    expect(withdrawn.status).toBe("withdrawn");
    expect(withdrawn.history.at(-1)?.note).toBe("Retirada por el candidato");
    expect(withdrawn.history.at(-2)?.note).toContain("Propuso otro horario");
  });
  it("distingue el rechazo de entrevista y registra motivo e historial", async () => {
    const runtime = await testRuntime();
    const service = applicationService(runtime);
    service.apply("candidate-demo", "vacancy-react", true);
    const id = runtime.repository.read().applications[0].id;
    const details = {
      note: "",
      reason: "",
      interviewAt: "2026-12-10T14:00:00Z",
      interviewPlace: "Sala de demostración",
      startDate: "",
    };
    for (const status of ["in_review", "shortlisted", "interview"] as const)
      service.advance("company-demo", id, status, details);
    service.respondToInterview("candidate-demo", id, "declined", {
      proposedAt: "",
      reason: "No puedo asistir en la fecha acordada.",
    });
    const application = runtime.repository.read().applications[0];
    expect(application.status).toBe("interview");
    expect(application.interviewResponse).toBe("declined");
    expect(application.history.at(-1)?.note).toContain("Declinó la entrevista");
    expect(application.history.at(-1)?.note).toContain("No puedo asistir");
  });
  it("exige motivo de catálogo al descartar y permite revisión humana", async () => {
    const runtime = await testRuntime();
    const service = applicationService(runtime);
    service.apply("candidate-demo", "vacancy-react", true);
    const id = runtime.repository.read().applications[0].id;
    const details = {
      note: "",
      reason: "",
      interviewAt: "",
      interviewPlace: "",
      interviewMode: "in_person" as const,
      interviewMessage: "",
      startDate: "",
    };
    expect(() =>
      service.advance("company-demo", id, "rejected", details),
    ).toThrow("motivo");
    service.advance("company-demo", id, "rejected", {
      ...details,
      reason: "Experiencia insuficiente para el cargo",
    });
    expect(() => service.requestReview("candidate-demo", id, "corto")).toThrow(
      "10 a 500",
    );
    service.requestReview(
      "candidate-demo",
      id,
      "Tengo la experiencia solicitada en proyectos académicos.",
    );
    service.answerReview(
      "company-demo",
      id,
      "Revisamos tu perfil y reabrimos tu postulación.",
      true,
    );
    const application = runtime.repository.read().applications[0];
    expect(application.status).toBe("in_review");
    expect(application.rejectionReason).toBe("");
    expect(application.reviewResponse).toContain("reabrimos");
  });
  it("muestra a empresas solo perfiles visibles o de sus postulantes", async () => {
    const runtime = await testRuntime();
    const profiles = profileService(runtime);
    expect(() => profiles.recordView("company-demo", "candidate-demo")).toThrow(
      "no está disponible",
    );
    applicationService(runtime).apply("candidate-demo", "vacancy-react", true);
    expect(profiles.recordView("company-demo", "candidate-demo").userId).toBe(
      "candidate-demo",
    );
    expect(runtime.repository.read().audit[0].action).toBe(
      "Consulta de perfil de candidato",
    );
  });
  it("guarda borradores de vacante y solo luego los envía a revisión", async () => {
    const runtime = await testRuntime();
    const vacancy = runtime.repository.read().vacancies[0];
    const service = vacancyService(runtime);
    const draft = service.create("company-demo", vacancy, false);
    expect(draft.status).toBe("draft");
    expect(() =>
      service.review("admin-demo", draft.id, "published", ""),
    ).toThrow("ya fue revisada");
    service.update(
      "company-demo",
      draft.id,
      { ...vacancy, benefits: "Seguro" },
      false,
    );
    service.submitDraft("company-demo", draft.id);
    expect(
      runtime.repository.read().vacancies.find((item) => item.id === draft.id)
        ?.status,
    ).toBe("in_review");
    expect(() => service.submitDraft("company-demo", draft.id)).toThrow(
      "borradores",
    );
  });
  it("registra carta de presentación y calificación de 1 a 5", async () => {
    const runtime = await testRuntime();
    const service = applicationService(runtime);
    expect(() =>
      service.apply("candidate-demo", "vacancy-react", true, "x".repeat(1501)),
    ).toThrow("1500");
    service.apply("candidate-demo", "vacancy-react", true, "  Me interesa.  ");
    const id = runtime.repository.read().applications[0].id;
    expect(runtime.repository.read().applications[0].coverLetter).toBe(
      "Me interesa.",
    );
    expect(() => service.rate("company-demo", id, 6)).toThrow("1 a 5");
    expect(() => service.rate("candidate-demo", id, 3)).toThrow();
    service.rate("company-demo", id, 4);
    expect(runtime.repository.read().applications[0].rating).toBe(4);
    service.rate("company-demo", id, null);
    expect(runtime.repository.read().applications[0].rating).toBeNull();
  });
  it("informa el salario mínimo junto al campo", async () => {
    const runtime = await testRuntime();
    const vacancy = runtime.repository.read().vacancies[0];
    try {
      vacancyService(runtime).create("company-demo", {
        ...vacancy,
        salaryMin: 100,
      });
      throw new Error("debía fallar");
    } catch (error) {
      expect(error).toBeInstanceOf(ZodError);
      expect(fieldErrors(error as ZodError).salaryMin).toContain("dependencia");
    }
  });
});
