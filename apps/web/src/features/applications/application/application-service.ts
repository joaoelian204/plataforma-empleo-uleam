import { catalogs, demoConfig } from "../../../data/catalogs";
import type { Runtime } from "../../../shared/application/ports";
import { transact } from "../../../shared/application/transaction";
import { FieldValidationError } from "../../../shared/domain/validation";
import type { Workspace } from "../../../shared/domain/workspace";
import { isAdult } from "../../candidates/domain/profile";
import {
  transitions,
  type Application,
  type ApplicationStatus,
} from "../domain/application";

export interface AdvanceDetails {
  note: string;
  reason: string;
  interviewAt: string;
  interviewPlace: string;
  startDate: string;
}

/** Postulación y vacante gestionables por la empresa aprobada del actor. */
function companyApplication(state: Workspace, actor: string, id: string) {
  const application = state.applications.find((item) => item.id === id);
  const company = state.companies.find(
    (item) => item.userId === actor && item.status === "approved",
  );
  const vacancy = state.vacancies.find(
    (item) =>
      item.id === application?.vacancyId && item.companyId === company?.id,
  );
  if (!application || !vacancy)
    throw new Error("No puedes gestionar esta postulación.");
  return { application, vacancy };
}

function hiredCount(state: Workspace, vacancyId: string) {
  return state.applications.filter(
    (item) => item.vacancyId === vacancyId && item.status === "hired",
  ).length;
}

function track(
  application: Application,
  status: ApplicationStatus,
  at: string,
  note: string,
) {
  application.history.push({ status, at, note });
}

