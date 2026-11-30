# 2.18.1 - Actualizaciones que respetan el trabajo en curso

La nueva versión del service worker espera la acción del alumno cuando ya existe una instalación. El aviso permite guardar y actualizar. Antes de activar la versión se conserva el borrador de la lección y, en una cuenta conectada, se vacía la cola. Un conflicto, una escritura fallida o eventos pendientes mantienen la página abierta.

La activación desde otra pestaña tampoco provoca una recarga automática. Los scripts y los bancos cargados bajo demanda llevan la versión de la aplicación; la caché conserva los recursos de las versiones anteriores para las páginas que continúan abiertas. La primera instalación sí puede activarse directamente.

La instalación comprueba que la pantalla inicial coincide con su versión y precarga los bancos verbales. Si la instalación falla, el service worker anterior permanece disponible. Las cachés antiguas se conservan deliberadamente; antes de implantar una limpieza automática deberá comprobarse la versión de las pestañas activas. La cuota del navegador puede impedir nuevas instalaciones y no equivale a una garantía de almacenamiento permanente.

Se corrige también la referencia curricular del diagnóstico de causa (KAU-1) y el foco de las preguntas de elección para anunciar el enunciado antes de responder.

## Validación

- Batería completa de Node ejecutada correctamente.
- Once escenarios nuevos con navegador simulado: espera de actualización, primera instalación, mezcla de versiones, fallo de instalación, borrador no guardado, cola pendiente, actualización explícita y activación desde otra pestaña.
- Comprobación manual en navegador del recorrido publicado: recuperación de actividad, selección, corrección y salida con Escape.
- No se ha realizado aún una prueba con dos dispositivos físicos y cuentas Auth reales. Las pruebas transaccionales de PostgreSQL de 2.18.0 y las simulaciones del cliente cubren el contrato, no sustituyen esa aceptación.

## Despliegue y reversión

No requiere otra migración. Mantener el backend de 2.18.0. Para corregir una publicación se debe crear una versión PWA posterior con los recursos corregidos; reducir el número sin coordinar las cachés puede conservar el código defectuoso en instalaciones existentes. No borrar el almacenamiento del alumno para resolver una actualización.

## Condiciones pendientes para el lanzamiento comercial

La fiabilidad técnica mejorada no convierte el banco piloto en un curso completo certificado. Están pendientes la definición del público y del acceso, la identidad y contacto del responsable, la información de privacidad y soporte correspondiente al funcionamiento real y la decisión sobre el cobro. No se han inventado textos contractuales ni activado cobros o registro público.
