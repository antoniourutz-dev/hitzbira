# Ciclos de mejora de HitzBira

Cada incremento parte de la versión realmente vigente. Se observa un recorrido, se identifica una necesidad concreta, se aplica un cambio proporcionado y se comprueba tanto el resultado como los problemas que el propio cambio pueda introducir. Los puntos pendientes se conservan; publicar una versión no equivale a cerrar el lanzamiento comercial o la validación pedagógica.

## Método de trabajo

1. Revisar el flujo del alumno y el contrato existente antes de modificarlo.
2. Relacionar la necesidad observada con el análisis de producción. Separar fallo funcional, limitación, norma lingüística y preferencia de presentación.
3. Reutilizar motores, identidades, contenidos y componentes. Conservar una reversión.
4. Ejecutar pruebas de comportamiento relevantes y revisar una muestra de la interfaz. No convertir las simulaciones en evidencia de aprendizaje real.
5. Volver a analizar el cambio: lectura, móvil, teclado, datos, ayudas, corrección y efectos sobre el resto del recorrido.
6. Documentar el resultado y la siguiente necesidad concreta que quede abierta.

## Ciclos recientes

| Incremento | Necesidad observada | Cambio y segunda revisión |
|---|---|---|
| 2.18.0 | Un snapshot antiguo de otro dispositivo podía sobrescribir Bidea | Revisión transaccional y recuperación explícita. Pruebas de PostgreSQL y simulaciones; queda la aceptación con dos dispositivos y Auth reales. |
| 2.18.1 | Una actualización podía interrumpir la actividad | Activación elegida por el alumno después de guardar. Actualización real comprobada conservando fase y respuesta. |
| 2.19.0 | Objetivo poco visible y lectura poco adaptable | Objetivo del ejercicio real, preparación y ajustes dentro de la actividad. La revisión móvil detectó y corrigió el ancho ocupado por la mascota. |
| 2.20.0 | La escritura quedaba bloqueada después de recibir una propuesta | Comparación y reescritura voluntaria con primera entrega conservada. La segunda revisión eliminó el editor duplicado y corrigió el foco y Enter en desplegables. |
| 2.21.0 | Las mejoras aisladas no resolvían la impresión de prototipo | Propuesta de entrada, jerarquía del espacio de estudio, composición de lección y cuaderno con producción real del alumno. Validar el conjunto visual y el recorrido completo, sin equiparar pruebas técnicas y disposición a pagar. |

## Pendientes que este ciclo no resuelve

Validar las consignas y variantes del alcance comercial elegido; observar uso real por perfiles de alumnado; comprobar con tecnologías de asistencia; ensayar cuentas y dispositivos reales; definir público, acceso, responsable, soporte y contratación. El corrector actual solo reconoce estructuras acotadas y no evalúa íntegramente una producción libre.


### 2.21.1 — Preferencias legibles en modo oscuro

Corregido el contraste de los controles ES y Soinua en sus estados activo y hover, utilizando los colores del tema en escritorio y móvil. Detectado en la verificación pública de 2.21.0.
