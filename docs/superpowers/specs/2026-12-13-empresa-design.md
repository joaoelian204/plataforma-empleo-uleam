# Diseño: módulo Empresa (parte 6 · David Jaramillo)

## Intención

`documento/REPARTO.md` asigna la parte Empresa: registro y verificación, inicio, Mis vacantes, formulario de vacante, postulantes en tabla, ficha del candidato y agenda de entrevistas. La aplicación React ya cubre registro, vacantes, formulario y ficha. Este trabajo completa lo que falta, con el estilo visual actual, para la sustentación.

## Objetivos

1. **Agenda de entrevistas bidireccional.** La empresa invita (presencial o virtual), reprograma, cancela con motivo y acepta propuestas de horario. El candidato acepta, propone otro horario y descarga un archivo `.ics`. Cada acción queda en un historial.
2. **Tabla de postulantes** en `/seleccion`: candidato, vacante, estado, compatibilidad, entrevista y fecha; abre la ficha existente.
3. **Inicio de la empresa** en `/panel`: verificación, contadores, próximas entrevistas y propuestas pendientes.

## No objetivos

- Rediseñar la identidad visual o pantallas ajenas.
- Copiar los módulos `@ts-nocheck` del prototipo de `documento/`.
- Correo real o integración con calendarios externos.

## Restricciones

- TypeScript estricto, sin `any`; casos de uso sin React; persistencia solo por adaptadores.
- Los datos ya guardados en navegadores deben seguir cargando: el campo nuevo `interview` es anulable con `.default(null)` y no cambia `workspaceSchema.version`.
- Textos de interfaz en español; identificadores en inglés.

## Enfoques considerados

| Enfoque | Compromiso | Decisión |
| --- | --- | --- |
| Objeto `interview` dentro de `Application` | Cambio aditivo, compatible con datos guardados | **Elegido** |
| Colección `interviews` separada en el workspace | Exige cambiar el esquema y la versión de datos | Descartado |
| Subir los módulos del prototipo (`interviews.ts`, `ats.ts`) | Código muerto que rompe lint y no se integra | Descartado |

Plan de implementación: `docs/superpowers/plans/2026-12-13-empresa.md`.
