import { demoConfig } from "../../../data/catalogs";
import type { Runtime } from "../../../shared/application/ports";
import { transact } from "../../../shared/application/transaction";
import { FieldValidationError } from "../../../shared/domain/validation";
import { profileSchema } from "../domain/profile";

const profileInputSchema = profileSchema
  .innerType()
  .omit({ userId: true, consentVersion: true, updatedAt: true });

export function profileService(runtime: Runtime) {
  return {
    save(actor: string, input: unknown) {
      const profile = profileSchema.parse({
        ...profileInputSchema.parse(input),
        userId: actor,
        consentVersion: demoConfig.consentVersion,
        updatedAt: runtime.now(),
      });
      if (profile.birthDate > runtime.now().slice(0, 10))
        throw new FieldValidationError({
          birthDate: "La fecha de nacimiento no puede estar en el futuro.",
        });
      return transact(
        runtime,
        actor,
        ["candidate"],
        "Perfil actualizado",
        actor,
        (state) => {
          if (
            state.profiles.some(
              (item) => item.cedula === profile.cedula && item.userId !== actor,
            )
          )
            throw new FieldValidationError({
              cedula: "Ya existe un perfil con esa cédula.",
            });
          state.profiles = [
            ...state.profiles.filter((item) => item.userId !== actor),
            profile,
          ];
        },
      );
    },
    /**
     * Registra en la bitácora que una empresa consultó el perfil o CV de un candidato.
     * Solo se permite si el perfil es visible o si el candidato postuló a una vacante de esa empresa.
     */
    recordView(actor: string, candidateId: string) {
      return transact(
        runtime,
        actor,
        ["company"],
        "Consulta de perfil de candidato",
        candidateId,
        (state) => {
          const company = state.companies.find(
            (item) => item.userId === actor && item.status === "approved",
          );
          const profile = state.profiles.find(
            (item) => item.userId === candidateId,
          );
          const applied = state.applications.some(
            (application) =>
              application.candidateId === candidateId &&
              state.vacancies.some(
                (vacancy) =>
                  vacancy.id === application.vacancyId &&
                  vacancy.companyId === company?.id,
              ),
          );
          if (!company || !profile || (!profile.visible && !applied))
            throw new Error("Este perfil no está disponible para tu empresa.");
          return profile;
        },
      );
    },
  };
}
