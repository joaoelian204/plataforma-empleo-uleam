# Verificación y demostración

## Comprobaciones automatizadas

- pnpm typecheck: TypeScript estricto.
- pnpm lint: reglas estáticas de código.
- pnpm test: validaciones, acceso, permisos, transiciones, persistencia y matching.
- pnpm build: generación del sitio estático.
- pnpm test:e2e: formularios y recorridos completos con Chromium y Firefox.

Las pruebas de navegador se ejecutan contra la compilación de producción con pnpm preview. Cada escenario usa un contexto de navegador independiente, datos sintéticos y acciones sobre controles de la interfaz.

## Escenarios

| Escenario | Resultado esperado |
| --- | --- |
| Registro sin consentimiento | Error y cuenta no creada |
| Inicio antes de verificar | Acceso bloqueado |
| Perfil incompleto | Errores junto al campo |
| Guardar borrador y recargar | Valores recuperados |
| Adjuntar PDF y guardar | Archivo disponible después de recargar |
| Descargar CV | PDF con los datos del perfil guardado |
| Empresa pendiente | Creación de vacante bloqueada |
| Aprobar empresa y moderar vacante | Vacante visible en búsqueda |
| Postular sin autorización | Operación rechazada |
| Repetir postulación | Duplicado bloqueado |
| Acceder a otra sección por URL | Pantalla de acceso no permitido |
| Avanzar ATS | Solo transiciones permitidas |
| Completar plazas | Cierre de la vacante |
| Confirmar contratación | Confirmación visible para ambos roles |
| Datos locales incompatibles | Recuperación explícita sin sobrescritura |
| Ancho 360 px | Sin desplazamiento horizontal |

## Evaluación de accesibilidad

El análisis automatizado incluye etiquetas, roles, contraste y reglas detectables por axe-core. Debe complementarse con pruebas manuales de teclado, foco, lectores de pantalla y las capturas de Lighthouse o WAVE. Un resultado automatizado favorable no demuestra conformidad completa con WCAG.

## Evidencias

Las capturas de las pruebas automáticas son evidencia técnica, no sustituyen sesiones con usuarios. Los informes de investigación, heurística, SUS, accesibilidad y mejoras se completan con resultados observados por el equipo.
