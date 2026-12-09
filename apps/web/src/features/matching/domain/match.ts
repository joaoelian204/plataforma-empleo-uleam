import type { CandidateProfile, Skill } from "../../candidates/domain/profile";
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
