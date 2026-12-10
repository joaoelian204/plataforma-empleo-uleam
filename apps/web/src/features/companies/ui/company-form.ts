import { z } from "zod";
import { fileSchema } from "../../../shared/domain/validation";
import { catalogs } from "../../../data/catalogs";
import type { FieldSpec } from "../../../shared/ui/Field";

export const companyDraftSchema = z.object({
  name: z.string(),
  ruc: z.string(),
  sector: z.string(),
  city: z.string(),
  address: z.string(),
  email: z.string(),
  phone: z.string(),
  website: z.string(),
  representative: z.string(),
  representativeRole: z.string(),
  representativeEmail: z.string(),
  representativePhone: z.string(),
  description: z.string(),
  documents: z.array(fileSchema),
  privacy: z.boolean(),
});
export type CompanyDraft = z.infer<typeof companyDraftSchema>;
export const emptyCompany: CompanyDraft = {
  name: "",
  ruc: "",
  sector: "",
  city: "",
  address: "",
  email: "",
  phone: "",
  website: "",
  representative: "",
  representativeRole: "",
  representativeEmail: "",
  representativePhone: "",
  description: "",
  documents: [],
  privacy: false,
};
export const companyFields: FieldSpec[] = [
  { name: "name", label: "Razón social", required: true },
  {
    name: "ruc",
    label: "RUC de prueba",
    required: true,
    hint: "Usa datos sintéticos; ejemplo estructural: 1390000001001.",
  },
  {
    name: "sector",
    label: "Sector económico",
    options: catalogs.sectors,
    required: true,
  },
  { name: "city", label: "Cantón", options: catalogs.cities, required: true },
  { name: "address", label: "Dirección ficticia", required: true },
  {
    name: "email",
    label: "Correo institucional",
    type: "email",
    required: true,
  },
  { name: "phone", label: "Celular de contacto", type: "tel", required: true },
  {
    name: "website",
    label: "Sitio web",
    type: "url",
    hint: "Opcional. Dirección https://.",
  },
  { name: "representative", label: "Representante legal", required: true },
  {
    name: "representativeRole",
    label: "Cargo del representante",
    required: true,
  },
  {
    name: "representativeEmail",
    label: "Correo del representante",
    type: "email",
    required: true,
  },
  {
    name: "representativePhone",
    label: "Celular del representante",
    type: "tel",
    required: true,
  },
  {
    name: "description",
    label: "Descripción de la empresa",
    type: "textarea",
    required: true,
    hint: "Entre 100 y 1500 caracteres.",
  },
];
