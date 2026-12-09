import { useState } from "react";
import type { DocumentFile } from "../domain/validation";
import { readDocument } from "../infrastructure/files";

export function DocumentsEditor({
  value,
  onChange,
  label,
  limit,
  error,
}: {
  value: DocumentFile[];
  onChange(value: DocumentFile[]): void;
  label: string;
  limit: number;
  error?: string;
}) {
  const [problem, setProblem] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <fieldset>
      <legend>{label}</legend>
      <p>
        Solo documentos ficticios. PDF de hasta 5 MB por archivo; usa archivos
        pequeños para conservar espacio local.
      </p>
      <label className="file-label">
        Añadir PDF
        <input
          type="file"
          accept="application/pdf"
          disabled={loading || value.length >= limit}
          onChange={async (event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            setLoading(true);
            setProblem("");
            try {
              onChange([...value, await readDocument(file)]);
            } catch (reason) {
              setProblem(
                reason instanceof Error
                  ? reason.message
                  : "No se pudo leer el PDF.",
              );
            } finally {
              setLoading(false);
            }
          }}
        />
      </label>
      {loading && <p role="status">Leyendo documento…</p>}
      {(problem || error) && (
        <p role="alert" className="field-error">
          {problem || error}
        </p>
      )}
      <ul className="document-list">
        {value.map((file) => (
          <li key={file.id}>
            <a href={file.data} download={file.name}>
              {file.name}
            </a>
            <button
              type="button"
              className="text-button"
              onClick={() =>
                onChange(value.filter((item) => item.id !== file.id))
              }
              aria-label={`Quitar ${file.name}`}
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
