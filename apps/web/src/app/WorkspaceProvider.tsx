import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { createSeed } from "../data/seed";
import type { Workspace } from "../shared/domain/workspace";
import type { User } from "../features/auth/domain/user";
import { workspaceKey } from "../shared/infrastructure/local-workspace";
import { downloadJson } from "../shared/infrastructure/backup";
import { createRuntime, type AppRuntime } from "./runtime";

interface Context {
  state: Workspace;
  user: User | undefined;
  runtime: AppRuntime;
  refresh(): void;
  signIn(id: string): void;
  signOut(): void;
  /** Sustituye los datos locales por una copia restaurada y cierra la sesión. */
  replace(workspace: Workspace): void;
  /** Elimina los datos locales y vuelve a cargar los ejemplos. */
  reset(): void;
}
const WorkspaceContext = createContext<Context | null>(null);
const sessionKey = "uleam-emplea.session";
let boot: Promise<AppRuntime> | undefined;

function resetDemo() {
  localStorage.removeItem(workspaceKey);
  sessionStorage.removeItem(sessionKey);
  location.reload();
}

async function initialize() {
  const runtime = createRuntime(localStorage);
  if (!localStorage.getItem(workspaceKey))
    runtime.repository.write(await createSeed(runtime.passwords));
  runtime.repository.read();
  return runtime;
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [runtime, setRuntime] = useState<AppRuntime>();
  const [state, setState] = useState<Workspace>();
  const [session, setSession] = useState<string | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    boot ??= initialize();
    boot
      .then((value) => {
        setRuntime(value);
        setState(value.repository.read());
        setSession(sessionStorage.getItem(sessionKey));
      })
      .catch((reason) =>
        setError(String(reason instanceof Error ? reason.message : reason)),
      );
  }, []);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === workspaceKey && runtime) {
        try {
          setState(runtime.repository.read());
        } catch (reason) {
          setError(String(reason));
        }
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [runtime]);
  if (error)
    return (
      <main className="boot">
        <h1>No se pudieron abrir los datos locales</h1>
        <p role="alert">{error}</p>
        <p>
          Puedes descargar una copia antes de reiniciar. Se eliminarán
          únicamente los datos de esta demostración.
        </p>
        <button
          onClick={() =>
            downloadJson(
              localStorage.getItem(workspaceKey) ?? "",
              "uleam-copia-local.json",
            )
          }
        >
          Descargar copia
        </button>{" "}
        <button
          onClick={() => {
            if (
              window.confirm(
                "¿Eliminar los datos locales de ULEAM Emplea y cargar los ejemplos?",
              )
            )
              resetDemo();
          }}
        >
          Reiniciar demostración
        </button>
      </main>
    );
  if (!runtime || !state)
    return (
      <main className="boot" role="status">
        Preparando ULEAM Emplea…
      </main>
    );
  const user = state.users.find((item) => item.id === session && item.verified);
  const value: Context = {
    runtime,
    state,
    user,
    refresh: () => setState(runtime.repository.read()),
    signIn: (id) => {
      sessionStorage.setItem(sessionKey, id);
      setSession(id);
      setState(runtime.repository.read());
    },
    signOut: () => {
      sessionStorage.removeItem(sessionKey);
      setSession(null);
    },
    replace: (workspace) => {
      runtime.repository.write(workspace);
      sessionStorage.removeItem(sessionKey);
      setSession(null);
      setState(runtime.repository.read());
    },
    reset: resetDemo,
  };
  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("Falta el contexto de la aplicación.");
  return context;
}
