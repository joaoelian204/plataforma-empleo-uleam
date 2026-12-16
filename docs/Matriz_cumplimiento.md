# Empleo ULEAM · Matriz de cumplimiento (rúbrica y Modelo de Gestión)

Revisión de la versión v1.1 contra la *Rúbrica de evaluación – Proyecto final IS-701* y el *Modelo de Gestión – Plataforma Integral de Empleo y Centro de Negocios ULEAM* (noviembre de 2026, borrador), capítulos 1.2, 8, 10 y Anexo A. Cada punto marcado ✅ se probó en el prototipo el 15/12/2026.

Leyenda: ✅ cumple · 🟡 parcial (con justificación) · ❌ falta · 👥 lo debe completar el equipo.

## 1. De qué trata la aplicación (coherencia con el Modelo)

| Lo que dice el Modelo | Cómo lo refleja el prototipo | Estado |
|---|---|---|
| Ecosistema digital que conecta estudiantes, graduados y empresas con oportunidades de empleo (1.1) | Inicio público con vacantes, empresas verificadas y registro por tipo de cuenta | ✅ |
| Implementación por etapas; la Etapa 1 es el *núcleo de empleo*: registro de empresas y candidatos, perfiles, vacantes, postulaciones, ATS básico y administración (1.2) | Ese es exactamente el alcance de la rúbrica y del prototipo | ✅ |
| Servicios básicos gratuitos para estudiantes y graduados (Bloque 1) | «Gratis para estudiantes y graduados ULEAM» en el registro y en preguntas frecuentes | ✅ |
| Verificación de empresas en máximo 48 horas laborables (SOP, fase 4) | Estado de la empresa con fecha límite; el administrador ve plazos vencidos y por vencer | ✅ |
| Curaduría de ofertas antes de publicar (SOP, fase 5; lista B.1) | Moderación de vacantes con motivo obligatorio al rechazar; ahora también la regla del SBU | ✅ |
| Hoja de vida normalizada por competencias con certificados (SOP, fase 7; 10.2) | Perfil por competencias con evidencia y nivel, certificados y PDF estandarizado | ✅ |
| Postulación con un clic (fase 8) y ATS con filtros, entrevistas y avances (fase 9) | Postular desde la vacante; ATS con filtros, agenda de entrevistas e historial | ✅ |
| Registro de contratación con fecha, tipo y constancia (fase 10; A.8) | «Registrar contratación», confirmación del candidato y constancia en PDF | ✅ |
| Reportes por carrera (fase 11, Etapa 2) | Tablero del administrador con postulaciones por carrera | ✅ (funcionalidad adicional) |
| IA responsable: ayuda, no decide; explica criterios; sin atributos protegidos; revisión humana (10.5) | Coincidencia asistida con criterios 70/20/10, desactivable, «no decide», sin atributos protegidos | ✅ |
| Trazabilidad: cada acción deja registro con usuario, fecha y hora (10.2) | Historial de empresas, vacantes y postulaciones con autor | ✅ |

## 2. Rúbrica · Alcance mínimo (sección 2)

| Requisito | Evidencia en el prototipo (cuenta de prueba) | Estado |
|---|---|---|
| F1 · Crear cuenta por tipo, verificar correo (simulado), iniciar y cerrar sesión | Crear cuenta → 4 pasos (tipo, datos, consentimientos, código de 6 dígitos en bandeja simulada) | ✅ |
| F1 · Aceptar términos y política de privacidad | Paso 3: casillas **no marcadas** con versión v1.0 · 01/09/2026 | ✅ |
| F2 · Registrar empresa con datos y documentos | Registrar empresa (datos + PDF de RUC y nombramiento + logo) | ✅ |
| F2 · Estados Pendiente / Aprobada / Rechazada | `talento@pacificofoods.ejemplo.ec` (pendiente); admin aprueba o rechaza con motivo | ✅ |
| F2 · No publica vacantes hasta estar Aprobada | Empresa pendiente → «Tu empresa debe estar Aprobada para publicar vacantes» | ✅ |
| F3 · Perfil por competencias, certificados y hoja de vida PDF | `ana.mendoza@…` → Mi perfil (100 %) → Ver hoja de vida → Descargar PDF | ✅ |
| F4 · Empresa publica; candidato busca, filtra y postula | `rrhh@manabitech…` → Nueva vacante; candidato → Vacantes con filtros → Postular | ✅ |
| F4 · Empresa gestiona estados (ATS básico) | Postulantes: Recibida → En revisión → Entrevista → Oferta → Contratado / No seleccionado | ✅ |
| F4 · Administrador modera y consulta tablero de indicadores | `admin@uleam…` → Moderación de vacantes y Tablero | ✅ |
| Funcionalidad adicional (mínimo una) | Emparejamiento asistido (10.5), directorio de empresas y reportes por carrera | ✅ |
| ≥ 8 reglas de validación del Anexo A.1 con mensaje junto al campo | 10 de 10 implementadas. Probadas en vivo: cédula (módulo 10 y provincia), RUC, correo en minúsculas, celular 09, contraseña ≥ 10 con 4 tipos, fechas dd/mm/aaaa, montos (y SBU), URL https y casillas no premarcadas. Archivos (PDF 5 MB, imagen 2 MB): revisado en el código | ✅ |
| Solo datos ficticios | Dominios `ejemplo.ec`; nota «Datos 100 % ficticios» en el pie | ✅ |

