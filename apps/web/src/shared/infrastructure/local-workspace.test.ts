import { describe, it, expect } from "vitest";
import { LocalWorkspace, workspaceKey } from "./local-workspace";
import { testRuntime } from "../application/test-runtime";

class MemoryStorage implements Storage {
  data = new Map<string, string>();
  get length() {
    return this.data.size;
  }
  clear() {
    this.data.clear();
  }
  key(index: number) {
    return [...this.data.keys()][index] ?? null;
  }
  getItem(key: string) {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.data.set(key, value);
  }
  removeItem(key: string) {
    this.data.delete(key);
  }
}
describe("almacenamiento local", () => {
  it("conserva cambios entre instancias sin compartir referencias", async () => {
    const storage = new MemoryStorage();
    const state = (await testRuntime()).repository.read();
    new LocalWorkspace(storage).write(state);
    const loaded = new LocalWorkspace(storage).read();
    loaded.users[0].name = "No guardado";
    expect(new LocalWorkspace(storage).read().users[0].name).toBe(
      state.users[0].name,
    );
  });
  it("no sobrescribe datos corruptos ni versiones desconocidas", () => {
    const storage = new MemoryStorage();
    storage.setItem(workspaceKey, '{"version":99}');
    expect(() => new LocalWorkspace(storage).read()).toThrow("compatibles");
    expect(storage.getItem(workspaceKey)).toBe('{"version":99}');
  });
});
