# Empleo ULEAM · Auditoría de usabilidad y accesibilidad, y plan de mejoras (v1.1)

IS-701 Diseño Centrado en el Usuario · A.S. Oscar González López, Mg. · Período 2026-2
Base para los entregables 4 (evaluación heurística), 6 (auditoría de accesibilidad) y 7 (plan de mejoras) de la rúbrica del proyecto final.

## 1. Marco de referencia del curso

| Fuente del curso | Qué se aplicó al prototipo |
|---|---|
| Clases 1–3 (Unidad 1) · ISO 9241-210:2019 | Ciclo DCU iterativo: comprender el contexto → requisitos → soluciones de diseño → evaluar → iterar. Esta versión es una iteración: se evaluó la v1.0 y se rediseñó lo que falló. |
| Clase 4 · ISO 9241-11:2018 | Usabilidad = eficacia, eficiencia y satisfacción en un contexto de uso. Las mejoras se miden con criterios verificables (contraste, tamaño, número de pasos). |
| Clase 7 · ISO 9241-110:2020 y patrones | 7 principios de interacción y patrones (stepper, validación en línea, estados vacíos, toasts, cards). Se evitan *dark patterns* (consentimientos no premarcados, salida clara). |
| Clase 8 y Tema 3.3 | Arquitectura de la interfaz, estados (normal, carga, vacío, error, éxito) y las cinco revisiones de accesibilidad del prototipo (1.4.3, 2.5.8, 2.4.11, 3.3.1, 3.3.7). |
| Tema 4.1 · Nielsen (1994) | 10 heurísticas, escala de severidad 0–4 y redacción de hallazgos con pantalla, heurística y recomendación. |
| Tema 4.4 · WCAG 2.2 (W3C, 2023) | Principios POUR, nueve criterios nuevos de 2.2, estrategia automática + manual + con personas, fórmula del hallazgo: *dónde + criterio + a quién afecta + corrección*. |

## 2. Cumplimiento de ISO 9241-110 (siete principios)

| Principio | Evidencia en el prototipo |
|---|---|
| Adecuación a la tarea | Registro en 4 pasos con solo los datos necesarios; `autocomplete` en correo y celular (nuevo, M4). |
| Autoexplicación | Indicador «Paso 1 de 4», migas de pan, etapas del proceso en Mis postulaciones. |
| Conformidad con las expectativas | El logo vuelve al inicio; misma acción con el mismo nombre en todas las pantallas; colores de estado con significado fijo. |
| Tolerancia a errores | Validación junto al campo con instrucción de corrección; confirmación antes de eliminar; «Deshacer» al ocultar vacantes. |
| Controlabilidad | Pausar el carrusel, cancelar o reprogramar entrevistas, retirar una postulación, desactivar el emparejamiento. |
| Personalización | **Nuevo (M6):** panel *Ayuda → Accesibilidad y preferencias* (tamaño del texto, espaciado, enlaces subrayados, foco reforzado, movimiento reducido). |
| Idoneidad para el aprendizaje | Ayuda contextual por rol, cuentas de prueba, modo «heurísticas» que explica cada pantalla. |

## 3. Evaluación heurística (hallazgos sobre la v1.0)

Escala de severidad de Nielsen: 0 no es problema · 1 cosmético · 2 menor · 3 mayor · 4 catastrófico.

