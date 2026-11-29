# BIRA FORM · ART-01 · Integración de recursos existentes

Fecha: 2026-11-29. Base: `08309bb7f1677c8984ebe9bbc9dde349404f7d80`.
Rama: `ux/gaur-01-hierarchy`. Solo preview.

## Recursos aprobados: bloqueo de recuperación

La lectura de «Branch · Mejorar imagen de plataforma»
(`6b0c3adc-efe8-83eb-b072-174e40de839e`) devuelve texto, sin imágenes ni adjuntos.
También se revisaron las conversaciones «Mejorar imagen de plataforma»,
«Rediseño visual HITZBIRA» y «Valoración de marca y mascota».
No se obtuvieron los píxeles de la escena rica del bosque ni del modelo maestro
UX-09.2. El adjunto de texto HB-UI-001 describe la dirección, pero no contiene esos originales.
La búsqueda en el espacio de trabajo y en Drive localizó BIRA_ASSETS_v0_2 y
el maestro v0.2 (Drive `17sHpTECyLMexzsqpmOoyVwnrxGrqD2Ko`), no el nuevo maestro.

No se ha generado una reinterpretación, incrustado una lámina ni añadido un
binario que se presente como el diseño aprobado. La producción artística de
alta calidad solicitada permanece pendiente: se requieren ambos archivos
originales recuperables para asegurar fidelidad. No hay bloqueo de subida
demostrado: lo que falta es recuperar y verificar los originales exactos.

## Mejora aplicada y procedencia

- `adventureArtwork`: imagen HTML del capítulo activo, con los SVG ya versionados
  `assets/scenes/HB-EP-{FOREST,SHELTER,MIRROR,CAUSE}-01…05.svg`.
  También identifica correctamente las invitaciones a una nueva aventura.
- Bira sigue siendo `assets/bira/bira_02_jakin-mina_v02.svg`, independiente.
  No se modifica el personaje ni se lo presenta como el nuevo maestro.
- Fallback: paisaje CSS y Bira permanecen si falla la escena; el texto, la
  acción y los datos son HTML y siguen disponibles. Un ID desconocido usa
  `assets/scenes/gaur-bira-form.svg` (recurso anterior).
- Imágenes con dimensiones reservadas, decodificación asíncrona, prioridad de
  carga para el hero. No se añaden dependencias ni bytes de nuevas imágenes.
- La escena completa se conserva en columnas estrechas. Composición lateral
  solo cuando la columna de contenido supera 820 px. Sin movimiento añadido.
- Caché `hitzbira-unified-pwa-2.17.1-bira-form-02`: incluye el fallback que faltaba,
  las 20 escenas existentes y Bira. Actualización sin cambiar claves de datos.

## Comprobaciones

`node tests/run.cjs`: suite completa superada, incluida `tests/gaur-artwork.cjs`.
Esta última verifica los 20 capítulos, existencia de recursos, fallback,
instalación completa del precache, retirada de la caché anterior sin borrar
cachés ajenas y respuestas offline para shell, CSS, JS, Bira y las 20 escenas.
Es una prueba del service worker con red/caché controladas; no sustituye una
instalación PWA real en un teléfono.

`node --check bidea/bidea.js` y `git diff --check`: superados.
No se cambian contenidos, corrección, progreso, acciones, permisos ni Supabase.
La revisión visual y funcional en navegador se realiza sobre el preview,
porque el navegador conectado no alcanza el servidor local.

## Reversión

Revertir el commit de esta entrega con `git revert <sha>` en la misma rama.
El cambio no requiere migración de datos. La caché anterior puede reinstalarse
al volver a servir el service worker de la base; sus claves de datos no cambian.
