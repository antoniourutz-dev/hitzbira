# HitzBira · Corrección escrita B2–C2

Prueba del 26 de diciembre de 2026 con [cuatro textos originales y sus claves de revisión](../sustrai/idazlanak/tailerra/zuzenketak.js). Se pueden practicar sin gastar saldo en [Bilatu akatsak](https://hitzbira.vercel.app/idazlanak/tailerra/?tutorea=B2). No se enviaron datos de alumnos. La clave de cada ejercicio se preparó antes del primer pase y se excluyó de la petición.

## Qué se ha medido

Usamos la convocatoria abierta de HABE como referencia pedagógica. En [B2](https://www.habe.euskadi.eus/b2-maila-deialdi-irekia/webhabe00-edukiak/eu/) y [C1](https://www.habe.euskadi.eus/c1-maila-deialdi-irekia/webhabe00-edukiak/eu/) se revisaron adecuación (13 %), coherencia (24 %), cohesión (17 %), riqueza (20 %) y corrección (26 %). En [C2](https://www.habe.euskadi.eus/c2-maila-deialdi-irekia/webhabe00-edukiak/eu/) se separaron la mediación y la redacción especializada. Cada criterio de esta última debe alcanzar el mínimo.

Se contó una detección cuando la respuesta utilizable identificaba el problema concreto en cualquiera de sus apartados. Mencionar un tema sin detectar el error no suma. Para mediación se exigió identificar la copia literal de la frase técnica, además de detectar la alteración del plazo en su apartado correspondiente. Se cuenta una vez por problema, sin ponderar. Las explicaciones erróneas se documentan aparte. Es una evaluación interna de cobertura, sin calificación del alumno ni validación por examinadores. No estima la tasa de falsos positivos en textos correctos.

Ambos modelos recibieron las mismas instrucciones, enunciado y redacción en cada pareja. Se solicitaron explicaciones en castellano, ejemplos en euskera y hasta tres propuestas localizadas. Se usó Responses, tarifa estándar, razonamiento desactivado y un máximo de 1.850 tokens de salida. Se comparó la respuesta tras validar las citas y antes de las ayudas gramaticales locales. Hubo una generación por combinación en cada ronda. Los textos se repitieron para probar cambios, por lo que la segunda ronda no es una muestra independiente.

## Resultados de la segunda ronda

| Tarea y extensión aproximada | Luna | Terra | Hallazgo |
|---|---:|---:|---|
| B2 · Kexa · 224 palabras | 4/5 | 5/5 | Ambos localizaron la contradicción de la apertura. Luna dio por válido «bi argazki bidali dizuet». Terra propuso «dizkizuet». |
| C1 · Iritzi artikulua · 310 | 5/5 | 5/5 | Ambos cambiaron «luke» por «lituzke». Una pista de Luna confundió el objeto con el sujeto, aunque su explicación final sí distinguió ambos. |
| C2 · Bitartekotza · 149 | 3/4 | 4/4 | Ambos corrigieron el plazo y el registro. Luna señaló la jerga sin advertir que se había copiado una frase completa. |
| C2 · Txostena · 365 | 4/5 | 5/5 | Ambos vieron el salto de diez a noventa días. Luna aceptó «Aitzitik» y cuestionó «Bestalde» sin motivo claro. Terra propuso el explicativo «Izan ere». |

Luna acertó 16 de los 19 objetivos de detección. Terra acertó 19. La cobertura de Terra en estos cuatro textos no garantiza que sus sugerencias sean siempre válidas. En la primera ronda había pasado por alto las concordancias de B2 y C1. Luna había contestado en euskera en las cuatro pruebas pese a pedírsele castellano. Se reforzaron las instrucciones de idioma y el análisis separado de agente, objeto y destinatario. En la repetición las ocho revisiones principales llegaron en castellano, aunque Luna formuló el reto final del informe en euskera.

## Consumo observado

Cálculo a partir de los tokens devueltos en cada respuesta y de la [tarifa estándar](https://developers.openai.com/api/docs/pricing/). Precios en USD por millón de tokens de entrada y salida, respectivamente, de 0,10 y 0,50 para GPT-6 Luna y de 1 y 5 para GPT-6.1 Terra. Cero tokens de entrada en caché en las 16 llamadas. Importes antes de impuestos. La factura puede diferir por redondeo o ajustes de cuenta.

| Ronda | Texto | Entrada por modelo | Salida Luna | USD Luna | Salida Terra | USD Terra |
|---|---|---:|---:|---:|---:|---:|
| 1 | B2 | 1214 | 704 | 0,0004734 | 531 | 0,003869 |
| 1 | C1 | 1475 | 719 | 0,0005070 | 464 | 0,003795 |
| 1 | C2 mediación | 1164 | 691 | 0,0004619 | 528 | 0,003804 |
| 1 | C2 informe | 1648 | 793 | 0,0005613 | 477 | 0,004033 |
| 2 | B2 | 1460 | 499 | 0,0003955 | 566 | 0,004290 |
| 2 | C1 | 1721 | 581 | 0,0004626 | 578 | 0,004611 |
| 2 | C2 mediación | 1410 | 532 | 0,0004070 | 488 | 0,003850 |
| 2 | C2 informe | 1894 | 688 | 0,0005334 | 584 | 0,004814 |

Las dos rondas sumaron 0,0368681 USD. En la segunda, los promedios por texto fueron de 0,000449625 USD y 4,81 s para Luna y de 0,00439125 USD y 7,45 s para Terra. El tiempo mide la espera del servidor a OpenAI. El contador de HitzBira redondea cada petición hacia arriba al microdólar.

## Uso en el taller

El alumno puede hacer una primera revisión económica con Luna o solicitar directamente la final con Terra. Las dos opciones cuentan para el máximo de dos revisiones diarias. El taller no encadena llamadas. Luna mantiene el esquema, las consultas, las revisiones de fragmentos y la comparación entre versiones. La comprobación de plurales cubre construcciones acotadas con cantidad explícita y ciertos sustantivos y verbos. Las sugerencias conservan el original para que decida el alumno. Las cuatro prácticas tienen pistas y soluciones editoriales independientes de la IA.
