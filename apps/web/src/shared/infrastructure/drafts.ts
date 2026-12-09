import type { z } from "zod";

export function loadDraft<T>(key: string, schema: z.ZodType<T>, initial: T): T {
  try {
    const stored = localStorage.getItem(`uleam-emplea.draft.${key}`);
    if (!stored) return initial;
    const parsed = schema.safeParse(JSON.parse(stored));
    return parsed.success ? parsed.data : initial;
  } catch {
    return initial;
  }
}
export function saveDraft(key: string, value: unknown): void {
  try {
    localStorage.setItem(`uleam-emplea.draft.${key}`, JSON.stringify(value));
  } catch {
    throw new Error(
      "No hay espacio para guardar el borrador. Reduce los documentos adjuntos.",
    );
  }
}
export function clearDraft(key: string): void {
  localStorage.removeItem(`uleam-emplea.draft.${key}`);
}
