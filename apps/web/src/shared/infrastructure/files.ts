import type { DocumentFile } from "../domain/validation";

export async function readDocument(
  file: File,
  image = false,
): Promise<DocumentFile> {
  const allowed = image ? ["image/png", "image/jpeg"] : ["application/pdf"];
  const limit = image ? 2 : 5;
  if (!allowed.includes(file.type))
    throw new Error(
      image
        ? "Selecciona una imagen JPG o PNG."
        : "Selecciona un documento PDF.",
    );
  if (file.size === 0 || file.size > limit * 1024 * 1024)
    throw new Error(
      `El archivo debe tener contenido y pesar como máximo ${limit} MB.`,
    );
  const header = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const validHeader = image
    ? (header[0] === 0x89 && header[1] === 0x50) ||
      (header[0] === 0xff && header[1] === 0xd8)
    : new TextDecoder().decode(header).startsWith("%PDF-");
  if (!validHeader)
    throw new Error(
      "El contenido del archivo no coincide con el formato permitido.",
    );
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("No se pudo leer el archivo."));
    reader.onerror = () =>
      reject(new Error("No se pudo leer el archivo. Vuelve a seleccionarlo."));
    reader.readAsDataURL(file);
  });
  return {
    id: crypto.randomUUID(),
    name: file.name,
    type: file.type,
    size: file.size,
    data,
  };
}