| # | Pantalla | Hallazgo | Heurística / criterio | Sev. | Estado |
|---|---|---|---|---|---|
| 1 | Inicio público · Busca por tu facultad | Texto blanco sobre cian (2,30:1), verde (3,62:1) y naranja (3,82:1): las tarjetas de tres facultades no se leen con baja visión o al sol. | H8 · WCAG 1.4.3 | 3 | Corregido (M1) |
| 2 | Administrador · Moderación de vacantes, Empresa · Vacantes | El botón «Aprobar» (verde con texto blanco) tiene 3,62:1: la acción principal es la menos legible. | H8 · WCAG 1.4.3 | 3 | Corregido (M1) |
| 3 | Menú lateral, Equipo, Usuarios, Postulantes | Contadores de pendientes y avatares en naranja, verde y cian con contraste de 2,30–3,82:1. | H1 · WCAG 1.4.3 | 2 | Corregido (M1) |
| 4 | Candidato · Mi perfil | Los botones de solo icono «Editar» y «Eliminar» de formación, experiencia y certificados miden 15–19 px de ancho: se pulsa el equivocado con facilidad. | H5 · WCAG 2.5.8 | 3 | Corregido (M3) |
| 5 | Administrador · Usuarios y Moderación | Los enlaces a la ficha de la empresa dentro de las tablas miden 19–20 px de alto. | H7 · WCAG 2.5.8 | 2 | Corregido (M3) |
| 6 | Inicio público | La página no tiene título principal (solo H2); quien usa lector de pantalla no sabe dónde está. | H4 · WCAG 1.3.1 y 2.4.6 | 2 | Corregido (M2) |
| 7 | Formularios de empresa, entrevistas y colaboradores | El correo y el celular no declaran `autocomplete`: hay que escribirlos completos cada vez. | H7 · WCAG 1.3.5 y 3.3.7 | 2 | Corregido (M4) |
| 8 | Todas las pantallas con encabezado fijo y barra inferior móvil | Al navegar con Tab, el elemento enfocado puede quedar debajo del encabezado o de la barra inferior. | H1 · WCAG 2.4.11 | 2 | Corregido (M5) |
| 9 | Toda la plataforma | No se puede ajustar el tamaño del texto, el espaciado ni el movimiento; el carrusel vuelve a moverse en cada visita. | H7 · ISO 9241-110 Personalización · WCAG 1.4.4, 2.2.2 | 2 | Corregido (M6) |
| 10 | Inicio público · Busca por tu facultad (641–1100 px y móvil de 640 px de alto) | La séptima tarjeta queda tapada por los controles del carrusel o fuera de la diapositiva. | H8 · WCAG 1.4.10 | 2 | Corregido (M7) |
| 11 | Todas las pantallas internas | La miga del encabezado solo decía «Rol / Página»: no se podía volver a un nivel anterior, las pantallas de detalle (vacante, ficha de empresa, postulante) no mostraban de dónde venían y en móvil y en las páginas públicas no había miga. | H3 · H6 · ISO 9241-110 Autoexplicación · WCAG 2.4.8 | 3 | Corregido (M8) |
| 12 | Empresa · Postulantes (ATS) | Marcar a alguien como «No seleccionado» solo pedía confirmar; el candidato no sabía por qué. El Anexo A.7 exige motivo obligatorio de un catálogo objetivo. | H9 · H1 · Anexo A.7 | 3 | Corregido (M9) |
| 13 | Empresa · Nueva vacante | Se podía publicar un empleo con remuneración menor al Salario Básico Unificado; el Anexo A.1 y la curaduría B.1 lo prohíben. | H5 · Anexo A.1 y B.1 | 3 | Corregido (M10) |
| 14 | Candidato · Mi perfil › Mis consentimientos | «Términos v1.0 · 15/11/2026 … aceptados el 05/11/2026»: la versión aceptada es posterior a la fecha de aceptación. | H2 · LOPDP (versión del consentimiento) | 2 | Corregido (M11) |
| 15 | Empresa · Ficha del postulante (móvil) | La etiqueta «Pasantía en Constructora Montecristi desde 05/11/2026» no parte línea y se corta a 360–375 px. | H8 · WCAG 1.4.10 | 2 | Corregido (M7) |
| 16 | Candidato · Confirmar postulación | No se pedía autorización para compartir la hoja de vida con la empresa; el Anexo A.6 la exige como casilla obligatoria. | H5 · LOPDP · Anexo A.6 | 3 | Corregido (M12) |
| 17 | Candidato · Mi área | «Confirma tu registro laboral» aparece dos veces (en «Requiere tu atención» y en «Tu trabajo») con botones distintos para la misma acción. | H4 · H8 | 1 | Pendiente (P1) |
| 18 | Menú lateral colapsado | Solo muestra iconos; la etiqueta aparece al pasar el cursor, pero no al tocar en pantallas táctiles. | H6 | 1 | Pendiente (P2) |

