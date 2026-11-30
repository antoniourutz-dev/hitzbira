# Arquitectura vigente - 2.18.1

Aplicación estática servida por Vercel desde este repositorio. No requiere un proceso de compilación ni paquetes frontend. `index.html` carga la pasarela de datos y los módulos de interfaz. Gaur y Bidea presentan aventuras y juegos; los módulos de gramática y aditzak mantienen sus bancos y motores existentes.

## Fuentes y límites

- GitHub contiene el código, recursos públicos, instantáneas de contenido, pruebas y migraciones sin secretos.
- Supabase comparte infraestructura con SUSTRAI/Lexikoa. La pasarela de HitzBira permite operaciones concretas después de comprobar Auth, identidad, dominio y estado administrativo. La clave privilegiada permanece en el servidor.
- Los bancos locales y las proyecciones remotas tienen identidades y estados editoriales distintos. No se puede deducir cobertura de un nivel completo contando tarjetas o filas. El contenido piloto y el ajuste con el modelo de referencia no certifican dominio lingüístico.
- La documentación editorial externa conserva sus propios recursos. El frontend no debe presentar materiales internos o estados administrativos al alumno.

## Persistencia

Los invitados guardan en el navegador y dominio actuales. Las cuentas autorizadas usan almacenamiento separado por identidad y una cola local durable antes de confirmar cambios al servidor. Se conservan los eventos hasta su confirmación. Las visitas del cuaderno y algunas agendas locales no deben prometerse como sincronización universal.

El servidor deduplica los UUID de evento y serializa las escrituras de cada usuario. Los contadores y colecciones mantienen su semántica de combinación. El snapshot de Bidea tiene además una revisión específica: una versión antigua recibe un conflicto 409 sin modificar el estado ganador ni confirmar el evento.

Ante un conflicto el alumno puede descargar su trabajo o continuar desde el estado remoto. La segunda acción archiva primero el borrador y los eventos locales; si la copia no puede guardarse, no elimina la cola. La recuperación no combina automáticamente dos narraciones incompatibles. Véanse las notas 2.18.0 y 2.18.1.

Los errores de almacenamiento se muestran. Antes de exponer una sesión nueva, el cliente verifica su guardado. Ni el almacenamiento del navegador ni una cola todavía no confirmada garantizan recuperación después de borrar los datos del dispositivo o perderlo.

## PWA

Los recursos bajo demanda incluyen la versión de la aplicación. La nueva instalación precarga el shell y bancos verbales y verifica la versión del HTML. Una actualización espera la acción del alumno; antes de recargar comprueba borrador, cola y errores. Una activación desde otra pestaña no fuerza la recarga.

Se conservan cachés anteriores para las páginas abiertas. No hay todavía limpieza automática coordinada con las versiones de todas las pestañas. Los recursos de la instalación inicial necesitan conexión antes de estar disponibles sin red; restaurar una cuenta requiere validar la sesión con el servidor.

## Seguridad y validación

Las tablas privadas de cuentas y progreso mantienen RLS y carecen de permisos directos para los clientes. El RPC de eventos no se concede a anon/authenticated. La pasarela aplica el contrato permitido; no debe sustituirse por acceso privilegiado desde el navegador. Las alertas de vistas del esquema compartido requieren análisis por recurso: cambiar todas a invoker sin revisar sus proyecciones puede romper publicaciones aprobadas.

`node tests/run.cjs` ejecuta las pruebas locales y de CI. Las pruebas transaccionales del contrato Bidea en PostgreSQL terminan con ROLLBACK. Hay comprobaciones manuales del recorrido de invitado, teclado, presentación móvil y actualización PWA. Sigue pendiente la aceptación de dos dispositivos físicos con sesiones Auth reales y la validación con lector de pantalla.

El procedimiento operativo y las condiciones pendientes de lanzamiento figuran en `PRODUCTION_OPERATIONS.md`. Un despliegue del repositorio no aplica por sí mismo las migraciones o funciones de Supabase.
