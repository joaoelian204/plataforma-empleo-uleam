# Reparto del prototipo entre 7 integrantes

El prototipo está dividido en archivos para que cada integrante suba su parte al repositorio de GitHub.
Las pantallas solo funcionan cuando están los 13 archivos de `js/`, las tres hojas de estilos y el `index.html`, así que conviene subir todo en el orden de la tabla y probar al final con GitHub Pages.

| # | Integrante | Archivos que sube | Pantallas que explica | Rúbrica |
|---|---|---|---|---|
| 1 | Integrante 1 | `index.html`, `css/estilos.css`, `css/accesibilidad.css`, `css/mejoras.css`, `js/ui.js`, `js/accesibilidad.js`, `js/app.js`, `js/perfil.js`, `js/vacante.js`, carpeta `assets/`, `README.md`, carpeta `fonts/`, carpeta `js/vendor/` (jsPDF y pdf-lib) | Estructura general, menú lateral, encabezado, avisos, ventanas emergentes, navegación entre pantallas y panel de accesibilidad (mejoras v1.1) | Diseño visual, responsivo, accesibilidad, despliegue |
| 2 | Integrante 2 | `js/nucleo.js`, `js/validaciones.js` | Datos de prueba, catálogos y las 10 validaciones (cédula, RUC, correo, celular, contraseña, fechas, montos, archivos, URL https y consentimientos) | Validaciones (Anexo A.1), LOPDP |
| 3 | Integrante 3 | `js/publico.js`, `js/assets.js` | Inicio público (carrusel con búsqueda por facultad, pasos para estudiantes, números de la plataforma, preguntas frecuentes y cierre), inicio de sesión y registro | F1 Registro y acceso |
| 4 | Integrante 4 | `js/vacantes.js` | Búsqueda de vacantes con filtros, detalle de la vacante, guardar / no me interesa y directorio de empresas | F4 Vacantes |
| 5 | Integrante 5 | `js/candidato.js` | Mi área, Mis postulaciones (lista y detalle, responder entrevistas), Mi perfil por competencias con evidencias y hoja de vida PDF | F3 Perfil y HV, F4 Seguimiento |
| 6 | Integrante 6 | `js/empresa.js`, `js/trayectoria.js` (contratación, registro laboral, certificados, banco de talento) | Inicio de la empresa, registro y verificación de la empresa, Mis vacantes, formulario de vacante, Postulantes (tabla tipo ATS), ficha del candidato y agenda de entrevistas | F2 Empresa, F4 ATS |
| 7 | Integrante 7 | `js/admin.js` | Tablero del administrador, verificación de empresas (plazo de 48 h, checklist y documentos), moderación de vacantes y usuarios, con sus filtros | Rol administrador |

## Orden para subir

1. **Integrante 1** crea el repositorio y sube `index.html`, `css/estilos.css`, `js/ui.js`, `js/app.js`, `README.md`, la carpeta `fonts/` y la carpeta `js/vendor/`. Activa GitHub Pages (Settings › Pages › rama `main`, carpeta raíz).
2. **Integrante 2** sube `js/nucleo.js` y `js/validaciones.js`.
3. **Integrantes 3 a 7** suben sus archivos dentro de la carpeta `js/` (en GitHub: *Add file › Upload files*, y escribir `js/` antes del nombre si hace falta).
4. Cuando estén todos los archivos (incluido `js/trayectoria.js`), abran el enlace de GitHub Pages y prueben con las cuentas del README.

Sugerencia de mensaje de commit: `Integrante N: <pantallas>` (por ejemplo, `Integrante 4: vacantes y directorio de empresas`).

## Por qué este orden de carga

En `index.html` los scripts se cargan así: `vendor (jsPDF, pdf-lib) → nucleo → validaciones → ui → assets → publico → vacantes → candidato → empresa → admin → trayectoria → accesibilidad → app → perfil → vacante`.
`app.js` va al final porque es el que arranca la aplicación cuando ya existen todas las pantallas.
No cambien ese orden ni el nombre de los archivos.

## Qué funciones usa cada pantalla

Las acciones de cada flujo (guardar, postular, invitar a entrevista, aprobar empresas, etc.) viven en `js/app.js`, dentro del objeto `App`.
Cada integrante puede buscar ahí las funciones de su parte, por ejemplo `App.invite` (entrevistas), `App.apply` (postular) o `App.modVac` (moderación).
