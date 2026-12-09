import type { Role, User } from "../../features/auth/domain/user";
import type { Workspace } from "../domain/workspace";
import type { Runtime } from "./ports";

export function requireUser(state: Workspace, id: string, roles: Role[]): User {
  const user = state.users.find((item) => item.id === id && item.verified);
  if (!user || !roles.includes(user.role))
    throw new Error("Esta acción no está disponible para tu cuenta.");
  return user;
}

/**
 * Ejecuta un caso de uso sobre una copia del estado, valida el rol del actor,
 * registra la acción en la bitácora y persiste el resultado.
 * `entityId` puede calcularse a partir del resultado cuando la entidad se crea en el cambio.
 */
export function transact<T>(
  runtime: Runtime,
  actorId: string,
  roles: Role[],
  action: string,
  entityId: string | ((result: T) => string),
  change: (state: Workspace, user: User) => T,
): T {
  const state = runtime.repository.read();
  const user = requireUser(state, actorId, roles);
  const result = change(state, user);
  state.audit.unshift({
    id: runtime.id(),
    actorId,
    action,
    entityId: typeof entityId === "function" ? entityId(result) : entityId,
    at: runtime.now(),
  });
  runtime.repository.write(state);
  return result;
}
