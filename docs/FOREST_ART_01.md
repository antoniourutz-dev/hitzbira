# Gaur · Bosque ilustrado v1

2026-11-29 · Corrección de calidad tras revisión del propietario.

Recurso nuevo producido con ImageGen e integrado en el hero funcional de
Enborreko mezua (HB-EP-FOREST-01). No es la recuperación de la lámina aprobada.
No contiene interfaz, texto funcional, botones ni personajes incrustados.
Bira v0.2 permanece en SVG como capa independiente, sin rediseñar su identidad.

## Recursos y procedencia

- `art-source/gaur-forest-v1-master.png`: original generado, 1536×1024, 3.520.617 bytes.
- `assets/scenes/gaur-forest-v1-1280.webp`: 1280×853, 332.754 bytes.
- `assets/scenes/gaur-forest-v1-768.webp`: 768×512, 141.436 bytes.
- WebP calidad 82; dos tamaños mediante picture/srcset. Solo se descarga el
  candidato seleccionado por el navegador; el original no se referencia en UI.
- SVG narrativo anterior conservado como fallback para navegadores sin WebP.
- Ambos WebP incluidos en una nueva versión de caché PWA. Datos intactos.

Prompt utilizado (herramienta integrada ImageGen): ilustración individual de
bosque vasco, fondo de animación 2D pintado, roble que enmarca la izquierda,
sendero dorado hacia colinas de fondo, tronco con musgo y papel sin letras a
la derecha, arroyo turquesa, helechos y flores, luz cálida y profundidad
atmosférica; hueco despejado en el sendero inferior izquierdo para Bira;
composición válida para recorte 16:9; sin personajes, interfaz ni tipografía.

## Integración y límites

Se mantiene la selección narrativa de cada capítulo. El nuevo arte solo
sustituye la portada de FOREST-01; no se aplica un tronco a las demás escenas.
El hero usa recorte 16:9 con el personaje a la izquierda y el mensaje a la
derecha. El texto queda sobre una superficie sólida. Se elimina de Gaur la
miniatura decorativa repetida de Jolastokia para concentrar el arte en el hero;
los juegos y sus acciones permanecen disponibles.

`node tests/run.cjs`, sintaxis y diff: superados. La suite incluye el precache y
respuestas offline de ambos WebP, selección por capítulo y fallback SVG.
No se modifica producción ni Supabase. Revertir el commit de esta entrega
restaura la implementación anterior, sin migraciones.
