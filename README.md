# Empleo ULEAM — Prototipo funcional

<p align="center">
  <a href="https://joaoelian204.github.io/plataforma-empleo-uleam/"><img src="docs/demo.gif" width="100%" alt="Recorrido por Empleo ULEAM: inicio, vacantes, área del candidato, hoja de vida, empresa, postulantes y tablero de administración" /></a>
</p>

<p align="center">
  <a href="https://joaoelian204.github.io/plataforma-empleo-uleam/"><img src="https://img.shields.io/badge/Ver_el_prototipo-004499?style=for-the-badge" alt="Ver el prototipo" /></a>
</p>

**Plataforma Integral de Empleo y Centro de Negocios ULEAM** · Etapa 1: núcleo de empleo
Proyecto final de IS-701 Diseño Centrado en el Usuario · 7.º nivel, paralelo A · Período 2026-2
Docente: A.S. Oscar González López, Mg.

Prototipo web funcional con tres roles (candidato, empresa y administrador) que cubre los cuatro flujos obligatorios del Modelo de Gestión y una funcionalidad adicional (emparejamiento asistido por competencias). Toda la información es **ficticia** y se guarda en el `localStorage` del navegador.

## Enlace del prototipo desplegado

🔗 https://joaoelian204.github.io/plataforma-empleo-uleam/

## Integrantes
| 1 | Joao Elian Moreira Palma 

| 2 | David Javier Jaramillo Intriago 

| 3 | Kevin Jhoan Calderón Santana 

| 4 | Steven Ernesto Magallanes Loor 

| 5 | Carlos Adrian Valencia Mendoza 

| 6 | Kelly Dayana Canchingre Quevedo 

| 7 | Jeremy Gabriel Pérez Castro 

## Capturas

| Candidato | Empresa | Administración |
|---|---|---|
| ![Área del candidato](docs/evidencias/capturas/05_candidato_mi_area.jpg) | ![Inicio de la empresa](docs/evidencias/capturas/09_empresa_inicio.jpg) | ![Tablero de administración](docs/evidencias/capturas/14_admin_tablero.jpg) |
| ![Hoja de vida](docs/evidencias/capturas/08_candidato_hoja_de_vida.jpg) | ![Postulantes](docs/evidencias/capturas/10_empresa_postulantes_ats.jpg) | ![Moderación de vacantes](docs/evidencias/capturas/16_admin_moderacion_vacantes.jpg) |

## Usuarios y contraseñas de prueba

| Rol | Correo | Contraseña | Estado |
|---|---|---|---|
| Candidato (estudiante) | ana.mendoza@correo.ejemplo.ec | Candidato#2026 | Perfil completo, con postulaciones |
| Candidato (graduado) | luis.cedeno@correo.ejemplo.ec | Candidato#2026 | Tiene una oferta |
| Otros candidatos de prueba | carla.zambrano@, jorge.vera@, sofia.loor@, kevin.mero@, valeria.ponce@ (dominio correo.ejemplo.ec) | Candidato#2026 | Postulaciones en distintos estados |
| Empresa aprobada (representante) | rrhh@manabitech.ejemplo.ec | Empresa#2026 | Publica, gestiona el ATS, aprueba las vacantes de su equipo y administra el Equipo |
| Colaborador de empresa | andres.palma@manabitech.ejemplo.ec | Empresa#2026 | Crea vacantes (pasan por el representante), revisa postulantes y entrevista |
| Empresa pendiente | talento@pacificofoods.ejemplo.ec | Empresa#2026 | No puede publicar hasta ser aprobada |
| Administrador principal | admin@uleam.ejemplo.ec | Admin#2026! | Modera empresas y vacantes, verifica colaboradores y gestiona el equipo administrador |
| Moderador ULEAM | carlos.zambrano@uleam.ejemplo.ec | Admin#2026! | Solo verifica empresas/colaboradores y modera vacantes |

Cuenta por activar (para probar la activación): `mariajose.cevallos@manabitech.ejemplo.ec`. Primero verifícala como administrador (Empresas › Colaboradores por verificar) y luego usa **Iniciar sesión › Actívala aquí**.