export function applicationService(runtime: Runtime) {
  return {
    apply(
      actor: string,
      vacancyId: string,
      consent: boolean,
      coverLetter = "",
    ) {
      const letter = coverLetter.trim();
      if (letter.length > 1500 || /[<>]/.test(letter))
        throw new FieldValidationError({
          coverLetter:
            letter.length > 1500
              ? "Usa como máximo 1500 caracteres."
              : "Escribe texto sin etiquetas HTML.",
        });
      return transact(
        runtime,
        actor,
        ["candidate"],
        "Postulación enviada",
        vacancyId,
        (state) => {
          const vacancy = state.vacancies.find((item) => item.id === vacancyId);
          const today = runtime.now().slice(0, 10);
          if (
            !vacancy ||
            vacancy.status !== "published" ||
            vacancy.closes < today ||
            vacancy.opens > today
          )
            throw new Error("La vacante no está disponible para postular.");
          if (
            !state.companies.some(
              (item) =>
                item.id === vacancy.companyId && item.status === "approved",
            )
          )
            throw new Error("La empresa no está habilitada.");
          const profile = state.profiles.find((item) => item.userId === actor);
          if (!profile)
            throw new Error("Completa y guarda tu perfil antes de postular.");
          if (!isAdult(profile.birthDate, today))
            throw new Error("Debes tener al menos 18 años para postular.");
          if (!consent)
            throw new FieldValidationError({
              consent: "Autoriza compartir tu perfil con esta empresa.",
            });
          if (
            state.applications.some(
              (item) =>
                item.candidateId === actor && item.vacancyId === vacancyId,
            )
          )
            throw new Error(
              "Ya registraste una postulación a esta vacante, incluso si la retiraste.",
            );
          state.applications.unshift({
            id: runtime.id(),
            candidateId: actor,
            vacancyId,
            status: "submitted",
            createdAt: runtime.now(),
            consentVersion: demoConfig.consentVersion,
            note: "",
            coverLetter: letter,
            rating: null,
            interviewAt: "",
            interviewPlace: "",
            interviewResponse: "pending",
            proposedInterviewAt: "",
            interviewResponseReason: "",
            startDate: "",
            confirmed: false,
            rejectionReason: "",
            reviewRequest: "",
            reviewResponse: "",
            history: [
              {
                status: "submitted",
                at: runtime.now(),
                note: "Postulación enviada",
              },
            ],
          });
        },
      );
    },
    advance(
      actor: string,
      id: string,
      status: ApplicationStatus,
      details: AdvanceDetails,
    ) {
      return transact(
        runtime,
        actor,
        ["company"],
        "Seguimiento de postulación",
        id,
        (state) => {
          const { application, vacancy } = companyApplication(state, actor, id);
          if (!transitions[application.status].includes(status))
            throw new FieldValidationError({
              status: "Selecciona un avance permitido para el estado actual.",
            });
          const note = details.note.trim();
          if (note.length > 2000)
            throw new FieldValidationError({
              note: "Usa como máximo 2000 caracteres.",
            });
          if (
            status === "rejected" &&
            !(catalogs.rejectionReasons as readonly string[]).includes(
              details.reason,
            )
          )
            throw new FieldValidationError({
              reason: "Selecciona un motivo objetivo de descarte.",
            });
          if (status === "interview") {
            const errors: Record<string, string> = {};
            const at = Date.parse(details.interviewAt);
            if (!Number.isFinite(at) || at <= Date.parse(runtime.now()))
              errors.interviewAt = "Selecciona una fecha y hora futuras.";
            if (details.interviewPlace.trim().length < 5)
              errors.interviewPlace =
                "Indica el lugar o enlace (mínimo 5 caracteres).";
            if (Object.keys(errors).length)
              throw new FieldValidationError(errors);
            application.interviewAt = details.interviewAt;
            application.interviewPlace = details.interviewPlace.trim();
          }
          if (status === "hired") {
            if (
              !/^\d{4}-\d{2}-\d{2}$/.test(details.startDate) ||
              details.startDate < vacancy.opens
            )
              throw new FieldValidationError({
                startDate:
                  "La fecha de inicio debe ser igual o posterior a la publicación.",
              });
            if (hiredCount(state, vacancy.id) >= vacancy.positions)
              throw new Error("Todas las plazas ya están ocupadas.");
            application.startDate = details.startDate;
          }
          application.status = status;
          application.note = note;
          if (status === "rejected")
            application.rejectionReason = details.reason;
          track(
            application,
            status,
            runtime.now(),
            status === "rejected"
              ? [details.reason, note].filter(Boolean).join(" · ")
              : note,
          );
          if (hiredCount(state, vacancy.id) >= vacancy.positions)
            vacancy.status = "closed";
        },
      );
    },
    /** Calificación interna del candidato por la empresa (A.7: 1 a 5, opcional). */
    rate(actor: string, id: string, rating: number | null) {
      if (
        rating !== null &&
        !(Number.isInteger(rating) && rating >= 1 && rating <= 5)
      )
        throw new FieldValidationError({
          rating: "Selecciona una calificación de 1 a 5.",
        });
      return transact(
        runtime,
        actor,
        ["company"],
        "Calificación de candidato",
        id,
        (state) => {
          const { application } = companyApplication(state, actor, id);
          application.rating = rating;
        },
      );
    },
    withdraw(actor: string, id: string) {
      return transact(
        runtime,
        actor,
        ["candidate"],
        "Postulación retirada",
        id,
        (state) => {
          const application = state.applications.find(
            (item) => item.id === id && item.candidateId === actor,
          );
          if (
            !application ||
            ["hired", "rejected", "withdrawn"].includes(application.status)
          )
            throw new Error("Esta postulación ya está finalizada.");
          application.status = "withdrawn";
          track(
            application,
            "withdrawn",
            runtime.now(),
            "Retirada por el candidato",
          );
        },
      );
    },
    respondToInterview(
      actor: string,
      id: string,
      response: "accepted" | "proposed" | "declined",
      details: { proposedAt: string; reason: string },
    ) {
      return transact(
        runtime,
        actor,
        ["candidate"],
        "Respuesta a entrevista",
        id,
        (state) => {
          const application = state.applications.find(
            (item) =>
              item.id === id &&
              item.candidateId === actor &&
              item.status === "interview",
          );
          if (!application)
            throw new Error("No hay una entrevista pendiente para responder.");
          if (application.interviewResponse !== "pending")
            throw new Error("Ya registraste una respuesta a esta entrevista.");
          const reason = details.reason.trim();
          if (
            response !== "accepted" &&
            (reason.length < 10 || reason.length > 500)
          )
            throw new FieldValidationError({
              reason: "Explica tu respuesta en 10 a 500 caracteres.",
            });
          if (response === "proposed") {
            const proposedAt = Date.parse(details.proposedAt);
            if (
              !Number.isFinite(proposedAt) ||
              proposedAt <= Date.parse(runtime.now())
            )
              throw new FieldValidationError({
                proposedAt: "Propón una fecha y hora futuras.",
              });
            application.proposedInterviewAt = details.proposedAt;
          }
          application.interviewResponse = response;
          application.interviewResponseReason =
            response === "accepted" ? "" : reason;
          const note =
            response === "accepted"
              ? "Aceptó la entrevista"
              : response === "proposed"
                ? `Propuso otro horario: ${details.proposedAt} · ${reason}`
                : `Declinó la entrevista · ${reason}`;
          track(application, "interview", runtime.now(), note);
        },
      );
    },
    confirmHire(actor: string, id: string) {
      return transact(
        runtime,
        actor,
        ["candidate"],
        "Contratación confirmada",
        id,
        (state) => {
          const application = state.applications.find(
            (item) =>
              item.id === id &&
              item.candidateId === actor &&
              item.status === "hired",
          );
          if (!application)
            throw new Error("No hay una contratación pendiente de confirmar.");
          application.confirmed = true;
        },
      );
    },
    requestReview(actor: string, id: string, reason: string) {
      return transact(
        runtime,
        actor,
        ["candidate"],
        "Solicitud de revisión humana",
        id,
        (state) => {
          const application = state.applications.find(
            (item) => item.id === id && item.candidateId === actor,
          );
          if (
            !application ||
            ["withdrawn", "hired"].includes(application.status)
          )
            throw new Error("Esta postulación no admite revisión.");
          if (application.reviewRequest)
            throw new Error(
              "Ya solicitaste una revisión para esta postulación.",
            );
          const text = reason.trim();
          if (text.length < 10 || text.length > 500)
            throw new FieldValidationError({
              reason: "Explica tu solicitud en 10 a 500 caracteres.",
            });
          application.reviewRequest = text;
          track(
            application,
            application.status,
            runtime.now(),
            `Revisión humana solicitada: ${text}`,
          );
        },
      );
    },
    answerReview(actor: string, id: string, response: string, reopen: boolean) {
      return transact(
        runtime,
        actor,
        ["company"],
        "Respuesta a revisión humana",
        id,
        (state) => {
          const { application } = companyApplication(state, actor, id);
          if (!application.reviewRequest || application.reviewResponse)
            throw new Error("No hay una solicitud de revisión pendiente.");
          const text = response.trim();
          if (text.length < 10 || text.length > 1000)
            throw new FieldValidationError({
              response: "Responde en 10 a 1000 caracteres.",
            });
          application.reviewResponse = text;
          if (reopen && application.status === "rejected") {
            application.status = "in_review";
            application.rejectionReason = "";
          }
          track(
            application,
            application.status,
            runtime.now(),
            `Respuesta a la revisión: ${text}`,
          );
        },
      );
    },
  };
}
