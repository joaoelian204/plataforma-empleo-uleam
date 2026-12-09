# Alcance del MVP

## Propósito

Construir un prototipo web funcional de la Etapa 1 — Núcleo de empleo, accesible desde una URL pública y operable con datos ficticios.

## Roles

| Rol | Objetivo en el MVP |
| --- | --- |
| Candidato | Crear cuenta, completar perfil, generar CV, buscar vacantes y postularse. |
| Empresa | Registrar la organización, esperar aprobación, publicar vacantes y gestionar postulaciones. |
| Administrador | Verificar empresas, moderar vacantes y consultar indicadores básicos. |

## Flujos obligatorios

### F1. Registro y acceso

Registro por tipo de usuario, aceptación explícita de términos y privacidad, verificación de correo simulada, inicio y cierre de sesión.

### F2. Empresa y verificación

Registro de datos y documentos sintéticos, estados `Pendiente`, `En revisión`, `Aprobada`, `Observada` y `Rechazada`. Una empresa no aprobada no puede publicar.

### F3. Perfil y CV

Perfil por competencias, formación, experiencia, certificados sintéticos y generación de una hoja de vida estandarizada en PDF.

### F4. Vacantes, postulación y seguimiento

Empresa aprobada crea una vacante; candidato busca y filtra; candidato se postula una sola vez por vacante; empresa gestiona estados ATS; administrador modera y consulta indicadores.

## Funcionalidad adicional seleccionada

Emparejamiento asistido por competencias mediante una puntuación explicable basada en coincidencias entre competencias requeridas y competencias del perfil. La puntuación solo ordena resultados, nunca descarta ni decide una contratación, y siempre puede ser revisada por una persona.

## Fuera de alcance de v1.0

- Pagos, suscripciones y facturación.
- Marketplace freelance.
- Eventos y ferias.
- Emprendimientos y vitrina comercial.
- Consultoría, headhunting y Talent as a Service.
- Integración real con SGA, correo, RUC, antivirus, almacenamiento externo o proveedores de IA.
- Datos personales reales.

## Resultado esperado

Los cuatro flujos operan con los tres roles y validaciones en la interfaz y en los casos de uso locales. La aplicación presenta estados vacíos, de carga y de error, persiste datos sintéticos en el navegador y mantiene una documentación trazable. El prototipo se distribuye como sitio estático; las integraciones y garantías de un sistema institucional se incorporarán en una etapa de desarrollo posterior.
