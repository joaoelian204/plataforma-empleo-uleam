import { catalogs } from "../../../data/catalogs";
import type { FieldSpec } from "../../../shared/ui/Field";
import type { Skill } from "../../candidates/domain/profile";

export const emptyVacancy = {
  title: "",
  description: "",
  career: "",
  city: "",
  modality: "",
  contract: "",
  workday: "",
  experience: "",
  benefits: "",
  salaryMin: "",
  salaryMax: "",
  positions: "1",
  opens: new Date().toISOString().slice(0, 10),
  closes: "",
  skills: [] as Skill[],
};
export const vacancyFields: FieldSpec[] = [
  { name: "title", label: "Título del cargo", required: true },
  {
    name: "career",
    label: "Carrera o área de formación",
    required: true,
    options: catalogs.careers,
  },
  {
    name: "city",
    label: "Cantón de trabajo",
    required: true,
    options: catalogs.cities,
  },
  {
    name: "modality",
    label: "Modalidad",
    required: true,
    options: catalogs.modalities,
  },
  {
    name: "contract",
    label: "Tipo de contrato",
    required: true,
    options: catalogs.contracts,
  },
  {
    name: "workday",
    label: "Jornada",
    required: true,
    options: catalogs.workdays,
  },
  {
    name: "experience",
    label: "Experiencia mínima",
    required: true,
    options: catalogs.experiences,
  },
  {
    name: "positions",
    label: "Número de plazas",
    required: true,
    type: "number",
    min: "1",
    max: "500",
  },
  {
    name: "salaryMin",
    label: "Remuneración mínima (USD)",
    required: true,
    type: "number",
    step: "0.01",
    min: "0.01",
  },
  {
    name: "salaryMax",
    label: "Remuneración máxima (USD)",
    required: true,
    type: "number",
    step: "0.01",
    min: "0.01",
  },
  {
    name: "opens",
    label: "Fecha de publicación",
    required: true,
    type: "date",
  },
  { name: "closes", label: "Fecha de cierre", required: true, type: "date" },
  {
    name: "description",
    label: "Descripción y funciones",
    required: true,
    type: "textarea",
    hint: "Entre 100 y 3000 caracteres. Explica las tareas y condiciones.",
  },
  {
    name: "benefits",
    label: "Beneficios adicionales",
    type: "textarea",
    hint: "Opcional. Hasta 500 caracteres.",
  },
];
