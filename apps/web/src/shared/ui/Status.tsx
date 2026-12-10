export const statusLabels: Record<string, string> = {
  pending: "Pendiente",
  observed: "Observada",
  approved: "Aprobada",
  rejected: "Descartada / rechazada",
  suspended: "Suspendida",
  draft: "Borrador",
  in_review: "En revisión",
  published: "Publicada",
  paused: "Pausada",
  closed: "Cerrada",
  expired: "Vencida",
  submitted: "Enviada",
  shortlisted: "Preseleccionada",
  interview: "Entrevista",
  evaluation: "Evaluación",
  offer: "Oferta",
  hired: "Contratada",
  withdrawn: "Retirada",
};
export function Status({ value }: { value: string }) {
  return (
    <span className={`status status-${value}`}>
      {statusLabels[value] ?? value}
    </span>
  );
}
