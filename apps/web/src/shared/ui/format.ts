/** Fecha en formato dd/mm/aaaa (Anexo A.1). Acepta aaaa-mm-dd o una marca ISO. */
export const formatDate = (value: string) =>
  value
    ? new Intl.DateTimeFormat("es-EC", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(value))
    : "";
export const formatDateTime = (value: string) =>
  new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
export const formatMoney = (value: number) =>
  new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
