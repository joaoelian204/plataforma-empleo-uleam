import { jsPDF } from "jspdf";
import type { CandidateProfile } from "../domain/profile";
import type { User } from "../../auth/domain/user";
import { formatDate } from "../../../shared/ui/format";

export function createCv(user: User, profile: CandidateProfile): jsPDF {
  const document = new jsPDF();
  let y = 20;
  const line = (value: string, size = 11) => {
    document.setFontSize(size);
    const lines: string[] = document.splitTextToSize(value, 170);
    for (const text of lines) {
      if (y > 275) {
        document.addPage();
        y = 20;
      }
      document.text(text, 20, y);
      y += size * 0.5 + 2;
    }
    y += 3;
  };
  line("ULEAM Emplea · Hoja de vida", 16);
  line("Documento de demostración. Datos ficticios.", 9);
  line(user.name, 18);
  line(`${user.email} | ${profile.phone} | ${profile.city}`);
  line(`${profile.career} · ${profile.academicState}`, 13);
  line(profile.summary);
  line("Competencias", 14);
  profile.skills.forEach((skill) => {
    line(`${skill.name}: ${skill.level} · ${skill.category}`);
    if (skill.evidence)
      line(`Evidencia (${skill.evidenceType}): ${skill.evidence}`);
  });
  if (profile.languages.length) {
    line("Idiomas", 14);
    profile.languages.forEach((item) => line(`${item.name}: ${item.level}`));
  }
  line("Formación académica", 14);
  profile.education.forEach((item) =>
    line(
      `${item.title} · ${item.institution} (${formatDate(item.start)} - ${formatDate(item.end)})`,
    ),
  );
  line("Experiencia", 14);
  if (profile.noExperience) line("Sin experiencia laboral registrada.");
  profile.experience.forEach((item) => {
    line(
      `${item.position} · ${item.company} (${formatDate(item.start)} - ${item.end ? formatDate(item.end) : "Actualidad"})`,
    );
    line(item.description);
  });
  if (profile.portfolio) line(`Portafolio: ${profile.portfolio}`);
  if (profile.certificates.length) {
    line("Certificados", 14);
    profile.certificates.forEach((file) => line(file.name));
  }
  if (profile.privacyAcceptedAt)
    line(
      `Consentimiento LOPDP: versión ${profile.consentVersion} · ${formatDate(profile.privacyAcceptedAt)}`,
      9,
    );
  return document;
}
