import { demoConfig } from "../../../data/catalogs";
import type { Runtime } from "../../../shared/application/ports";
import { transact } from "../../../shared/application/transaction";
import { FieldValidationError } from "../../../shared/domain/validation";
import { companyInputSchema, type Company } from "../domain/company";

export function companyService(runtime: Runtime) {
  return {
    save(actor: string, input: unknown) {
      const data = companyInputSchema.parse(input);
      return transact(
        runtime,
        actor,
        ["company"],
        "Empresa enviada a revisión",
        actor,
        (state) => {
          const current = state.companies.find(
            (company) => company.userId === actor,
          );
          if (
            state.companies.some(
              (company) =>
                company.ruc === data.ruc && company.id !== current?.id,
            )
          )
            throw new FieldValidationError({
              ruc: "Ya existe una empresa con este RUC. Solicita acceso a su administrador.",
            });
          const company: Company = {
            ...data,
            id: current?.id ?? runtime.id(),
            userId: actor,
            status: "pending",
            reviewNote: "",
            consentVersion: demoConfig.consentVersion,
            submittedAt: runtime.now(),
          };
          state.companies = [
            ...state.companies.filter((item) => item.userId !== actor),
            company,
          ];
          if (current)
            state.vacancies
              .filter(
                (item) =>
                  item.companyId === current.id && item.status === "published",
              )
              .forEach((item) => {
                item.status = "paused";
              });
          return company;
        },
      );
    },
    review(
      actor: string,
      id: string,
      status: "approved" | "observed" | "rejected" | "suspended",
      note: string,
    ) {
      return transact(
        runtime,
        actor,
        ["admin"],
        "Revisión de empresa",
        id,
        (state) => {
          const company = state.companies.find((item) => item.id === id);
          if (!company) throw new Error("Empresa no encontrada.");
          if (status !== "approved" && note.trim().length < 5)
            throw new FieldValidationError({
              note: "Escribe un motivo de al menos 5 caracteres.",
            });
          company.status = status;
          company.reviewNote = note.trim();
          if (status !== "approved")
            state.vacancies
              .filter(
                (item) => item.companyId === id && item.status === "published",
              )
              .forEach((item) => {
                item.status = "paused";
              });
        },
      );
    },
  };
}
