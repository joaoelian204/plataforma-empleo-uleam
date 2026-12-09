import type { FieldErrors } from "../domain/validation";

export function Feedback({
  errors,
  message,
}: {
  errors: FieldErrors;
  message: string;
}) {
  return (
    <>
      {Object.values(errors).some(Boolean) && (
        <p role="alert" className="feedback error">
          {errors.form || "Revisa los campos señalados y vuelve a intentar."}
        </p>
      )}
      {message && (
        <p role="status" className="feedback success">
          {message}
        </p>
      )}
    </>
  );
}