> Límite del método (Tema 4.1): estos hallazgos los registró un solo evaluador asistido por IA. Nielsen recomienda de 3 a 5 evaluadores independientes; el equipo debe repetir la inspección por separado, unir los hallazgos y promediar la severidad antes de entregar el informe 4.

## 4. Auditoría WCAG 2.2 clasificada por POUR

Método reducido de WCAG-EM (Tema 4.4): 20 pantallas de los tres roles (inicio, vacantes, empresas, entrar, registro; Mi área, postulaciones, perfil, hoja de vida; inicio, vacantes, postulantes, empresa y equipo de la empresa; tablero, empresas, moderación, usuarios y equipo del administrador), revisadas a 360, 375, 888, 1024 y 1280 px.

| Principio | Criterio | Nivel | v1.0 | v1.1 |
|---|---|---|---|---|
| Perceptible | 1.3.1 Información y relaciones (H1 por pantalla) | A | 19 de 20 pantallas | 20 de 20 |
| Perceptible | 1.3.5 Propósito de la entrada | AA | 2 formularios | Todos los campos de correo y celular |
| Perceptible | 1.4.3 Contraste mínimo | AA | 3 colores de fondo fallidos (2,30–3,82:1) en 13 de 20 pantallas | 0 |
| Perceptible | 1.4.4 / 1.4.12 Tamaño y espaciado del texto | AA | Solo con el zoom del navegador | Panel con 3 tamaños y espaciado ampliado |
| Perceptible | 1.4.10 Reajuste (360 px sin desplazamiento horizontal) | AA | Sin desplazamiento horizontal, pero con una etiqueta cortada y tarjetas de facultad tapadas | Cumple: nada se corta |
| Operable | 2.1.1 Teclado y 2.4.7 Foco visible | A / AA | Cumple (`:focus-visible` de 3 px) | Cumple + foco reforzado opcional |
| Operable | 2.2.2 Pausar, detener, ocultar | A | Botón de pausa del carrusel | + preferencia persistente «Reducir el movimiento» |
| Operable | 2.4.11 Foco no oculto (mínimo) | AA | Riesgo con encabezado fijo | `scroll-padding` superior e inferior |
| Operable | 2.4.8 Ubicación (AAA) y 2.4.5 Múltiples vías | AAA / AA | Menú y buscador; miga sin enlaces | Migas de pan navegables con `aria-current="page"` |
| Operable | 2.5.8 Tamaño del objetivo (mínimo) | AA | Botones de 15–20 px en 3 pantallas | 0 (los enlaces dentro de una oración están exceptuados) |
| Comprensible | 3.2.6 Ayuda coherente | A | Ayuda en el mismo lugar | Igual; las preferencias viven dentro de Ayuda |
| Comprensible | 3.3.1 / 3.3.2 Errores y etiquetas | A | Cumple: etiqueta visible y error en texto junto al campo | Cumple |
| Comprensible | 3.3.8 Autenticación accesible | AA | Cumple: se puede pegar la contraseña y mostrarla | Cumple |
| Robusto | 4.1.2 Nombre, función, valor | A | Todos los campos con etiqueta; botones de icono con `aria-label` | Cumple |
| Robusto | 4.1.3 Mensajes de estado | AA | Avisos con `role="status"` y `aria-live` | Cumple |

**Pendiente del equipo:** ejecutar **Lighthouse** (Chrome DevTools → Lighthouse → Accesibilidad) o **WAVE** sobre la URL de GitHub Pages y pegar la captura con el puntaje (la rúbrica pide 90 o más). Esta auditoría se hizo con un script de revisión propio y revisión manual; no reemplaza esa captura.

Ejemplo de hallazgo con la fórmula del curso: *En «Busca por tu facultad», la tarjeta «Facultad de Ciencias de la Salud» tiene texto blanco sobre #2CBAD9 con contraste 2,30:1 (1.4.3, AA). Personas con baja visión o que usan el celular al sol no pueden leerla. Se oscureció el cian a #1B7E94 (4,71:1) manteniendo el tono del manual institucional.*

## 5. Plan de mejoras priorizado

