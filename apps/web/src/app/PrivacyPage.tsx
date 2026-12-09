import { useState } from "react";
import { demoConfig } from "../data/catalogs";
import { downloadJson, readBackup } from "../shared/infrastructure/backup";
import { useWorkspace } from "./WorkspaceProvider";

function DataControls() {
  const { state, replace, reset } = useWorkspace();
  const [message, setMessage] = useState("");
  const [problem, setProblem] = useState("");
  return (
    <section aria-labelledby="datos-demo">
      <h2 id="datos-demo">Tus datos en este navegador</h2>
      <p>
        Las cuentas y registros se guardan en este navegador. Para continuar la
        demostración en otro equipo, descarga una copia y restáurala allí.
        Restaurar reemplaza los datos actuales de ese navegador.
      </p>
      <div className="button-row">
        <button
          className="secondary"
          onClick={() => {
            downloadJson(JSON.stringify(state), "uleam-emplea-copia.json");
            setMessage("Copia descargada.");
            setProblem("");
          }}
        >
          Descargar copia de los datos
        </button>
        <label className="file-label">
          Restaurar copia
          <input
            type="file"
            accept="application/json,.json"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              try {
                const backup = await readBackup(file);
                if (
                  !window.confirm(
                    "¿Reemplazar los datos de este navegador por la copia seleccionada? Se cerrará la sesión.",
                  )
                )
                  return;
                replace(backup);
                setMessage(
                  "Copia restaurada. Inicia sesión con las cuentas incluidas en ella.",
                );
                setProblem("");
              } catch (reason) {
                setMessage("");
                setProblem(
                  reason instanceof Error
                    ? reason.message
                    : "No se pudo restaurar la copia.",
                );
              }
            }}
          />
        </label>
        <button
          className="text-button"
          onClick={() => {
            if (
              window.confirm(
                "¿Eliminar todos los datos de este navegador y volver a los ejemplos? Esta acción no se puede deshacer.",
              )
            )
              reset();
          }}
        >
          Reiniciar demostración
        </button>
      </div>
      {message && (
        <p role="status" className="feedback success">
          {message}
        </p>
      )}
      {problem && (
        <p role="alert" className="feedback error">
          {problem}
        </p>
      )}
    </section>
  );
}

export function PrivacyPage() {
  return (
    <article className="narrow panel">
      <h1>Términos y política de privacidad (simulada)</h1>
      <p>
        Versión {demoConfig.consentVersion}. Texto de demostración redactado
        conforme a los principios de la Ley Orgánica de Protección de Datos
        Personales del Ecuador (LOPDP). No constituye una política institucional
        vigente.
      </p>
      <h2>Responsable y finalidad</h2>
      <p>
        El responsable simulado es la Plataforma Integral de Empleo y Centro de
        Negocios ULEAM. Los datos se usan solo para intermediación laboral:
        registrar cuentas, verificar empresas, publicar vacantes, gestionar
        postulaciones y generar indicadores. Los servicios básicos de búsqueda,
        perfil, hoja de vida y postulación son gratuitos para estudiantes y
        graduados.
      </p>
      <h2>Base legal y consentimiento</h2>
      <p>
        El tratamiento se basa en tu consentimiento libre, específico e
        informado. Las casillas nunca aparecen marcadas de antemano y se guarda
        la versión del texto aceptado y la fecha. Cada postulación requiere una
        autorización expresa para compartir tu perfil con esa empresa.
      </p>
      <h2>Minimización y visibilidad</h2>
      <p>
        Solo se solicitan los datos necesarios. Tú decides si tu perfil es
        visible para empresas aprobadas y puedes cambiarlo en cualquier momento
        desde Mi perfil. Cada consulta de tu CV por una empresa queda registrada
        en la bitácora.
      </p>
      <h2>Comparación de competencias</h2>
      <p>
        La compatibilidad es una ayuda opcional para ordenar la revisión. Solo
        compara competencias y niveles; no usa edad, género, etnia,
        discapacidad, estado civil, religión ni otros atributos protegidos.
        Nunca descarta ni contrata de forma automática: decide una persona.
        Puedes retirar esta autorización y solicitar revisión humana de
        cualquier decisión desde Mis postulaciones.
      </p>
      <h2>Derechos del titular</h2>
      <p>
        Puedes ejercer acceso, rectificación y actualización desde tu perfil;
        portabilidad descargando una copia de los datos; y eliminación
        reiniciando la demostración. En una implementación real existiría un
        canal institucional con plazos definidos.
      </p>
      <h2>Datos de prueba y almacenamiento</h2>
      <p>
        Utiliza exclusivamente nombres, documentos, empresas y contraseñas
        ficticios. Los datos se guardan en este navegador, no en un servidor, y
        no se sincronizan entre dispositivos. Las contraseñas se almacenan
        derivadas con sal (PBKDF2), pero esta demostración no ofrece seguridad
        de producción. La verificación de correo y la revisión documental son
        simuladas.
      </p>
      <DataControls />
    </article>
  );
}