## 3. Rúbrica · Repositorio, README y entregables (secciones 3 y 4)

| Requisito | Estado | Qué hacer |
|---|---|---|
| Repositorio público y URL HTTPS que abra sin instalar nada | 👥 | Subir la carpeta `mejorado/empleo-uleam/` y activar GitHub Pages |
| README: nombre, descripción, credenciales, tecnologías, trazabilidad, ejecución local | ✅ | — |
| README: **enlace del prototipo desplegado** | ❌ 👥 | Sigue `https://USUARIO.github.io/REPOSITORIO/` |
| README: **integrantes** | ❌ 👥 | Faltan apellidos de David y Adrián y la columna «Parte a cargo». La rúbrica dice «grupo de 8» y el README lista 7: confirmar |
| README: **declaración de uso de IA** completa | ❌ 👥 | Dice «(Completar con el detalle de cómo lo usó cada integrante)»; incluir también estas mejoras v1.1 |
| Estructura `/docs` y `/docs/evidencias` | 🟡 | Ya existen con el informe, esta matriz y 2 capturas |
| Commits propios de cada integrante, mensajes descriptivos | 👥 | Seguir `REPARTO.md` |
| Tag `v1.0` antes de las 10:00 del 16/12/2026 | 👥 | `git tag v1.0 && git push origin v1.0` |
| Entregable 2 · Investigación (2 personas, journey map, escenarios, requisitos priorizados) | 👥 | PDF en `/docs`; sustentar con entrevistas o encuesta a 5 o más usuarios (criterio 3) y el ciclo ISO 9241-210 |
| Entregable 3 · Diseño de interacción (mapa del sitio, flujos, wireframes) | 👥 | PDF o enlace de Figma en `/docs` |
| Entregable 4 · Evaluación heurística (≥ 10 hallazgos con severidad) | 🟡 | Base: 18 hallazgos en `Informe_auditoria_y_mejoras.md`; repetir con 3–5 evaluadores y pasar a PDF |
| Entregable 5 · Pruebas con usuarios (≥ 3 usuarios, 3 tareas, consentimiento, éxito, tiempo, errores, SUS) | ❌ 👥 | Hay que hacerlas con personas reales |
| Entregable 6 · Auditoría de accesibilidad (Lighthouse o WAVE con captura, 3 criterios manuales, POUR) | 🟡 | Revisión manual y POUR hechas; falta la **captura de Lighthouse o WAVE** sobre la URL pública (meta ≥ 90) |
| Entregable 7 · Plan de mejoras (≥ 5, ≥ 3 implementadas con antes/después) | ✅ | 12 implementadas; capturas en `docs/evidencias/` |
| Entregable 8 · Sustentación de 15 min sobre la URL pública | 👥 | Guion sugerido en la sección 6 del informe |

## 4. Modelo de Gestión · Anexo A (especificación por pantalla), alcance de la Etapa 1

