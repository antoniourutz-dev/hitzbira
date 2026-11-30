# Operación y estado de lanzamiento - 30 de noviembre de 2026

## Publicación comprobada

- Frontend 2.18.1 en https://hitzbira.vercel.app/; PR 9, merge `f24e9553f088e142add89c6911270fb38355e719`.
- Backend de producción: `hitzbira-learning-production`, versión 2; revisión de Bidea aplicada mediante `hb_bidea_revision_guard`. PR 8 conserva SQL, código, pruebas y reversión.
- CI de PR 9: ejecución `46459297196`, correcta. La batería local también pasó.
- Navegador real: invitado, selección, corrección, salida con Escape, reanudación, actualización explícita y continuación con la respuesta y fase conservadas. Pantalla estrecha de unos 390 px sin desbordamiento horizontal en las pantallas comprobadas; foco en la consigna siguiente. No se observaron errores o avisos de consola en esa comprobación.

Estas evidencias no equivalen a certificación de accesibilidad, rendimiento en todos los equipos, eficacia pedagógica o aceptación con cuentas reales en dos dispositivos.

## Estado de los requisitos críticos

| Requisito | Estado y evidencia pendiente |
|---|---|
| Acceso y error de guardado | Corregidos guardado de sesión, aviso de almacenamiento y reintento de arranque. Pendiente procedimiento real de recuperación de credenciales según el modelo de cuentas elegido. |
| Conflicto entre dispositivos | Protección transaccional desplegada, pruebas reales de PostgreSQL y simulaciones de cliente correctas. Pendiente aceptación con dos sesiones Auth reales. |
| Aislamiento | RLS, permisos y pasarela revisados para las tablas de cuenta/progreso; pruebas negativas del contrato existentes. Pendiente ensayo de extremo a extremo con dos identidades reales. |
| Actualización PWA | Pruebas simuladas y comprobación manual de actualización con progreso conservado. Las cachés antiguas se conservan y la cuota sigue siendo una limitación del navegador. |
| Accesibilidad | Estados de respuesta, anuncios, indicadores y foco mejorados; teclado y vista estrecha comprobados en la muestra. Pendientes lector de pantalla y teclado virtual en móvil físico. |
| Contenido vendible | Existen recorridos piloto. Falta seleccionar el alcance comercial exacto y cerrar sus variantes y correspondencias editoriales. No anunciar una preparación integral B2/C1/C2 por este despliegue. |
| Público y acceso | Pendiente decisión del propietario: adultos/menores, cuentas asignadas/registro abierto y oferta inicial. |
| Privacidad y soporte | Pendientes identidad/contacto del responsable, canal de soporte y textos/procedimientos ajustados al funcionamiento real. |
| Contratación | No hay pago incorporado en este incremento. Si la oferta será de pago, probar compra, acceso, cancelación y devolución antes de abrirla. |
| Operación | Reversión de código conservada. Pendientes ensayo completo de restauración de copia de seguridad y alertas operativas con un destinatario definido. |

## Incidente de guardado

1. Conservar la pestaña y el almacenamiento del navegador. No borrar datos, cerrar la cuenta o reinstalar como primera solución.
2. Identificar si es falta de conexión, sesión no válida, cuota o conflicto. Registrar versión, hora y acción; no solicitar contraseñas o tokens ni copiar textos del alumno en incidencias públicas.
3. En un conflicto, ofrecer primero descargar el trabajo local. La acción de continuar desde el servidor guarda una copia local independiente antes de adoptar el estado remoto. Si falta espacio, la acción se detiene; conservar los eventos.
4. Verificar que el aviso desaparece y que la actividad vuelve al punto esperado. La descarga de recuperación conserva evidencia; no existe un importador automático ni una promesa de fusión de los dos recorridos.

## Publicar una corrección

1. Partir del commit vigente y conservar un cambio revisable. Ejecutar la batería relevante; la CI completa debe pasar antes de fusionar.
2. Cambiar coherentemente la versión del HTML, PWA, recursos bajo demanda y paquete cuando cambie el runtime. Confirmar que todos los recursos precargados existen.
3. Probar el preview y comprobar después el dominio público, la meta de versión, reanudación, actualización y ausencia de errores relevantes. Vercel y Supabase son despliegues separados.
4. Si cambia el contrato de guardado, comprobar primero compatibilidad y reversión. No retirar la revisión de Bidea dejando clientes que creen tener esa protección.

## Reversión y restauración

Para un fallo exclusivo del frontend, publicar una versión posterior con el código corregido o revertido. Reducir solo el número puede conservar recursos defectuosos en cachés ya instaladas. No borrar el progreso para forzar la actualización.

El SQL anterior al control de revisión está en `supabase/rollback/hb_bidea_revision_guard.sql`. Usarlo únicamente en una reversión coordinada del contrato. La columna aditiva puede conservarse. El archivo no es una copia de seguridad de datos del alumnado.

Una restauración de base de datos debe ensayarse en un entorno separado con una copia disponible, verificar identidad/eventos/revisiones y documentar los tiempos y el punto de recuperación realmente obtenidos. No se ha ejecutado una restauración sobre la base de producción compartida ni se ha afirmado un RPO/RTO sin evidencia.

## Datos que debe cerrar el propietario

Público inicial; modalidad de alta; alcance y precio de la primera oferta; nombre y contacto del responsable y del soporte. Estos datos no se deducen del repositorio. Hasta resolverlos no puede declararse terminado el lanzamiento comercial ni publicarse documentación contractual definitiva.
