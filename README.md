# ULEAM Emplea

Prototipo funcional de la Plataforma Integral de Empleo y Centro de Negocios ULEAM. Permite explorar el núcleo de empleo con tres roles y datos exclusivamente ficticios.

## Ejecución

Requisitos: Node.js 20.19 o posterior compatible con Vite 7 y pnpm 12.

```bash
pnpm install
pnpm dev
```

Abre la dirección indicada por Vite. Solo se necesita un proceso de desarrollo.

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm preview
```

Las pruebas de navegador requieren los binarios de Playwright:

```bash
pnpm --filter @uleam/web exec playwright install chromium firefox
pnpm test:e2e
```

## Acceso de demostración

| Rol | Correo | Contraseña pública de prueba |
| --- | --- | --- |
| Candidato | candidato@example.test | Demostracion!2026 |
| Empresa | empresa@example.test | Demostracion!2026 |
| Administrador | admin@example.test | Demostracion!2026 |

La pantalla de acceso permite cargar estas credenciales. También puedes registrar candidatos y empresas, verificar el correo de forma simulada y completar sus datos desde cero. El administrador está preconfigurado; el registro público no permite crear este rol.

## Recorrido principal

1. Registra una empresa, adjunta tres PDF ficticios y envíala a revisión.
2. Cierra sesión, ingresa como administrador y aprueba la empresa.
3. Ingresa con la empresa y crea una vacante.
4. Publica la vacante desde la moderación del administrador.
5. Completa el perfil de candidato, descarga su CV y postula con consentimiento.
6. Gestiona revisión, preselección, entrevista, evaluación, oferta y contratación desde la empresa.
7. Confirma la contratación desde el candidato. La vacante se cierra al ocupar todas sus plazas.

Las cuentas iniciales incluyen una empresa aprobada, un candidato y tres vacantes listas para explorar.

## Arquitectura y tecnologías

React, TypeScript estricto, Vite, React Router, Zod, jsPDF y CSS con variables. La aplicación está organizada por funcionalidades con dominio, casos de uso e interfaz. Los casos de uso reciben puertos de almacenamiento y contraseñas. El adaptador actual usa localStorage; la sesión de demostración usa sessionStorage.

- Aplicación: `apps/web`.
- Reglas y pantallas por funcionalidad: `apps/web/src/features`.
- Datos iniciales, cuentas y parámetros: `apps/web/src/data`.
- Colores, tipografía y espaciado: `apps/web/src/styles/tokens.css`.
- Navegación por rol: `apps/web/src/app/navigation.ts`.

## Datos y límites

Las cuentas creadas y los cambios se conservan al recargar dentro del mismo navegador y origen, también en la URL desplegada. No se sincronizan automáticamente entre equipos: para continuar en otro equipo, descarga una copia desde «Términos y privacidad» y restáurala allí. La demostración completa se realiza cambiando de cuenta en el mismo navegador.

Los PDF también se almacenan localmente. El navegador tiene una cuota limitada; si una escritura falla, la operación informa el error y no confirma el guardado. Usa documentos ficticios pequeños. Borrar los datos del sitio elimina los cambios locales.

La autenticación y los permisos son simulaciones de experiencia, no controles de seguridad de producción. No introduzcas contraseñas ni documentos reales. Las contraseñas se derivan con PBKDF2 y sal, pero el estado sigue bajo control de quien utiliza el navegador.

## Despliegue

Estado: pendiente de publicar una URL de demostración. Repositorio: [plataforma-empleo-uleam](https://github.com/joaoelian204/plataforma-empleo-uleam).

En un alojamiento estático conectado al repositorio, ejecuta `pnpm install --frozen-lockfile && pnpm build` y publica `apps/web/dist`. Las rutas con hash y los recursos relativos permiten servirlo bajo un subdirectorio sin reglas de reescritura. No se necesita un servicio de aplicación ni variables secretas.

## Trazabilidad

| Flujo | Funcionalidades | Referencia funcional |
| --- | --- | --- |
| F1 Acceso | auth | Anexo A.2 |
| F2 Empresa y verificación | companies, admin | Anexo A.3 y A.18; SOP 4 |
| F3 Perfil y CV | candidates | Anexo A.4; SOP 7; sección 10.2 |
| F4 Vacantes y selección | vacancies, applications, admin | Anexos A.5–A.8; SOP 5, 8, 9 y 10 |
| Compatibilidad y revisión humana | matching, applications | Secciones 10.2 y 10.5 |
| Búsqueda de talento visible | candidates | Sección 10.6; Anexo A.4.5 |

## Equipo

- joaoelian204: repositorio y desarrollo inicial.
- David Jaramillo: módulo Empresa (agenda de entrevistas, tabla de postulantes e inicio de la empresa).
- Pendiente: completar nombres y responsabilidades de los demás integrantes.

## Documentación

- [Alcance](docs/00-alcance-mvp.md)
- [Requisitos y trazabilidad](docs/01-requisitos-y-trazabilidad.md)
- [Arquitectura](docs/02-arquitectura.md)
- [Estructura y colaboración](docs/03-estructura-repositorio.md)
- [Trabajo pendiente](docs/04-plan-de-implementacion.md)
- [Decisión técnica](docs/adr/0001-stack-tecnologico.md)
- [Verificación y demostración](docs/05-validacion.md)
- [Evidencias](docs/evidencias/README.md)

## Uso de herramientas de IA

Se utilizó asistencia de IA para analizar requisitos, proponer la arquitectura, generar y refactorizar código, redactar documentación y preparar pruebas. La revisión funcional, las decisiones de diseño, la investigación con usuarios y la explicación del trabajo corresponden al equipo. Las pruebas automatizadas no sustituyen las evaluaciones con participantes.
