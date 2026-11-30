# 2.18.0 - Conflictos de progreso entre dispositivos

El servidor compara una revisión específica de Bidea dentro del bloqueo transaccional existente. Un snapshot antiguo no modifica estado ni se registra como guardado. El cliente recibe 409 y detiene esa cola, conservando sus eventos y el borrador local.

La recuperación es explícita: descargar el trabajo local o continuar desde la sesión remota. Antes de adoptar la remota se guarda una copia local independiente del borrador y de los eventos afectados. El menú de cuenta permite descargar la copia posteriormente. Una cuota insuficiente impide la recuperación y conserva la cola. Las actividades y los campos ajenos a Bidea se mantienen.

Los snapshots pendientes del mismo autor se ajustan solo tras una confirmación de cambio de Bidea. Una confirmación de navegación u otro campo no autoriza a saltarse el control. Un ACK perdido puede reenviarse sin repetir la escritura y conserva la revisión de su evento original.

## Backend

Migración aditiva: `supabase/migrations/hb_bidea_cas_v2.sql`, aplicada como `hb_bidea_revision_guard`.
La función de producción se ha actualizado manteniendo su validación Auth, identidad, dominio y estados administrativos. No se han concedido permisos a clientes ni desactivado protecciones nuevas.

Los clientes anteriores sin revisión deben actualizarse: sus checkpoints no pueden sobrescribir silenciosamente un estado nuevo. El trabajo local y sus eventos se conservan.

## Evidencia

- Prueba sobre PostgreSQL real, dentro de transacciones terminadas con ROLLBACK: primer escritor, conflicto, estado ganador conservado, evento conflictivo sin confirmar, cliente antiguo, reintento, ACK duplicado, dos identidades y actividad ordinaria.
- Nueve pruebas nuevas del cliente con dispositivos simulados: cola, versiones, confirmación perdida, bloqueo y copia de recuperación.
- Batería completa ejecutada; las pruebas de interfaz de este incremento son simuladas, no equivalen a dos teléfonos con sesiones Auth reales.

## Reversión

El SQL previo está conservado en `supabase/rollback/hb_bidea_revision_guard.sql`. La columna aditiva puede conservarse al revertir para no perder datos. Antes de revertir el frontend, coordinar el contrato con la función y el RPC; no retirar el control dejando clientes que crean que sus revisiones siguen protegidas.
