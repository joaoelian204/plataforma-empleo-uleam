import { createSeed } from "../../data/seed";
import { browserPasswords } from "../infrastructure/passwords";
import { workspaceSchema } from "../domain/workspace";
import type { Runtime } from "./ports";

export async function testRuntime(): Promise<Runtime> {
  let state = await createSeed(
    browserPasswords,
    new Date("2026-12-09T12:00:00Z"),
  );
  return {
    repository: {
      read: () => structuredClone(state),
      write: (value) => {
        state = workspaceSchema.parse(value);
      },
    },
    passwords: browserPasswords,
    id: () => crypto.randomUUID(),
    now: () => "2026-12-09T12:00:00Z",
  };
}
