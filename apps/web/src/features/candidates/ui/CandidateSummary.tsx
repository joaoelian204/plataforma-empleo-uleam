import { useState } from "react";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import type { User } from "../../auth/domain/user";
import type { CandidateProfile } from "../domain/profile";
import { createCv } from "../infrastructure/cv-pdf";

/** Vista del perfil de un candidato para la empresa; cada descarga del CV queda en bitácora. */
export function CandidateSummary({
  candidate,
  profile,
}: {
  candidate: User;
  profile: CandidateProfile;
}) {
  const { runtime, user, refresh } = useWorkspace();
  const [problem, setProblem] = useState("");
  return (
    <>
      <p>
        {profile.career} · {profile.academicState} · {profile.city}
      </p>
      <p>{profile.summary}</p>
      <button
        className="secondary"
        onClick={() => {
          try {
            const viewed = runtime.profiles.recordView(user!.id, candidate.id);
            createCv(candidate, viewed).save("cv-candidato.pdf");
            setProblem("");
            refresh();
          } catch (reason) {
            setProblem(
              reason instanceof Error ? reason.message : "No se pudo abrir.",
            );
          }
        }}
      >
        Descargar CV de {candidate.name}
      </button>
      {problem && (
        <p role="alert" className="field-error">
          {problem}
        </p>
      )}
      <details>
        <summary>Ver competencias y certificados</summary>
        <ul>
          {profile.skills.map((skill) => (
            <li key={skill.name}>
              {skill.name} · {skill.level} · {skill.category}
              {skill.evidence &&
                ` · Evidencia (${skill.evidenceType}): ${skill.evidence}`}
            </li>
          ))}
        </ul>
        {profile.languages.length > 0 && (
          <ul>
            {profile.languages.map((language) => (
              <li key={language.name}>
                Idioma: {language.name} · {language.level}
              </li>
            ))}
          </ul>
        )}
        {profile.certificates.length > 0 && (
          <ul>
            {profile.certificates.map((file) => (
              <li key={file.id}>
                <a href={file.data} download={file.name}>
                  {file.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </details>
    </>
  );
}
