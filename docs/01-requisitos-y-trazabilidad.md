# Requisitos y trazabilidad del MVP

## Fuentes

El Modelo de Gestión define el dominio, los procesos SOP y los datos por pantalla. Sus reglas técnicas deben confirmarse con las áreas usuarias y jurídicas antes de operar en producción.

## Matriz de trazabilidad

| ID | Requisito del MVP | Módulo | Fuente del modelo | Evidencia esperada |
| --- | --- | --- | --- | --- |
| REQ-01 | Registrar candidatos y empresas con consentimiento no premarcado; administrador de prueba preconfigurado. | Usuarios y acceso | Anexo A.2; módulo Usuarios, roles y permisos | Flujo de registro y validación |
| REQ-02 | Simular verificación de correo, iniciar sesión y cerrar sesión. | Usuarios y acceso | Anexo A.2; flujo de acceso | Demostración y casos de prueba |
| REQ-03 | Registrar empresa con datos, representante y documentos sintéticos. | Empresas | Anexo A.3; SOP fase 4 | Formulario, estados y evidencia |
| REQ-04 | Aprobar, observar o rechazar una empresa con motivo. | Empresas y administración | SOP fase 4; Anexo A.18 | Decisión del administrador |
| REQ-05 | Bloquear publicación hasta que la empresa esté aprobada. | Vacantes | Anexo A.3; SOP fase 4 | Regla de negocio y prueba negativa |
| REQ-06 | Completar perfil del candidato por competencias. | Candidatos | Anexo A.4; SOP fase 7 | Perfil y porcentaje de avance |
| REQ-07 | Generar CV estandarizado en PDF. | Candidatos | Sección 10.2; módulo Perfiles de candidatos | PDF descargable |
| REQ-08 | Crear, revisar, publicar, pausar y cerrar vacantes. | Vacantes | Anexo A.5; SOP fase 5 | Transiciones de estado |
| REQ-09 | Buscar y filtrar vacantes. | Vacantes | Módulo Vacantes y pasantías | Consulta desde candidato |
| REQ-10 | Postular una sola vez por vacante y compartir con consentimiento. | Postulaciones | Anexo A.6 | Postulación y duplicado bloqueado |
| REQ-11 | Gestionar estados ATS y bitácora de cambios. | Postulaciones | Anexo A.7; SOP fase 9 | Tablero de empresa |
| REQ-11a | Agendar entrevistas presenciales o virtuales; el candidato confirma o propone otro horario y la empresa reprograma o cancela con motivo, con historial y archivo de calendario. | Postulaciones | Anexo A.7; SOP fase 9 | Panel de entrevista en la ficha y en Mis postulaciones |
| REQ-11b | Consultar postulantes en tabla con filtros por vacante y estado, y abrir su ficha. | Postulaciones | Anexo A.7; SOP fase 9 | Selección de talento |
| REQ-11c | Mostrar a la empresa su estado de verificación, indicadores y próximas entrevistas. | Empresas | Anexo A.3 y A.7 | Inicio de la empresa en Mi espacio |
| REQ-12 | Registrar contratación y cerrar vacante al completar plazas. | Postulaciones | Anexo A.8; SOP fase 10 | Cierre y confirmación |
| REQ-13 | Moderar vacantes y consultar indicadores básicos. | Administración | Sección 10.1 y 10.3 | Panel de administrador |
| REQ-14 | Calcular compatibilidad por competencias de forma explicable. | Matching | Sección 10.2 y 10.5 | Resultado revisable por persona |

## Validaciones seleccionadas

Validaciones de entrada:

1. Cédula ecuatoriana de 10 dígitos con dígito verificador módulo 10.
2. RUC de 13 dígitos y estructura válida.
3. Correo en minúsculas, formato válido y máximo de 120 caracteres.
4. Celular de 10 dígitos que inicia en `09`.
5. Contraseña de mínimo 10 caracteres, con mayúscula, minúscula, número y símbolo.
6. Fechas en formato `dd/mm/aaaa` y coherencia entre inicio y fin.
7. Montos positivos con máximo dos decimales.
8. Archivos PDF de hasta 5 MB, con validación de tipo y cabecera. Los formularios actuales utilizan PDF; la función de lectura contempla imágenes JPG o PNG de hasta 2 MB para futuras pantallas.
9. URLs que inician con `https://`.
10. Consentimientos obligatorios con casillas inicialmente desmarcadas.

## Reglas que no se deben perder

- Los mensajes de error deben estar en español, junto al campo y explicar cómo corregir.
- Los formularios presentan errores junto al campo y los casos de uso validan nuevamente los datos y permisos antes de guardar. Ambas comprobaciones se ejecutan localmente en el prototipo.
- Los formularios largos deben permitir guardar y continuar.
- Los catálogos deben usar opciones controladas, no texto libre.
- Todo dato de demostración debe ser ficticio o sintético.
- La información de perfil solo puede mostrarse según el consentimiento del candidato.