| Prioridad | Mejora | Esfuerzo | Estado | Evidencia antes/después |
|---|---|---|---|---|
| 1 | M1 · Variantes accesibles de los colores de apoyo | Bajo | Implementada | `docs/evidencias/M1-M7_facultades_antes.jpg` y `_despues.jpg` |
| 2 | M3 · Objetivos de 24 × 24 px mínimo | Bajo | Implementada | Mi perfil › Experiencia: botones de 15 px → 24 px |
| 3 | M6 · Panel de accesibilidad y preferencias | Medio | Implementada | Ayuda › Accesibilidad y preferencias |
| 4 | M7 · Tarjetas de facultad sin solapamiento | Bajo | Implementada | Mismas capturas (900 × 700): la séptima tarjeta ya no queda cortada |
| 5 | M2 · H1 en el inicio público | Bajo | Implementada | Árbol de encabezados antes/después |
| 6 | M4 · `autocomplete` en correo y celular | Bajo | Implementada | Atributo en el inspector |
| 7 | M5 · Foco no oculto bajo el encabezado fijo | Bajo | Implementada | Tabular hasta el final de una lista larga |
| 8 | M8 · Migas de pan navegables | Medio | Implementada | Encabezado: «Tablero › Empresas › ManabíTech › Desarrollador/a frontend junior»; móvil: «Inicio › Postulantes › Ana Lucía Mendoza Vera» |
| 9 | M9 · Motivo obligatorio al descartar | Bajo | Implementada | Postulantes › estado «No seleccionado» |
| 10 | M10 · Remuneración mínima ≥ SBU en empleos | Bajo | Implementada | Nueva vacante › tipo Empleo con 300.00 |
| 11 | M11 · Fecha de versión legal coherente | Bajo | Implementada | Mi perfil › Mis consentimientos |
| 12 | M12 · Consentimiento obligatorio al postular | Bajo | Implementada | Vacante › Postular sin marcar la casilla |
| 13 | P1 · Unificar «Confirma tu registro laboral» en Mi área | Bajo | Propuesta | — |
| 14 | P2 · Etiquetas visibles en el menú lateral colapsado en pantallas táctiles | Medio | Propuesta | — |
| 15 | Validar las mejoras con 3 o más usuarios (Tema 4.2: tareas, tiempo, errores y SUS) | Medio | Propuesta | Informe 5 |

## 6. Cómo demostrarlo en la sustentación

1. Abrir el inicio y pasar al carrusel de facultades: los siete colores ahora cumplen 4,5:1.
2. Entrar como candidata (`ana.mendoza@correo.ejemplo.ec`) → Mi perfil: los botones de editar y eliminar tienen tamaño táctil.
3. Ayuda (icono «?») → *Accesibilidad y preferencias*: cambiar a «Grande», activar «Subrayar los enlaces» y «Reducir el movimiento»; recargar y mostrar que se mantiene.
4. Navegar con Tab: el foco siempre queda visible y no lo tapa el encabezado.
5. Como administrador: Empresas → ManabíTech → una vacante. La miga muestra el recorrido; tocar «ManabíTech» vuelve a la ficha. En el celular la miga aparece arriba del contenido.
6. Como empresa: Nueva vacante de tipo Empleo con 300.00 → mensaje del SBU; Postulantes → «No seleccionado» exige motivo, y el candidato lo ve en Mis postulaciones.

## Referencias

- ISO 9241-11:2018, ISO 9241-110:2020 e ISO 9241-210:2019. International Organization for Standardization.
- W3C (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/
- Nielsen, J. (1994). *Usability Engineering*. Morgan Kaufmann.
- Revilla, O. y Carreras, O. (2024). *Accesibilidad Web. WCAG 2.2 de forma sencilla*.
- Tidwell, J., Brewer, C. y Valencia, A. (2020). *Designing Interfaces* (3.ª ed.). O'Reilly.
- González López, O. (2026). Material de clase IS-701 Diseño Centrado en el Usuario, temas 1.1–4.4. ULEAM.

*Declaración de IA: la auditoría y las mejoras v1.1 se prepararon con Claude (Anthropic); el equipo debe revisarlas, probarlas y poder explicarlas.*
