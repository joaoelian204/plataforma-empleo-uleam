# Arquitectura del prototipo

## Decisión

Aplicación web estática modular con React y TypeScript. El navegador ejecuta las reglas y conserva los datos de demostración. El despliegue publica un único conjunto de archivos.

La organización combina funcionalidades de negocio con separación de responsabilidades inspirada en arquitectura limpia y puertos/adaptadores. No introduce servicios de red para simular operaciones que pueden ejecutarse localmente.

## Dependencias

- **domain**: modelos, esquemas y reglas independientes de React y del almacenamiento.
- **application**: casos de uso que reciben un Runtime con puertos de repositorio, derivación de contraseñas, reloj e identificadores.
- **infrastructure**: implementaciones del almacenamiento local, Web Crypto, lectura de archivos y exportación PDF.
- **ui**: formularios y pantallas React que consumen los casos de uso.
- **app**: composición de adaptadores, sesión, rutas y estructura visual común.
- **data**: datos sintéticos iniciales, catálogos y parámetros de demostración.

Las reglas de validación se ejecutan antes de modificar el estado. Las transacciones leen una copia, comprueban el actor y los permisos, aplican el cambio, agregan la bitácora y guardan una única instantánea validada.

## Estado local

LocalWorkspace implementa WorkspaceRepository. Los datos tienen versión de esquema y se validan al leer y escribir. Una versión incompatible o un JSON dañado detiene la carga y ofrece copia de recuperación y reinicio explícito, sin sobrescritura silenciosa.

El almacenamiento contiene cuentas, perfiles, empresas, documentos, vacantes, postulaciones e historial. Los borradores se guardan por tipo de formulario y usuario, en claves separadas. La sesión se conserva por pestaña. El evento de almacenamiento actualiza otras pestañas del mismo origen.

La persistencia local no ofrece sincronización entre computadores ni transacciones multiusuario. Escrituras simultáneas en varias pestañas pueden reemplazar cambios; la demostración se realiza secuencialmente en una pestaña.

## Roles y permisos

La navegación se define en app/navigation.ts. Un contenedor común representa encabezado, menú y contenido. Las rutas comprueban el rol y los casos de uso vuelven a comprobarlo junto con la propiedad de los recursos.

Solo se pueden registrar candidatos y empresas. El administrador proviene de los datos de demostración. Las restricciones de interfaz y dominio permiten demostrar permisos, pero no constituyen una barrera de seguridad: el navegador controla todos los datos.

## Archivos y documentos

Los PDF se validan por tamaño, MIME y cabecera. Se guardan como datos locales junto con su nombre y tamaño. Los errores de cuota se notifican antes de confirmar el guardado. El CV se genera desde el perfil guardado con jsPDF, incluye saltos de página y se descarga directamente.

## Estilos

CSS nativo evita añadir un framework para esta primera interfaz. tokens.css concentra colores semánticos, tipografía, espaciado, radios y anchura de contenido. base.css define elementos, layout.css composición y adaptación, y components.css los patrones reutilizables. Los roles comparten los mismos componentes y variables.

## Evolución a un sistema institucional

La futura implementación requerirá autenticación y permisos en servidor, validaciones definitivas, persistencia central, archivos externos, medidas de protección de datos e integraciones verificadas. Los modelos, validadores, transiciones y pruebas pueden reutilizarse.

Sustituir solo LocalWorkspace por llamadas HTTP no convierte la simulación en un sistema seguro: los casos de uso autoritativos deben trasladarse al servidor y los puertos deben evolucionar a operaciones asíncronas por recurso. Esa migración no forma parte del prototipo actual.
