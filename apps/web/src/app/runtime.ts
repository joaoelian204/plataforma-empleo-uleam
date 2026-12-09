import { LocalWorkspace } from "../shared/infrastructure/local-workspace";
import { browserPasswords } from "../shared/infrastructure/passwords";
import { authService } from "../features/auth/application/auth-service";
import { companyService } from "../features/companies/application/company-service";
import { profileService } from "../features/candidates/application/profile-service";
import { vacancyService } from "../features/vacancies/application/vacancy-service";
import { applicationService } from "../features/applications/application/application-service";

export function createRuntime(storage: Storage) {
  const runtime = {
    repository: new LocalWorkspace(storage),
    passwords: browserPasswords,
    now: () => new Date().toISOString(),
    id: () => crypto.randomUUID(),
  };
  return {
    ...runtime,
    auth: authService(runtime),
    companies: companyService(runtime),
    profiles: profileService(runtime),
    vacancies: vacancyService(runtime),
    applications: applicationService(runtime),
  };
}
export type AppRuntime = ReturnType<typeof createRuntime>;
