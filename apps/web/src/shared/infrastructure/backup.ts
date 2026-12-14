import { workspaceSchema, type Workspace } from "../domain/workspace";

/** Descarga un texto como archivo en el navegador. */
export function downloadText(
  content: string,
  fileName: string,
  type: string,
): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

/** Descarga un texto como archivo JSON en el navegador. */
export function downloadJson(content: string, fileName: string): void {
  downloadText(content, fileName, "application/json");
}

/** Valida una copia exportada antes de restaurarla en otro navegador o equipo. */
export async function readBackup(file: File): Promise<Workspace> {
  if (file.size > 20 * 1024 * 1024)
    throw new Error("La copia supera 20 MB. Selecciona otra.");
  try {
    return workspaceSchema.parse(JSON.parse(await file.text()));
  } catch {
    throw new Error(
      "El archivo no es una copia válida de ULEAM Emplea. Selecciona el JSON exportado desde la plataforma.",
    );
  }
}
