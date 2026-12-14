import { jsPDF } from "jspdf";
import { demoConfig } from "./catalogs";
import vacancies from "./vacancies.json";
import { workspaceSchema, type Workspace } from "../shared/domain/workspace";
import type { PasswordPort } from "../shared/application/ports";

export async function createSeed(
  passwords: PasswordPort,
  now = new Date(),
): Promise<Workspace> {
  const today = now.toISOString().slice(0, 10);
  const end = new Date(now);
  end.setUTCDate(end.getUTCDate() + 45);
  const sample = new jsPDF();
  sample.text("Documento sintetico de demostracion ULEAM Emplea", 15, 20);
  const data = sample.output("datauristring");
  const documents = [
    "RUC de prueba.pdf",
    "Nombramiento de prueba.pdf",
    "Identidad de prueba.pdf",
  ].map((name, i) => ({
    id: `file-${i}`,
    name,
    type: "application/pdf",
    size: sample.output("arraybuffer").byteLength,
    data,
  }));
  const users = await Promise.all(
    demoConfig.accounts.map(async (account) => {
      const salt = passwords.salt();
      return {
        id: account.id,
        name: account.name,
        email: account.email,
        role: account.role,
        verified: true,
        salt,
        passwordHash: await passwords.hash(demoConfig.password, salt),
        consentVersion: demoConfig.consentVersion,
        consentAt: now.toISOString(),
      };
    }),
  );
  return workspaceSchema.parse({
    version: 1,
    users,
    profiles: [
      {
        userId: "candidate-demo",
        cedula: "1300000005",
        phone: "0990000000",
        birthDate: "2000-01-01",
        city: "Manta",
        career: "Ingeniería de Software",
        academicState: "Graduado",
        summary:
          "Perfil ficticio para explorar oportunidades profesionales. Interés en el desarrollo de aplicaciones web accesibles, la colaboración con equipos y el aprendizaje continuo de tecnologías.",
        portfolio: "",
        skills: [
          {
            name: "React",
            level: "Intermedio",
            category: "Técnica",
            evidenceType: "Proyecto",
            evidence: "Prototipo de demostración ULEAM Emplea",
          },
          {
            name: "TypeScript",
            level: "Intermedio",
            category: "Técnica",
            evidenceType: "Formación",
            evidence: "Prácticas académicas ficticias",
          },
          {
            name: "Comunicación",
            level: "Intermedio",
            category: "Transversal",
            evidenceType: "Proyecto",
            evidence: "Trabajo en equipo de demostración",
          },
        ],
        education: [
          {
            institution: "ULEAM · ejemplo",
            title: "Ingeniería de Software",
            start: "2020-01-01",
            end: "2025-12-01",
          },
        ],
        experience: [],
        noExperience: true,
        certificates: [],
        preferredModalities: ["Híbrido", "Remoto"],
        savedVacancyIds: [],
        hiddenVacancyIds: [],
        visible: false,
        matchingConsent: true,
        privacy: true,
        privacyAcceptedAt: now.toISOString(),
        consentVersion: demoConfig.consentVersion,
        updatedAt: now.toISOString(),
      },
    ],
    companies: [
      {
        id: "company-example",
        userId: "company-demo",
        name: "Costa Digital · empresa ficticia",
        ruc: "1390000000001",
        sector: "Tecnología",
        city: "Manta",
        address: "Dirección de demostración, sin ubicación real",
        email: "empresa@ejemplo.ec",
        phone: "0990000001",
        website: "https://example.test",
        representative: "Luis Demo",
        representativeRole: "Gerente general",
        representativeEmail: "representante@ejemplo.ec",
        representativePhone: "0990000002",
        description:
          "Organización ficticia utilizada para demostrar el registro empresarial, la publicación de oportunidades y el seguimiento de postulaciones dentro de la plataforma.",
        documents,
        privacy: true,
        status: "approved",
        reviewNote: "",
        consentVersion: demoConfig.consentVersion,
      },
    ],
    vacancies: vacancies.map((vacancy) => ({
      ...vacancy,
      companyId: "company-example",
      opens: today,
      closes: end.toISOString().slice(0, 10),
      status: "published",
      reviewNote: "",
    })),
    applications: [],
    audit: [],
  });
}
