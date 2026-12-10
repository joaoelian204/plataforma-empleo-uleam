import type { Runtime } from "../../../shared/application/ports";
import { transact } from "../../../shared/application/transaction";
import { FieldValidationError } from "../../../shared/domain/validation";
import type { Workspace } from "../../../shared/domain/workspace";
import { vacancyInputSchema, type Vacancy } from "../domain/vacancy";

function approvedCompany(state: Workspace, actor: string) {
  return state.companies.find(
    (item) => item.userId === actor && item.status === "approved",
  );
}

function assertFutureClose(closes: string, today: string) {
  if (closes < today)
    throw new FieldValidationError({
      closes: "Selecciona una fecha de cierre futura.",
    });
}

export function vacancyService(runtime: Runtime) {
  const today = () => runtime.now().slice(0, 10);
  return {
    update(actor: string, id: string, input: unknown, send = true) {
      const data = vacancyInputSchema.parse(input);
      assertFutureClose(data.closes, today());
      return transact(
        runtime,
        actor,
        ["company"],
        send
          ? "Vacante corregida y enviada a revisión"
          : "Borrador de vacante guardado",
        id,
        (state) => {
          const company = approvedCompany(state, actor);
          const vacancy = state.vacancies.find(
            (item) => item.id === id && item.companyId === company?.id,
          );
          if (
            !vacancy ||
            !["draft", "observed", "in_review", "paused"].includes(
              vacancy.status,
            )
          )
            throw new Error(
              "Solo puedes corregir borradores y vacantes observadas, en revisión o pausadas de tu empresa.",
            );
          if (!send && vacancy.status !== "draft")
            throw new Error(
              "Solo un borrador puede guardarse sin enviarlo a revisión.",
            );
          Object.assign(vacancy, data, {
            status: send ? "in_review" : "draft",
            reviewNote: "",
          });
        },
      );
    },
    /** Envía a revisión un borrador ya guardado (A.5: Borrador → En revisión). */
    submitDraft(actor: string, id: string) {
      return transact(
        runtime,
        actor,
        ["company"],
        "Borrador de vacante enviado a revisión",
        id,
        (state) => {
          const company = approvedCompany(state, actor);
          const vacancy = state.vacancies.find(
            (item) => item.id === id && item.companyId === company?.id,
          );
          if (!vacancy || vacancy.status !== "draft")
            throw new Error("Solo puedes enviar borradores de tu empresa.");
          assertFutureClose(vacancy.closes, today());
          vacancy.status = "in_review";
        },
      );
    },
    create(actor: string, input: unknown, send = true) {
      const data = vacancyInputSchema.parse(input);
      assertFutureClose(data.closes, today());
      return transact(
        runtime,
        actor,
        ["company"],
        send ? "Vacante enviada a revisión" : "Borrador de vacante guardado",
        (vacancy: Vacancy) => vacancy.id,
        (state) => {
          const company = approvedCompany(state, actor);
          if (!company)
            throw new Error(
              "Tu empresa debe estar aprobada antes de crear una vacante.",
            );
          const vacancy: Vacancy = {
            ...data,
            id: runtime.id(),
            companyId: company.id,
            status: send ? "in_review" : "draft",
            reviewNote: "",
          };
          state.vacancies.unshift(vacancy);
          return vacancy;
        },
      );
    },
    review(
      actor: string,
      id: string,
      status: "published" | "observed",
      note: string,
    ) {
      return transact(
        runtime,
        actor,
        ["admin"],
        "Moderación de vacante",
        id,
        (state) => {
          const vacancy = state.vacancies.find((item) => item.id === id);
          if (!vacancy) throw new Error("Vacante no encontrada.");
          if (!["in_review", "observed"].includes(vacancy.status))
            throw new Error("Esta vacante ya fue revisada.");
          if (
            status === "published" &&
            !state.companies.some(
              (company) =>
                company.id === vacancy.companyId &&
                company.status === "approved",
            )
          )
            throw new Error("Primero aprueba la empresa.");
          if (status === "published" && vacancy.closes < today())
            throw new Error(
              "La fecha de cierre ya pasó. Solicita una corrección a la empresa.",
            );
          if (status === "observed" && note.trim().length < 5)
            throw new FieldValidationError({
              note: "Indica qué debe corregir la empresa (mínimo 5 caracteres).",
            });
          vacancy.status = status;
          vacancy.reviewNote = note.trim();
        },
      );
    },
    setStatus(
      actor: string,
      id: string,
      status: "paused" | "published" | "closed",
    ) {
      return transact(
        runtime,
        actor,
        ["company"],
        "Estado de vacante actualizado",
        id,
        (state) => {
          const company = approvedCompany(state, actor);
          const vacancy = state.vacancies.find(
            (item) => item.id === id && item.companyId === company?.id,
          );
          if (!vacancy) throw new Error("No puedes gestionar esta vacante.");
          const allowed: Partial<Record<Vacancy["status"], string[]>> = {
            published: ["paused", "closed"],
            paused: ["published", "closed"],
          };
          if (!(allowed[vacancy.status] ?? []).includes(status))
            throw new Error("El cambio de estado no está permitido.");
          if (status === "published" && vacancy.closes < today())
            throw new Error(
              "La vacante venció. Corrige la fecha de cierre para reanudarla.",
            );
          vacancy.status = status;
        },
      );
    },
  };
}
