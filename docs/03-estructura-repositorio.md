# Estructura y colaboración

```text
apps/web/
  src/
    app/                    Composición, sesión, rutas y estructura común
    data/                   Cuentas, catálogos y vacantes sintéticas
    features/
      auth/                 Registro, verificación e inicio de sesión
      candidates/           Perfil, formación, competencias y CV
      companies/            Registro documental y verificación
      vacancies/            Publicación, filtros y moderación
      applications/         Postulación, ATS y contratación
      matching/             Compatibilidad explicable
      admin/                Revisión, indicadores y actividad
    shared/
      domain/               Validación y esquema de persistencia
      application/          Puertos y transacciones comunes
      infrastructure/       Adaptadores locales y borradores
      ui/                   Formularios y componentes reutilizables
    styles/
      tokens.css            Variables visuales
      base.css              Elementos y accesibilidad
      layout.css            Composición y adaptación móvil
      components.css        Patrones compartidos
  e2e/                      Pruebas de navegador
docs/
  adr/                      Decisiones técnicas
  evidencias/               Soportes de evaluación
```

Cada funcionalidad crea solo las capas que necesita. No se mantienen carpetas vacías para aparentar una arquitectura más compleja. Los nombres de carpetas y símbolos están en inglés; los textos, mensajes y documentación están en español.

## Dónde realizar cambios

| Cambio | Ubicación |
| --- | --- |
| Colores, tipografía, espaciado | src/styles/tokens.css |
| Datos de vacantes iniciales | src/data/vacancies.json |
| Cuentas, catálogos y parámetros | src/data/catalogs.ts |
| Perfil y empresa iniciales | src/data/seed.ts |
| Menú y permisos de navegación | src/app/navigation.ts |
| Reglas de negocio | features/<feature>/application y domain |
| Pantallas y formularios | features/<feature>/ui |
| Persistencia | shared/infrastructure/local-workspace.ts |

Los cambios en los datos iniciales se aplican a navegadores sin una copia local existente. Para volver a cargarlos se borran únicamente los datos del sitio. No se sustituyen automáticamente las operaciones que una persona ya registró.

## Colaboración

- Trabajar por funcionalidad y reutilizar los componentes comunes.
- Mantener los casos de uso libres de dependencias de React.
- No acceder a localStorage desde las pantallas; utilizar los adaptadores.
- Mantener TypeScript estricto y evitar any.
- Usar mensajes de commit en español, agrupados por cambios relacionados.
- Cada integrante registra sus contribuciones reales con su propia identidad.
- Antes de integrar: lint, typecheck, pruebas unitarias y build; añadir pruebas de navegador cuando cambie un flujo.
- La identidad visual es una base inicial ajustable con Figma y feedback.