En la pantalla **Entrar** hay botones para completar estas cuentas con un toque. Con `?sustentacion=1` en la dirección aparece **Ayuda → Restaurar datos iniciales**, que devuelve la plataforma a su estado original. La candidata `ana.mendoza@…` ya tiene perfil completo con foto; una cuenta nueva de candidato entra directo al asistente «Crear mi perfil».

## Tecnologías

- HTML5, CSS3 y JavaScript sin frameworks (un solo archivo `index.html`).
- [jsPDF](https://github.com/parallax/jsPDF) incluido en `js/vendor/` para generar la hoja de vida en PDF sin conexión.
- Persistencia simulada con `localStorage` (sin servidor ni claves privadas).
- Navegación: barra lateral (sidebar) contraíble en escritorio y barra inferior en móvil.
- Identidad: isotipo oficial de la ULEAM (aplicado como máscara para usarlo en azul o blanco) y pieza gráfica institucional en el inicio de sesión.
- Tipografía institucional ULEAM: Montserrat Regular (400) y SemiBold (600), incluida en la carpeta `fonts/` (funciona sin conexión).
- Despliegue: GitHub Pages (HTTPS).
- Paleta del manual de gráfica institucional ULEAM: azules #004499, #005689, #0059A8 y #46A4FF (80 %); colores de apoyo (20 %) usados con significado fijo: naranja #E94B26 (en revisión / plazos), verde #2B9A42 (aprobado / oferta), cian #2CBAD9 (pasantías), morado #643053 (prácticas), índigo #374696 (entrevista), vino #A42236 (rechazado / no seleccionado) y azul #005588 (empleo).

## Tabla de trazabilidad

| Flujo / función | Pantallas del prototipo | Referencia en el Modelo de Gestión |
|---|---|---|
| **F1. Registro y acceso** | Inicio público, Crear cuenta (4 pasos: tipo, datos, consentimientos, verificar correo), Bandeja simulada, Entrar, Cerrar sesión | Anexo A.2 · Módulo Usuarios, roles y permisos |
| **F2. Registro de empresa y verificación** | Registrar empresa (datos + documentos), Inicio de empresa con estado Pendiente/Aprobada/Rechazada, Empresas (admin) y Ficha de empresa con lista de verificación, documentos, contacto, vacantes, historial y notas internas | Anexo A.3 · Fase 4 del SOP (verificación en máximo 48 horas laborables) |
| **F3. Perfil del candidato y hoja de vida** | Mi área (avance del perfil, empleabilidad, quién vio tu perfil, ofertas sugeridas), Mi perfil (datos, formación, resumen, competencias, experiencia, idiomas, certificados, preferencias), Mi hoja de vida → Descargar PDF | Módulo Perfiles de candidatos · Sección 10.2 |
| **F4. Vacantes, postulación y seguimiento** | Nueva vacante, Mis vacantes, Vacantes en pantalla dividida (lista con búsqueda y filtros + detalle de la vacante seleccionada), Postular, Mis postulaciones (seguimiento), ATS por vacante y sección Postulantes (todas las vacantes) con filtros por vacante, carrera, perfil, afinidad mínima, competencia, disponibilidad, búsqueda y orden; Ficha del postulante (afinidad, competencias, historial y acciones), Moderación de vacantes, Tablero de indicadores | Módulos Vacantes y pasantías, Postulaciones y ATS, Administración y reportes · Sección 10.3 |
| **Directorio y búsqueda por empresa** | Empresas (buscador por nombre, sector o ciudad; filtro por sector), filtro “Empresa” en Vacantes | Módulo Vacantes y pasantías |
| **Agenda de entrevistas** | La empresa invita con fecha (lunes a viernes, hasta 60 días), hora (08:00–17:30), duración y modalidad (presencial con dirección o virtual con enlace https). El candidato acepta, propone otro horario con motivo o rechaza con motivo (la postulación queda como «Declinó la entrevista»). La empresa acepta la propuesta, reprograma o cancela (vuelve a «En revisión»). Cada paso notifica a la otra parte y queda en el historial; «Próximas entrevistas» en el inicio de la empresa; descarga .ics para el calendario | F4 · Seguimiento de postulaciones · Heurísticas 1, 3 y 5 |
| **Guardar y ocultar vacantes** | Marcador para guardar vacantes (Vacantes › Mostrar › Guardadas y tarjeta en Mi área) y «No me interesa» para ocultarlas, con Deshacer y opción de volver a mostrarlas desde «Ocultas» | F4 · Heurísticas 3 (control y libertad) y 7 (flexibilidad) |
| **Filtros del administrador** | Panel lateral de filtros en Usuarios (búsqueda por nombre, correo, cédula o empresa; perfil académico, carrera y avance del perfil para candidatos; estado de la empresa; correo verificado; fecha de registro; orden), Empresas (plazo de verificación vencido / menos de 24 h / a tiempo, sector, ciudad, orden) y Moderación de vacantes (empresa, tipo, modalidad, ciudad, orden) | Rol admin · Heurísticas 6 y 7 |
| **Mis postulaciones en lista + detalle** | Filas compactas con mini barra de etapas y aviso de entrevista; detalle con etapas, entrevista como evento de la etapa y diferencia entre rechazar entrevista y retirar postulación | F4 · Heurísticas 1, 4 y 8 |
| **Tablero operativo del administrador** | Pendientes, alertas que requieren intervención (plazos vencidos, vacantes por moderar, sin postulantes, postulaciones estancadas) y flujo de postulaciones por etapa | Rol admin · Heurísticas 1 y 8 |
| **Competencias con evidencia** | Cada competencia se clasifica como técnica o transversal y puede tener evidencia (proyecto, experiencia, certificación o formación); se muestra en el perfil, la ficha del candidato y la hoja de vida PDF | F3 · Heurísticas 2 y 6 |
| **Directorio de empresas en lista + panel** | Filas de empresas verificadas y panel con datos y vacantes abiertas | Público · Heurística 8 |
| **Funcionalidad adicional: emparejamiento asistido** | Porcentaje de afinidad en vacantes y en el ATS, explicación de criterios, opción para desactivarlo | Etapas 2–4 · Controles de IA responsable, sección 10.5 |
| **Reportes por carrera** | Tablero del administrador: postulaciones por carrera, por estado y vacantes por tipo | Módulo Administración y reportes |

### Reglas de negocio del Modelo que respeta el prototipo

- La empresa **no puede publicar vacantes** hasta estar **Aprobada**; el botón aparece desactivado con la explicación.
- El estado de la empresa muestra la fecha límite de verificación (48 horas laborables).
- Los servicios básicos son **gratuitos** para estudiantes y graduados.
- Las vacantes pasan por moderación antes de publicarse.
- Al rechazar una empresa o vacante, el motivo es obligatorio y queda visible para quien lo debe corregir.
- El administrador solo puede aprobar una empresa cuando la lista de verificación está completa (RUC válido, documentos adjuntos, correo verificado y tres revisiones manuales).
- Si se revoca la aprobación de una empresa, sus vacantes publicadas se retiran.
- En una vacante de **empleo**, la remuneración mínima no puede ser menor al Salario Básico Unificado (parámetro `SBU` en `js/nucleo.js`, USD 482 en 2026); pasantías y prácticas admiten 0.00 (Anexo A.1 y lista de curaduría B.1).
- Al marcar a un postulante como **No seleccionado**, la empresa elige un motivo objetivo de un catálogo (sin atributos protegidos); queda en el historial y se informa al candidato (Anexo A.7).

### Reglas de validación implementadas (Anexo A.1) — 10 de 10

| Regla | Dónde se aplica |
|---|---|
| Cédula: 10 dígitos, provincia válida y dígito verificador módulo 10 | Crear cuenta |
| RUC: 13 dígitos, provincia, tercer dígito y dígito verificador (módulo 11 en sociedades privadas y públicas, cédula en personas naturales) | Registrar empresa |
| Correo: formato, minúsculas, máximo 120 caracteres | Crear cuenta, Entrar |
| Celular: 10 dígitos empezando con 09 | Crear cuenta, Datos personales, Empresa |
| Contraseña: mínimo 10 caracteres con mayúscula, minúscula, número y símbolo (lista de requisitos en vivo) | Crear cuenta |
| Fechas dd/mm/aaaa y coherencia inicio-fin; fecha de cierre posterior a hoy y como máximo en 90 días | Formación, Experiencia, Nueva vacante |
| Montos positivos con 2 decimales, máximo ≥ mínimo y, en empleos, mínimo ≥ SBU | Remuneración de la vacante, Aspiración salarial |
| Archivos: PDF máximo 5 MB; imágenes JPG o PNG máximo 2 MB | Certificados, Documentos y logotipo de la empresa |
| URL que empieza con https:// | Sitio web de la empresa, Portafolio |
| Consentimientos con casillas no premarcadas y versión del texto | Crear cuenta, Declaración de veracidad de la empresa |

Todos los mensajes de error están en español, aparecen junto al campo e indican cómo corregir.

## Modo de evaluación (sustentación)

La plataforma se ve como un servicio real. Para la sustentación, abre la URL con **`?sustentacion=1`** al final (por ejemplo `https://joaoelian204.github.io/plataforma-empleo-uleam/?sustentacion=1`): en **Ayuda** aparecen «Mostrar criterios de evaluación» (etiquetas H1–H10 de las heurísticas de Nielsen sobre la interfaz) y «Restaurar datos iniciales».

## Mejoras de usabilidad, accesibilidad y fidelidad al Modelo (v1.1)

Derivadas de la auditoría WCAG 2.2, de los principios de ISO 9241-110:2020 y de la revisión contra el Anexo A del Modelo de Gestión. La mayoría está en `css/accesibilidad.css` y `js/accesibilidad.js` (se cargan después de los archivos originales). Además cambian: tres colores en los archivos existentes, la miga del encabezado (`js/ui.js`), el SBU y los motivos de descarte (`js/nucleo.js`, `js/validaciones.js`, `js/empresa.js`, `js/app.js`, `js/candidato.js`) y la fecha de la versión legal. El detalle está en `docs/Informe_auditoria_y_mejoras.md` y la verificación punto por punto en `docs/Matriz_cumplimiento.md`.

| # | Mejora | Antes | Después | Criterio |
|---|---|---|---|---|
| M1 | Colores de apoyo con texto blanco: naranja `#E94B26→#D83B16`, verde `#2B9A42→#258639`, cian `#2CBAD9→#1B7E94` | 2,30–3,82:1 en tarjetas de facultad, contadores, avatares y botón «Aprobar» | 4,61–4,71:1 | WCAG 1.4.3 (AA) · H4 |
| M2 | Título principal en el inicio público | La portada no tenía H1 | H1 descriptivo para lectores de pantalla | WCAG 1.3.1 y 2.4.6 |
| M3 | Tamaño mínimo de los controles | Botones de editar/eliminar del perfil de 15–19 px de ancho; enlaces de las tablas del administrador de 19–20 px de alto | Todos ≥ 24 × 24 px | WCAG 2.5.8 (AA, nuevo en 2.2) |
| M4 | `autocomplete` en todos los campos de correo y celular | Solo en 2 formularios | En todos (salvo los que crean cuentas de terceros) | WCAG 1.3.5 y 3.3.7 · ISO adecuación a la tarea |
| M5 | Margen de desplazamiento bajo el encabezado fijo y la barra inferior móvil | El foco podía quedar tapado al tabular | El elemento enfocado queda visible | WCAG 2.4.11 (AA, nuevo en 2.2) |
| M6 | Panel **Ayuda → Accesibilidad y preferencias**: tamaño del texto (normal, grande, muy grande), más espacio entre líneas, subrayar enlaces, foco reforzado y reducir el movimiento (detiene el carrusel). Se guarda en el navegador y respeta `prefers-reduced-motion` | No existía | Disponible en todas las pantallas, en el mismo lugar | ISO 9241-110 Personalización · WCAG 1.4.4, 1.4.12, 2.2.2, 3.2.6 · H7 |
| M7 | Reajuste en pantallas pequeñas | Tarjetas de facultad tapadas por los controles del carrusel (641–1100 px y móvil) y etiquetas largas cortadas a 360 px | Todo el contenido visible y sin cortes | WCAG 1.4.10 · H8 |
| M8 | **Migas de pan** navegables: `Tablero › Empresas › ManabíTech › Desarrollador/a frontend junior`. En escritorio van en el encabezado fijo; en móvil y en las páginas públicas, arriba del contenido. Cada nivel anterior se puede tocar y vuelve a esa pantalla con sus filtros | Solo «Rol / Página», sin enlaces, sin jerarquía y oculta en móvil | En las 3 vistas de rol, en móvil y en las páginas públicas | Patrón *breadcrumbs* (clase 7) · H3 · H6 · ISO 9241-110 Autoexplicación · WCAG 2.4.8 |
| M9 | Motivo obligatorio al marcar «No seleccionado» | Solo se pedía confirmar | Catálogo de motivos objetivos; el candidato ve el motivo | Anexo A.7 · H9 · IA y selección sin discriminación (10.5) |
| M10 | Remuneración mínima ≥ SBU en vacantes de empleo | Se aceptaba cualquier monto positivo | Mensaje junto al campo: «En un empleo la remuneración mínima no puede ser menor al Salario Básico Unificado…» | Anexo A.1, A.5 y B.1 · H5 |
| M11 | Fecha de la versión de términos y privacidad | Decía v1.0 · 15/11/2026, pero los usuarios de prueba la habían aceptado antes (desde el 26/09/2026) | v1.0 · 01/09/2026, coherente con todas las fechas de aceptación | LOPDP · Anexo A.1 (versión del consentimiento) |
| M12 | Consentimiento al postular | Solo un aviso: «Se adjuntará tu hoja de vida» | Casilla obligatoria y no premarcada para confirmar los datos y autorizar que la empresa vea la hoja de vida; se guarda la fecha y la versión | Anexo A.6 · LOPDP · Rúbrica criterio 9 |
| M13 | Portada y versión móvil (`css/mejoras.css`) | «Busca por tu facultad» sobre fondo plano con tarjetas de color; en el celular las tarjetas de «¿Qué necesitas?» se recortaban, la foto del inicio de sesión empujaba el formulario fuera de la pantalla y las firmas del certificado se salían del marco | Fondo con franjas institucionales; tarjetas blancas con el color de cada facultad, icono y número de vacantes; tarjetas de «¿Qué necesitas?» con beneficios y dos acciones; carrusel que crece con su contenido en el celular; inicio de sesión completo en pantalla | H8 · WCAG 1.4.10 · 1.4.3 |
| M14 | **Perfil obligatorio del candidato** (`js/perfil.js`): asistente «Crear mi perfil» en 8 pasos (foto, contacto, formación, resumen, competencias, experiencia, idiomas). Se puede empezar **subiendo el CV en PDF o Word**: se leen el resumen, el celular, las competencias del catálogo y los idiomas | El perfil se llenaba sección por sección y la foto era opcional | Sin foto o con menos del 60 % del perfil no se puede postular; quien entra sin perfil va directo al asistente (puede dejarlo para después) | Anexo A.4 y A.6 · H1 · H6 · ISO 9241-110 Adecuación a la tarea |
| M15 | **Descarga del CV** en **PDF** y en **Word (.docx)** desde Mi perfil, Hoja de vida y el final del asistente | Solo existía el PDF con diseño | Formato compatible con sistemas ATS: una columna, texto seleccionable, sin imágenes ni tablas y con secciones estándar (Perfil profesional, Experiencia, Formación, Competencias, Idiomas, Certificados) | SOP fase 7 · 10.2 Creación automatizada de CV |
| M16 | **Mensajes entre la empresa y el candidato** en cada postulación (ficha del postulante y Mis postulaciones). La invitación a entrevista aparece dentro de la conversación y cada mensaje genera un aviso | La comunicación era solo por notificaciones de cambio de estado | Conversación con historial por postulación | SOP fase 9 · H1 Visibilidad del estado |
| M17 | Apariencia de plataforma real | Pie «Prototipo académico · IS-701…», título «Prototipo», textos «(simulada)» y la sección de heurísticas en Ayuda | Pie «© 2026 Universidad Laica Eloy Alfaro de Manabí», textos reales; las heurísticas y el reinicio de datos solo aparecen con `?sustentacion=1` en la dirección | — |
| M18 | Tablas anchas y enlaces de contacto | Con el menú lateral abierto, las tablas de Postulantes y Empresas recortaban columnas; los enlaces de correo y portafolio medían 21 px de alto | Las tablas se desplazan dentro de su marco; los enlaces miden 24 px | WCAG 1.4.10 · 2.5.8 |
| M19 | **Detalle de vacante**: el encabezado (logo, título, empresa) se desplaza con el contenido; al bajar aparece una barra compacta fija con el puesto y los botones Postular y Guardar (`js/vacante.js`). El título de la vacante es el H1 de su página | El encabezado quedaba anclado y ocupaba gran parte del panel | Se lee todo el detalle sin perder la acción principal | H6 · H8 · WCAG 1.3.1 |
| M20 | **Mi perfil** con cada sección en su tarjeta, más espacio entre opciones, cabecera de datos y barra de descargas ordenadas en el celular | Secciones separadas solo por líneas; en el celular el nivel de competencia se salía de la tarjeta | Secciones claramente separadas en computadora y celular | H8 · WCAG 1.4.10 |
| M21 | **Inicio de sesión**: el panel de la foto ocupa siempre toda la altura y la lista de cuentas de prueba muestra rol y correo sin montarse | Al abrir «Usar una cuenta de prueba» aparecía un bloque azul vacío bajo la foto | Panel estable | H8 |
| M22 | **Inicio público** ordenado (qué es → cómo funciona → comunidad → llamado a la acción → preguntas frecuentes) y **pie de página compacto** (logo, enlaces en una fila y derechos) | El llamado a la acción quedaba al final, después de las preguntas; el pie ocupaba 400 px en el celular | Lectura de arriba abajo sin saltos | Krug: recorrido evidente · H8 |
| M23 | Revisión de reajuste en las 3 vistas de rol a 360, 768 y 1280 px: tablero del administrador en una columna en el celular, botones del equipo que pasan de línea, pasos del registro, textos y enlaces largos | Textos que se salían de su caja en 8 pantallas | 0 desbordes | WCAG 1.4.10 |
| M24 | **Detalle de la postulación en pestañas** «Seguimiento» y «Mensajes (n)», con aviso de mensajes sin leer; en computadora las etapas van en una fila horizontal | El chat quedaba al final de un detalle muy largo | El detalle pasó de más de 1 600 px a menos de 800 px | H8 · H6 |
| M25 | **LinkedIn y sitio web o portafolio** como campos separados en Mi perfil, el asistente, la ficha que ve la empresa y el CV exportado (LinkedIn se valida) | Un solo campo «Portafolio o LinkedIn» | Enlaces profesionales claros | Anexo A.4.1 (enlace a LinkedIn / portafolio) |
| M26 | **Coincidencia asistida** con interruptor y estado visible, y **Mis consentimientos** como lista con fecha, versión y enlace a cada documento | Casilla suelta y texto corrido al final del perfil | Dos tarjetas ordenadas | 10.5 IA responsable · LOPDP · H1 |
| M27 | **Buscador real en el encabezado** para los tres roles (candidato: vacantes; empresa: postulantes; administrador: vacantes por moderar). Filtra mientras escribes; atajo «/» | Era un botón que solo abría Vacantes | Búsqueda directa desde cualquier pantalla | H7 Flexibilidad y eficiencia |
| M28 | Botón para contraer el menú junto al logo, sin aviso al usarlo | El botón estaba en el encabezado y mostraba un aviso cada vez | Menos ruido | H8 |
| M29 | **Filtro por carrera** en Vacantes (depende de la facultad elegida) y facultades y carreras actualizadas a la oferta académica 2027-1 | Solo se podía filtrar por facultad, con nombres de facultades desactualizados | El candidato encuentra vacantes de su carrera exacta | H2 Coincidencia con el mundo real · H7 |
| M30 | Los formularios (registro, inicio de sesión, etc.) funcionan también dentro de la vista previa de Figma y de cualquier marco aislado | En Figma el botón «Continuar» o «Crear cuenta» no hacía nada | Se pueden crear usuarios y entrar desde Figma | H1 Visibilidad del estado · H9 |
| M29 | Pantallas muy angostas (hasta 288 px): barra inferior con etiquetas cortas («Procesos», «Perfil», «Empresa», «Candidatos») y nombre completo para lectores de pantalla; marca del encabezado que se recorta antes que chocar con los íconos; botones y etiquetas largas que parten línea | Las etiquetas de la barra inferior se montaban y los íconos tapaban la marca | Sin solapamientos en ninguna pantalla de los tres roles a 288, 360 y 1280 px | WCAG 1.4.10 · 2.5.8 |


## Ejecutar localmente

No requiere instalación.

1. Clonar el repositorio: `git clone https://github.com/joaoelian204/plataforma-empleo-uleam.git`
2. Abrir `index.html` en el navegador, o servir la carpeta: `python -m http.server 8000` y entrar a `http://localhost:8000`.

## Despliegue en GitHub Pages

1. Subir `index.html`, `README.md`, `REPARTO.md` y las carpetas `css/`, `js/` y `fonts/` a la raíz de la rama `main` (sin `fonts/` la tipografía no carga) (el orden por integrante está en `REPARTO.md`).
2. En el repositorio: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. Copiar la URL HTTPS generada en la sección “Enlace del prototipo desplegado”.
4. Antes del 16 de diciembre a las 10:00: `git tag v1.0 && git push origin v1.0`.

## Estructura del proyecto

```
/index.html          → página principal (carga los estilos y los scripts en orden)
/css/estilos.css     → estilos: paleta ULEAM, Montserrat, componentes y pantallas
/css/accesibilidad.css → mejoras v1.1: contraste, objetivos de 24 px, foco no oculto, migas de pan y preferencias
/css/mejoras.css      → mejoras visuales v1.1: portada (facultades y «¿Qué necesitas?») y ajustes para móvil
/js/nucleo.js        → utilidades, catálogos y datos de prueba
/js/validaciones.js  → las 10 validaciones y el motor de formularios
/js/ui.js            → avisos, ventanas, menú lateral y encabezado
/js/assets.js        → imágenes embebidas (portada, póster y campus)
/js/publico.js       → inicio público, inicio de sesión y registro
/js/vacantes.js      → búsqueda y detalle de vacantes, directorio de empresas
/js/candidato.js     → Mi área, postulaciones, perfil y hoja de vida
/js/empresa.js       → inicio de empresa, vacantes, postulantes (ATS), entrevistas
/js/admin.js         → tablero, verificación, moderación y usuarios
/js/accesibilidad.js → mejoras v1.1: H1 del inicio, autocomplete, migas de pan y panel de preferencias
/js/app.js           → controlador: navegación y acciones (se carga al final)
/js/perfil.js        → asistente de perfil obligatorio, CV en PDF y Word, y mensajes empresa–candidato (después de app.js)
/js/vacante.js       → barra compacta del detalle de vacante (después de perfil.js)
/assets/             → fotos de «¿Qué necesitas?» (estudiante y empresa)
/REPARTO.md          → qué sube y explica cada integrante
/docs                → informes en PDF (investigación, diseño, heurística, pruebas, accesibilidad, mejoras)
/docs/evidencias     → capturas, consentimientos y hojas de registro
```


## Catálogo de carreras y competencias

- `js/nucleo.js` contiene las 53 carreras de grado de la ULEAM agrupadas en sus 6 facultades. La fuente es la oferta académica 2025-2 publicada en admision.uleam.edu.ec; incluye las carreras que solo se ofertan en extensiones.
- `COMP_CAR` asigna a cada carrera sus competencias técnicas sugeridas. `COMP_TRANSV` reúne las transversales.
- Al crear una vacante, las competencias sugeridas cambian según las carreras elegidas. En el perfil del candidato, cambian según su carrera.

## Cuentas asociadas (equipos)

**Empresa.** La cuenta que registra la empresa es la del **representante**. Desde *Equipo* puede agregar colaboradores:

1. El representante crea la cuenta (datos, cargo y permisos) y declara que la persona trabaja en la empresa.
2. La ULEAM la verifica en máximo 48 horas laborables (cédula válida, correo con el dominio de la empresa).
3. La persona recibe un correo, crea su propia contraseña y da su consentimiento (LOPDP). Nadie comparte contraseñas.

Permisos por persona: *crear vacantes*, *revisar postulantes* y *agendar entrevistas*. Editar la empresa, la agenda y el equipo es solo del representante. Las vacantes de un colaborador pasan por **Por aprobar** (representante) y luego por **En revisión** (ULEAM). El representante puede suspender o reactivar un acceso; lo gestionado se conserva. Al invitar a una entrevista se elige el **entrevistador** y nadie puede tener dos entrevistas a la vez.

**Administración.** El administrador principal agrega **moderadores** en *Equipo* con correo institucional y permisos: *verificar empresas y colaboradores*, *moderar vacantes* y *consultar usuarios*. Cada decisión queda registrada con el nombre de quien la tomó.

## Trayectoria laboral, banco de talento y anexos

- **Contratación y registro laboral.** Después de «Oferta», la empresa usa *Registrar contratación* y define el tipo (tiempo completo, medio tiempo, pasantía o prácticas preprofesionales), las fechas, la duración y las horas. El candidato confirma los datos (o pide corregirlos) y entonces la experiencia aparece en su perfil y en su hoja de vida con el sello **Verificado por la empresa**. Al terminar, la empresa registra el fin y el resultado (completó, fue contratado después o terminó antes). Si lo contratan, se encadena un nuevo registro. Aunque no lo contraten, el tiempo trabajado queda guardado.
- **Constancia en PDF** (constancia de trabajo o certificado de pasantía/prácticas) con código de verificación. Se habilita cuando el candidato confirma los datos.
- **Banco de talento.** Al postular, el candidato puede permitir (opcional) que la empresa lo contacte para futuras vacantes. La empresa lo ve en *Postulantes › Banco de talento* y le envía «¿Sigues disponible?». El candidato responde con un clic y queda postulado. El permiso se retira en *Mi perfil › Mis consentimientos*.
- **Cambios de horario de entrevista:** máximo 2 por el candidato y 2 por la empresa en cada entrevista.
- **Fotos de perfil y logos** (recorte cuadrado, máximo 5 MB). Las empresas solo ven las fotos de quienes les postulan.
- **Certificados en PDF o foto** guardados en el navegador (IndexedDB). Al descargar la hoja de vida, se unen al final como anexos con `pdf-lib` (`js/vendor/pdf-lib.min.js`, MIT).
- **Cierre de vacantes** con aviso automático a quienes seguían en Recibida o En revisión, **recordatorios** de entrevista (un día antes y el mismo día), **alertas** de vacantes nuevas por carrera e **indicadores de empleabilidad** en el tablero del administrador.

Ejemplos incluidos: Ana tiene dos certificados de curso de demostración y el **certificado de prácticas preprofesionales** emitido por la plataforma. Todos se pueden ver con **Ver** en Mi perfil › Certificados y se anexan al PDF de su hoja de vida. El **Banco de talento** tiene filtros por carrera, perfil, disponibilidad, etapa alcanzada, competencia, relación con la empresa e invitación.

Cuentas para probarlo: `luis.cedeno@correo.ejemplo.ec` (registro laboral por confirmar), `contacto@montecristi.ejemplo.ec` (empresa que lo contrató) y `ana.mendoza@correo.ejemplo.ec` (prácticas terminadas con constancia).

## Datos del representante y cambio de representante

- **Mis datos** (Equipo › Editar mis datos): cada persona actualiza su cargo y celular. El representante no puede cambiar su nombre ni su cédula, porque los verificó la ULEAM.
- **Transferir representación** (solo el representante): elige a un colaborador activo, adjunta el nuevo nombramiento en PDF y decide si sigue en el equipo como colaborador o si desactiva su acceso. La ULEAM aprueba o rechaza el cambio desde la ficha de la empresa (máx. 48 h laborables). Hasta entonces, el representante actual mantiene todo el acceso.
