import { z } from "zod";

z.setErrorMap((issue) => ({
  message:
    issue.code === "invalid_enum_value"
      ? "Selecciona una opción válida."
      : issue.code === "invalid_type"
        ? "Completa este campo con el tipo de dato esperado."
        : "Revisa el valor y respeta el formato indicado.",
}));

export function validCedula(value: string): boolean {
  if (!/^\d{10}$/.test(value)) return false;
  const province = Number(value.slice(0, 2));
  if (
    !((province >= 1 && province <= 24) || province === 30) ||
    Number(value[2]) > 5
  )
    return false;
  const sum = [...value.slice(0, 9)].reduce((total, digit, index) => {
    const product = Number(digit) * (index % 2 === 0 ? 2 : 1);
    return total + (product > 9 ? product - 9 : product);
  }, 0);
  return (10 - (sum % 10)) % 10 === Number(value[9]);
}

export function validRuc(value: string): boolean {
  if (!/^\d{13}$/.test(value) || !value.endsWith("001")) return false;
  const province = Number(value.slice(0, 2));
  return (
    province >= 1 &&
    province <= 24 &&
    (validCedula(value.slice(0, 10)) || ["6", "9"].includes(value[2]))
  );
}

export const text = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `Escribe al menos ${min} caracteres.`)
    .max(max, `Usa como máximo ${max} caracteres.`)
    .refine(
      (value) => !/[<>]/.test(value),
      "Escribe texto sin etiquetas HTML.",
    );
export const email = z
  .string()
  .trim()
  .toLowerCase()
  .max(120, "Usa hasta 120 caracteres.")
  .email("Escribe un correo válido, por ejemplo nombre@example.test.");
export const phone = z
  .string()
  .regex(/^09\d{8}$/, "Ingresa 10 dígitos, empezando por 09.");
export const password = z
  .string()
  .min(10, "Usa al menos 10 caracteres.")
  .max(128)
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/,
    "Incluye mayúscula, minúscula, número y símbolo.",
  );
export const consent = z
  .boolean()
  .refine(Boolean, "Debes aceptar para continuar.");
export const httpsUrl = z
  .string()
  .trim()
  .refine((value) => {
    if (!value) return true;
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }, "Usa una dirección completa que comience con https://.");
export const amount = z.coerce
  .number()
  .positive("Ingresa un monto mayor que cero.")
  .refine(
    (value) => Math.abs(value * 100 - Math.round(value * 100)) < 0.000001,
    "Usa como máximo 2 decimales.",
  );
export const date = z
  .string()
  .refine(
    (value) =>
      /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      !Number.isNaN(Date.parse(value)) &&
      new Date(value).toISOString().slice(0, 10) === value,
    "Selecciona una fecha válida.",
  );
export const fileSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  size: z.number().positive(),
  data: z.string().startsWith("data:"),
});
export type DocumentFile = z.infer<typeof fileSchema>;
export type FieldErrors = Record<string, string>;

export const personName = text(4, 120).refine(
  (value) => /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/.test(value),
  "Usa solo letras, tildes, espacios, guion o apóstrofe.",
);

/** Regla de negocio que se muestra junto al campo que la incumple. */
export class FieldValidationError extends Error {
  constructor(public readonly errors: FieldErrors) {
    super(Object.values(errors)[0]);
  }
}

export function fieldErrors(error: z.ZodError): FieldErrors {
  return Object.fromEntries(
    error.issues.map((issue) => [issue.path.join("."), issue.message]),
  );
}
