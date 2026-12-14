import type { Application } from "../../applications/domain/application";
import type { Vacancy } from "../../vacancies/domain/vacancy";

const inProcessStatuses: readonly string[] = [
  "in_review",
  "shortlisted",
  "interview",
  "evaluation",
  "offer",
];
const closedStatuses: readonly string[] = ["rejected", "withdrawn", "hired"];
const maxUpcoming = 5;

type HomeVacancy = Pick<Vacancy, "id" | "companyId" | "title" | "status">;
type HomeApplication = Pick<
  Application,
  "id" | "vacancyId" | "candidateId" | "status" | "interview"
>;

export interface UpcomingInterview {
  application: HomeApplication;
  vacancy: HomeVacancy;
  at: string;
  status: "pending" | "confirmed";
}

export function companyHomeSummary(input: {
  companyId: string;
  vacancies: readonly HomeVacancy[];
  applications: readonly HomeApplication[];
  now: string;
}) {
  const vacancies = input.vacancies.filter(
    (item) => item.companyId === input.companyId,
  );
  const byId = new Map(vacancies.map((item) => [item.id, item]));
  const applications = input.applications.filter((item) =>
    byId.has(item.vacancyId),
  );
  const now = Date.parse(input.now);
  const upcoming: UpcomingInterview[] = [];
  let rescheduleRequests = 0;
  for (const application of applications) {
    const { interview } = application;
    if (!interview || closedStatuses.includes(application.status)) continue;
    if (interview.status === "reschedule_requested") rescheduleRequests += 1;
    const vacancy = byId.get(application.vacancyId);
    if (
      vacancy &&
      application.status === "interview" &&
      (interview.status === "pending" || interview.status === "confirmed") &&
      Date.parse(interview.at) >= now
    )
      upcoming.push({
        application,
        vacancy,
        at: interview.at,
        status: interview.status,
      });
  }
  upcoming.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  return {
    published: vacancies.filter((item) => item.status === "published").length,
    newApplications: applications.filter((item) => item.status === "submitted")
      .length,
    inProcess: applications.filter((item) =>
      inProcessStatuses.includes(item.status),
    ).length,
    rescheduleRequests,
    upcoming: upcoming.slice(0, maxUpcoming),
  };
}
