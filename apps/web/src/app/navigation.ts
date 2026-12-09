import type { Role } from "../features/auth/domain/user";

export const roleLabels: Record<Role, string> = {
  candidate: "Candidato",
  company: "Empresa",
  admin: "Administrador",
};
export const navigation = [
  {
    path: "/vacantes",
    label: "Oportunidades",
    roles: ["candidate", "company", "admin"],
  },
  {
    path: "/panel",
    label: "Mi espacio",
    roles: ["candidate", "company", "admin"],
  },
  { path: "/perfil", label: "Mi perfil y CV", roles: ["candidate"] },
  { path: "/postulaciones", label: "Mis postulaciones", roles: ["candidate"] },
  { path: "/empresa", label: "Mi empresa", roles: ["company"] },
  { path: "/mis-vacantes", label: "Mis vacantes", roles: ["company"] },
  { path: "/seleccion", label: "Selección de talento", roles: ["company"] },
  { path: "/talento", label: "Buscar talento", roles: ["company"] },
  { path: "/administracion", label: "Administración", roles: ["admin"] },
];
