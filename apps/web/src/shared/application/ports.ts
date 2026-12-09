import type { Workspace } from "../domain/workspace";

export interface WorkspaceRepository {
  read(): Workspace;
  write(workspace: Workspace): void;
}
export interface PasswordPort {
  hash(password: string, salt: string): Promise<string>;
  salt(): string;
}
export interface Runtime {
  repository: WorkspaceRepository;
  passwords: PasswordPort;
  now(): string;
  id(): string;
}
