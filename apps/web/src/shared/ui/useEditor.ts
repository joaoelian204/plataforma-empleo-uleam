import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  FieldValidationError,
  fieldErrors,
  type FieldErrors,
} from "../domain/validation";
import { useWorkspace } from "../../app/WorkspaceProvider";

export function useEditor<T>(initial: T) {
  const [value, setValue] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const { refresh } = useWorkspace();
  function set<K extends keyof T>(key: K, next: T[K]) {
    update((current) => ({ ...current, [key]: next }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }
  function update(change: (current: T) => T) {
    setValue(change);
    setMessage("");
  }
  async function submit(
    event: FormEvent,
    action: () => unknown | Promise<unknown>,
    success = "Cambios guardados.",
  ) {
    event.preventDefault();
    setErrors({});
    setMessage("");
    setBusy(true);
    try {
      await action();
      refresh();
      setMessage(success);
    } catch (error) {
      if (error instanceof z.ZodError) setErrors(fieldErrors(error));
      else if (error instanceof FieldValidationError) setErrors(error.errors);
      else
        setErrors({
          form:
            error instanceof Error
              ? error.message
              : "No se pudo completar la operación.",
        });
    } finally {
      setBusy(false);
    }
  }
  return {
    value,
    setValue: update,
    set,
    errors,
    setErrors,
    message,
    setMessage,
    busy,
    submit,
  };
}
