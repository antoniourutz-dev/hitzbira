# Recuperación de acceso y progreso - 2.17.3

## Resultado

El acceso comprueba que puede conservar la sesión antes de anunciar éxito y recargar. Si el navegador bloquea sessionStorage, muestra una explicación y permite reintentar. Una renovación fallida conserva la última sesión duradera.

Bidea muestra un aviso cuando no puede escribir el progreso local. El estado continúa en memoria y el aviso se retira al guardar correctamente esa misma clave. El aviso se presenta en el reproductor mientras hay una lección abierta y en la aplicación al salir. No es una copia de seguridad: cerrar la página sin haber podido guardar puede perder el trabajo en memoria.

Si falla la carga de un módulo, aparece una acción de reintento mediante recarga completa. No se vuelve a ejecutar parcialmente una cadena de módulos ni se borra el progreso para recuperar el arranque.

## Validación

- Base fijada en main: 4cc9ca469115fdebcda7da4de64f95dd5cee50b5.
- 195 archivos coincidentes por hash con esa base antes de editar.
- 13 nuevas comprobaciones de comportamiento: sesión bloqueada, reintento, renovación, error de progreso, aviso en lección/shell, recuperación por clave, fallo de arranque y aislamiento A/B de lectura/escritura en la pasarela.
- Las pruebas A/B utilizan identidades sintéticas. El código de la pasarela probado coincide con el desplegado, pero esto no constituye un acceso real en dos dispositivos.
- Las comprobaciones previas siguen incluidas en node tests/run.cjs.

## Backend: comprobaciones de solo lectura del 30/11/2026

Las ocho tablas hb_* tienen RLS activado. anon y authenticated no tienen SELECT, INSERT, UPDATE ni DELETE sobre hb_learning_state, hb_learning_events, hb_registered_accounts o hb_registration_invites. Tampoco tienen EXECUTE sobre hb_apply_learning_event y hb_learning_overview: ambas son SECURITY INVOKER y están reservadas al servidor.

No se han encontrado vistas dependientes de esas cuatro tablas privadas. No se han leído filas de progreso ni modificado permisos, cuentas, funciones o esquema.

El diagnóstico general del proyecto compartido también informa de 100 vistas con comportamiento de propietario. No equivale por sí solo a 100 fugas: hay que contrastar permisos y finalidad antes de modificar cada vista. Esa revisión transversal sigue pendiente y no se presenta como resuelta por este incremento.

Referencia de remediación del diagnóstico: https://supabase.com/docs/guides/database/database-linter?lint=0010_security_definer_view

## Límites y siguiente prueba

Siguen pendientes el acceso con cuentas de prueba reales en dos dispositivos y los conflictos concurrentes del snapshot de Bidea. Este incremento no cambia el contrato de sincronización, el currículo, las respuestas ni la autenticación del servidor.

Para revertir el frontend se puede restaurar el despliegue previo 2.17.2 o revertir este incremento. No hay migración de datos.
