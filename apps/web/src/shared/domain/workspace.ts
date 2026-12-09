import { z } from "zod";
import { userSchema } from "../../features/auth/domain/user";
import { profileSchema } from "../../features/candidates/domain/profile";
import { companySchema } from "../../features/companies/domain/company";
import { vacancySchema } from "../../features/vacancies/domain/vacancy";
import { applicationSchema } from "../../features/applications/domain/application";

export const workspaceSchema = z.object({
  version: z.literal(1),
  users: z.array(userSchema),
  profiles: z.array(profileSchema),
  companies: z.array(companySchema),
  vacancies: z.array(vacancySchema),
  applications: z.array(applicationSchema),
  audit: z.array(
    z.object({
      id: z.string(),
      actorId: z.string(),
      action: z.string(),
      entityId: z.string(),
      at: z.string(),
    }),
  ),
});
export type Workspace = z.infer<typeof workspaceSchema>;