| Sección | Requisito | Estado | Nota |
|---|---|---|---|
| A.1 | Montos: en relación de dependencia, no menor al SBU (parámetro administrable) | ✅ | Nuevo en v1.1: `SBU=482` en `js/nucleo.js` (confirmar el valor vigente) |
| A.1 | Consentimientos: casillas no premarcadas con versión y fecha | ✅ | La versión legal ya no es posterior a las fechas de aceptación (v1.1) |
| A.2 | Tipos de usuario: candidato, empresa, profesional independiente, emprendedor | 🟡 | Los dos últimos son de la Etapa 3 (Freelance y vitrina), fuera del alcance de la rúbrica |
| A.2 | Verificación anti-robots | 🟡 | No se simula: un desafío cognitivo contradice WCAG 3.3.8 (autenticación accesible). En producción, usar una verificación no cognitiva |
| A.2 | Doble factor para administradores y reclutadores | ❌ | Recomendación para producción; mencionarlo si lo preguntan |
| A.3 | Empresa: RUC, razón social, sector, tamaño, dirección, representante y documentos PDF | ✅ | |
| A.4.1 | Datos personales: fecha de nacimiento (≥ 18 años para empleo), nacionalidad, género | 🟡 | No se piden; el registro solo pide lo esencial (ISO 9241-110, adecuación a la tarea). Mejora posible |
| A.4.4 | Competencias técnicas con nivel; mínimo 3 | ✅ | El perfil exige «3 competencias o más» para completarse |
| A.4.5 | Autorizaciones: datos, IA, alertas, contacto de empresas | ✅ | IA desactivable, alertas por correo opcionales, permiso de banco de talento revocable |
| A.4.5 | «Perfil visible para empresas», desmarcado por defecto | 🟡 | El perfil solo lo ven las empresas a las que la persona postula o a las que dio permiso |
| A.5 | Vacante: tipo, título, plazas, descripción, carreras, competencias, modalidad, remuneración, cierre | ✅ | Cierre de hasta 90 días (el Modelo propone 60 «por ejemplo», configurable) |
| A.5 | Estados: Borrador → En revisión → Observada → Publicada → Pausada → Cerrada / Vencida | 🟡 | El prototipo usa Por aprobar → En revisión → Publicada / Rechazada (con motivo) → Cerrada |
| A.6 | Vacante publicada y vigente; hoja de vida generada; carta opcional | ✅ | |
| A.6 | Confirmación de datos y consentimiento para compartir con la empresa (obligatorio) | ✅ | Nuevo en v1.1 |
| A.6 | Control de duplicados | ✅ | Tras postular ya no aparece «Postular» |
| A.6 | Perfil mínimo para postular (el Modelo propone 80 %, «por ejemplo») | 🟡 | El prototipo usa 60 %; decisión documentada en la ayuda |
| A.7 | Estados del ATS con bitácora | 🟡 | Recibida, En revisión, Entrevista, Oferta, Contratado, No seleccionado, Retirada; faltan «Preseleccionada» y «Evaluación» como estados separados |
| A.7 | Motivo de descarte obligatorio de un catálogo y comunicado al candidato | ✅ | Nuevo en v1.1 |
| A.7 | Entrevista con fecha, hora, modalidad y lugar o enlace; sin fechas pasadas | ✅ | |
| A.8 | Contratación confirmada por el candidato y constancia | ✅ | |
| A.17 | Revisión de empresa: aprobar o rechazar con motivo, plazo de 48 h | ✅ | |
| A.18 | Mensajes de error claros que indican la corrección | ✅ | |
| A.18 | Guardado parcial con porcentaje de avance | ✅ | «Perfil completo · 7 de 7 secciones» |
| A.18 | Accesibilidad: etiquetas, orden de tabulación, contraste, lector de pantalla | ✅ | Ver auditoría WCAG 2.2 del informe |

## 5. Estándares del curso aplicados a la navegación (migas de pan)

| Estándar | Cómo se cumple |
|---|---|
| Patrón *breadcrumbs* (clase 7: «muestra la ruta de navegación jerárquica y permite volver a niveles superiores») | `Tablero › Empresas › ManabíTech › Desarrollador/a frontend junior`; cada nivel anterior es un botón |
| H3 Control y libertad · H6 Reconocimiento antes que recuerdo | Se vuelve a cualquier nivel sin recordar el camino; la pantalla anterior conserva filtros y posición |
| ISO 9241-110 · Autoexplicación | La persona siempre ve dónde está y cómo llegó |
| WCAG 2.4.8 Ubicación · 1.3.1 · 4.1.2 | `<nav aria-label="Migas de pan">` con lista ordenada y `aria-current="page"` en el nivel actual |
| WCAG 2.5.8 · 1.4.10 | Botones de 28 px de alto; los nombres largos se recortan con «…» y el nombre completo queda en el título; sin desplazamiento horizontal a 360 px |
| Clase 8 · *mobile-first* | En escritorio, en el encabezado fijo (visible al desplazarse); en móvil y en las páginas públicas, arriba del contenido |

## 6. Pendientes antes de las 10:00 del 16/12/2026

1. Subir `mejorado/empleo-uleam/` al repositorio (cada integrante su parte, según `REPARTO.md`) y activar GitHub Pages.
2. Completar en el README el enlace, los integrantes y la declaración de IA.
3. Ejecutar Lighthouse o WAVE sobre la URL pública y guardar la captura en `docs/evidencias/`.
4. Pasar a PDF los informes 2 a 7 y subirlos a `/docs`.
5. Probar la URL desde otro equipo y desde el celular, sin sesión iniciada.
6. Crear y subir el tag `v1.0`.
