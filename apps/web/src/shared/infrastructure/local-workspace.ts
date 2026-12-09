import type { WorkspaceRepository } from "../application/ports";
import { workspaceSchema, type Workspace } from "../domain/workspace";

export const workspaceKey = "uleam-emplea.workspace.v1";

export class LocalWorkspace implements WorkspaceRepository {
  constructor(private readonly storage: Storage) {}

  read(): Workspace {
    const serialized = this.storage.getItem(workspaceKey);
    if (!serialized)
      throw new Error(
        "No se encontraron los datos de demostración. Reinicia la demostración.",
      );
    try {
      return workspaceSchema.parse(JSON.parse(serialized));
    } catch {
      throw new Error(
        "Los datos locales no son compatibles o están dañados. Exporta una copia antes de reiniciar la demostración.",
      );
    }
  }

  write(workspace: Workspace): void {
    const validated = workspaceSchema.parse(workspace);
    try {
      this.storage.setItem(workspaceKey, JSON.stringify(validated));
    } catch {
      throw new Error(
        "No se pudo guardar: el almacenamiento está lleno o bloqueado. Reduce el tamaño de los archivos y vuelve a intentar.",
      );
    }
  }
}
