import type { CandidateProfile, Skill } from "../../candidates/domain/profile";
import type { Vacancy } from "../../vacancies/domain/vacancy";
import { catalogs } from "../../../data/catalogs";

export function matchSkills(profile: CandidateProfile, required: Skill[]) {
  if (!profile.matchingConsent || required.length === 0) return null;
  const matched = required.filter((skill) =>
    profile.skills.some(
      (candidate) =>
        candidate.name === skill.name &&
        catalogs.levels.indexOf(candidate.level) >=
          catalogs.levels.indexOf(skill.level),
    ),
  );
  return {
    score: Math.round((matched.length / required.length) * 100),
    matched: matched.map((skill) => skill.name),
    missing: required
      .filter((skill) => !matched.includes(skill))
      .map((skill) => skill.name),
    explanation:
      "Coincidencias de competencia y nivel. No utiliza edad, género, discapacidad ni otros atributos personales. La decisión corresponde a una persona.",
  };
}

export function matchVacancy(profile: CandidateProfile, vacancy: Vacancy) {
  const skills = matchSkills(profile, vacancy.skills);
  if (!skills) return null;
  const career = profile.career === vacancy.career ? 100 : 0;
  const location = profile.city === vacancy.city ? 100 : 0;
  const modality =
    profile.preferredModalities.length === 0
      ? null
      : profile.preferredModalities.includes(vacancy.modality)
        ? 100
        : 0;
  const context = modality === null ? location : (location + modality) / 2;
  return {
    score: Math.round(skills.score * 0.7 + career * 0.2 + context * 0.1),
    skills,
    breakdown: {
      skills: skills.score,
      career,
      location,
      modality,
    },
    explanation:
      "Afinidad orientativa: 70 % competencias, 20 % carrera y 10 % ubicación/modalidad. No es una decisión automática ni usa atributos protegidos; la decisión corresponde a una persona.",
  };
}
