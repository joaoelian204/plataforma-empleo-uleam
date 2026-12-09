# ADR 0001 — Aplicación estática modular

Estado: aceptada y revisada para el prototipo funcional.

## Contexto

El prototipo permite validar interacción, flujos, reglas y estados con datos sintéticos. Debe abrirse desde un enlace y ser fácil de mantener por un equipo que desarrollará la interfaz de forma colaborativa.

## Decisión

| Responsabilidad | Tecnología |
| --- | --- |
| Interfaz | React y TypeScript estricto |
| Construcción | Vite |
| Navegación | React Router con rutas hash |
| Validaciones | Zod |
| Persistencia simulada | JSON versionado en localStorage |
| Sesión de demostración | sessionStorage |
| Contraseñas ficticias | Web Crypto, PBKDF2 con sal |
| CV PDF | jsPDF |
| Estilos | CSS nativo con variables semánticas |
| Pruebas | Vitest y Playwright |
| Accesibilidad automatizada | axe-core |
| Paquetes | pnpm workspace con una aplicación |

## Razones

Un único frontend estático permite demostrar operaciones sin depender de un proceso de servidor. Los módulos por funcionalidad mantienen responsabilidades claras; los puertos separan los casos de uso de los detalles de almacenamiento.

CSS nativo resulta suficiente para una interfaz inicial y facilita que el equipo cambie colores y composición desde archivos identificables. Una dependencia de utilidades CSS no aporta una necesidad inmediata.

Las rutas hash permiten abrir secciones y recargar desde un alojamiento estático bajo distintas rutas base.

## Consecuencias

Los datos solo existen en el navegador y la sesión no es segura para producción. Los archivos comparten la cuota del almacenamiento local. La futura plataforma necesitará validación y autorización autoritativas en servidor.

Se retiran la aplicación NestJS, sus dependencias, los contratos de API separados y la documentación OpenAPI. La implementación anterior permanece recuperable en el historial Git.
