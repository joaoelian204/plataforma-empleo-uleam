import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Field } from "../../../shared/ui/Field";
import { Feedback } from "../../../shared/ui/Feedback";
import { SkillsEditor } from "../../../shared/ui/SkillsEditor";
import { DocumentsEditor } from "../../../shared/ui/DocumentsEditor";
import { LanguagesEditor } from "../../../shared/ui/LanguagesEditor";
import { useEditor } from "../../../shared/ui/useEditor";
import {
  clearDraft,
  loadDraft,
  saveDraft,
} from "../../../shared/infrastructure/drafts";
import { createCv } from "../infrastructure/cv-pdf";
import { EducationEditor, ExperienceEditor } from "./HistoryEditor";
import { catalogs } from "../../../data/catalogs";
import { formatDateTime } from "../../../shared/ui/format";
import {
  emptyProfile,
  profileDraftSchema,
  profileFields,
  type ProfileDraft,
} from "./profile-form";

export function ProfilePage() {
  const { state, user, runtime } = useWorkspace();
  const profile = state.profiles.find((item) => item.userId === user!.id);
  const draftKey = `profile.${user!.id}`;
  const initialDraft = profileDraftSchema.parse(profile ?? emptyProfile);
  const editor = useEditor<ProfileDraft>(
    loadDraft(draftKey, profileDraftSchema, initialDraft),
  );
  const required = [
    editor.value.cedula,
    editor.value.phone,
    editor.value.birthDate,
    editor.value.city,
    editor.value.career,
    editor.value.academicState,
    editor.value.summary.length >= 100,
    editor.value.skills.length >= 3,
    editor.value.education.length > 0,
    editor.value.privacy,
  ];
  const progress = Math.round(
    (required.filter(Boolean).length / required.length) * 100,
  );
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Mi perfil profesional</h1>
          <p>Tu formación, tus competencias y lo que puedes aportar.</p>
        </div>
        {profile && (
          <button
            className="secondary"
            onClick={() =>
              createCv(user!, profile).save("hoja-de-vida-uleam.pdf")
            }
          >
            Descargar CV en PDF
          </button>
        )}
      </header>
      <div className="progress-line">
        <label htmlFor="profile-progress">
          Campos principales completados: {progress}%
        </label>
        <progress id="profile-progress" value={progress} max={100} />
      </div>
      <form
        className="panel"
        noValidate
        onSubmit={(event) =>
          editor.submit(
            event,
            () => {
              runtime.profiles.save(user!.id, editor.value);
              clearDraft(draftKey);
            },
            "Perfil validado y guardado. Ya puedes postular a oportunidades.",
          )
        }
      >
        <div className="form-grid">
          {profileFields.map((field) => (
            <Field
              key={field.name}
              {...field}
              value={String(editor.value[field.name as keyof ProfileDraft])}
              onChange={(v) =>
                editor.set(field.name as keyof ProfileDraft, v as never)
              }
              errors={editor.errors}
            />
          ))}
        </div>
        <SkillsEditor
          value={editor.value.skills}
          onChange={(v) => editor.set("skills", v)}
          error={editor.errors.skills}
          errors={editor.errors}
        />
        <LanguagesEditor
          value={editor.value.languages}
          onChange={(v) => editor.set("languages", v)}
          error={editor.errors.languages}
        />
        <fieldset>
          <legend>Preferencias de modalidad</legend>
          <p>Selecciona las modalidades que te interesan.</p>
          {catalogs.modalities.map((modality) => (
            <Field
              key={modality}
              name={`modality-${modality}`}
              label={modality}
              type="checkbox"
              value={editor.value.preferredModalities.includes(modality)}
              onChange={(checked) =>
                editor.set(
                  "preferredModalities",
                  checked
                    ? [...editor.value.preferredModalities, modality]
                    : editor.value.preferredModalities.filter(
                        (item) => item !== modality,
                      ),
                )
              }
            />
          ))}
        </fieldset>
        <EducationEditor
          value={editor.value.education}
          onChange={(v) => editor.set("education", v)}
          errors={editor.errors}
        />
        <Field
          name="noExperience"
          label="No tengo experiencia laboral"
          type="checkbox"
          value={editor.value.noExperience}
          onChange={(v) => {
            editor.set("noExperience", Boolean(v));
            if (v) editor.set("experience", []);
          }}
        />
        {!editor.value.noExperience && (
          <ExperienceEditor
            value={editor.value.experience}
            onChange={(v) => editor.set("experience", v)}
            errors={editor.errors}
          />
        )}
        <DocumentsEditor
          label="Certificados y títulos"
          value={editor.value.certificates}
          onChange={(v) => editor.set("certificates", v)}
          limit={5}
          error={editor.errors.certificates}
        />
        <fieldset id="matching-consent">
          <legend>Privacidad y preferencias</legend>
          {(
            [
              [
                "privacy",
                "Autorizo el tratamiento de mis datos ficticios para esta demostración",
              ],
              [
                "visible",
                "Permito que las empresas aprobadas encuentren mi perfil en «Buscar talento»",
              ],
              [
                "matchingConsent",
                "Autorizo la afinidad orientativa explicable (70 % competencias, 20 % carrera, 10 % ubicación/modalidad); puedo desactivarla cuando quiera",
              ],
            ] as const
          ).map(([name, label]) => (
            <Field
              key={name}
              name={name}
              label={label}
              type="checkbox"
              value={editor.value[name]}
              onChange={(v) => editor.set(name, Boolean(v))}
              errors={editor.errors}
            />
          ))}
          <p>
            Al postular autorizarás por separado compartir tu perfil con la
            empresa de esa vacante.
          </p>
          {profile?.privacyAcceptedAt && (
            <p>
              Consentimiento LOPDP aceptado · versión {profile.consentVersion} ·{" "}
              {formatDateTime(profile.privacyAcceptedAt)}.
            </p>
          )}
        </fieldset>
        <Feedback errors={editor.errors} message={editor.message} />
        <div className="button-row">
          <button disabled={editor.busy}>Guardar perfil</button>
          <button
            type="button"
            className="secondary"
            onClick={(event) =>
              editor.submit(
                event,
                () => saveDraft(draftKey, editor.value),
                "Borrador guardado. Puedes volver más tarde para completar los campos.",
              )
            }
          >
            Guardar borrador
          </button>
        </div>
      </form>
    </section>
  );
}
