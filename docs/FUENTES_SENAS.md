# Fuentes de las descripciones de señas (guía)

Consultado el 2026-11-30 por Claude (investigación rápida, ~15 min).

## Resultado honesto

Ninguna fuente web accesible por texto describe seña por seña el alfabeto de LSM. Las ilustraciones oficiales son imágenes que no se pudieron leer automáticamente. Por eso **`src/guia/descripciones.ts` se basa en `src/lsm/data/letters.json`** (formas calibradas por el equipo con cámara). **Ninguna letra quedó verificada contra una fuente oficial.** Lo que sí se confirmó: el alfabeto tiene 27 letras (6 dinámicas: J, K, Ñ, Q, X, Z), 29 configuraciones con RR y LL, y Z es dinámica.

## Fuentes consultadas

- SEP, Nueva Escuela Mexicana, «Abecedario en Lengua de Señas Mexicana»: https://nuevaescuelamexicana.sep.gob.mx/contenido/recurso/abecedario-en-lengua-de-senas-mexicana/ (PDF: https://nuevaescuelamexicana.sep.gob.mx/api/v1/contenido/recurso/40967/derivados/pdf/). Solo ilustraciones (con flechas en algunas letras). Pie de página: «Todos los derechos reservados». No se descargó nada.
- Research in Computing Science 150(6), 2021 y 149(8), 2020 (27 letras, 6 dinámicas, 29 configuraciones): ver `src/lsm/data/SOURCES.md`.
- Wikipedia, «Lengua de señas mexicana»: https://es.wikipedia.org/wiki/Lengua_de_se%C3%B1as_mexicana. Sin descripciones de letras ni imagen del alfabeto.
- Dataset y plataforma con el alfabeto (sin texto descriptivo): https://sites.google.com/view/husseinlopeznava/lsm (remite a daktilos.cicese.mx y a hoja-daktilos-2025.pdf, que **no se revisaron**).
- Página general de abecedario (no específica de LSM) que coincide en F = círculo índice-pulgar y R = índice y medio cruzados: https://www.guiainfantil.com/articulos/educacion/aprendizaje/el-abecedario-en-lenguaje-de-signos-para-los-ninos/
- Sin acceso (PDF demasiado grande): https://sepm.tijuana.gob.mx/pdf/documentos/manuales/M-LSM_Docentes.pdf y el diccionario de SEP Educación Especial (https://educacionespecial.sep.gob.mx/storage/recursos/2023/05/xzrfl019nV-4Diccionario_lengua_%20Senas.pdf). Siguen siendo las mejores fuentes para revisar a mano.

## Estado por letra

- Coincidencia parcial con una fuente genérica (no oficial): F, R.
- Tomadas de letters.json, sin confirmar: A B C D E G H I L M N O P S T U V W Y. G, H, M, N, P, T y W vienen de demostraciones del equipo con cámara.
- Z: trayectoria de letters.json; que sea dinámica sí está confirmado por la literatura.
- Números 1 a 5: **sin fuente**. El juego los lee contando dedos extendidos (`docs/DISENO.md`, nota sobre números), por lo que las descripciones solo dicen cuántos dedos levantar. La forma exacta de LSM para 3 y 4 (si incluye el pulgar) está sin confirmar.
- Los «consejos» sobre confusiones se deducen de las formas de letters.json, no de una fuente.
- Discrepancias contra letters.json: ninguna detectada (no hubo fuente con qué contrastar). Pendiente: revisión por una persona sorda o intérprete.

## Imágenes

No se descargó ninguna. Ninguna imagen revisada tiene licencia CC0 o dominio público explícita:
- SEP: todos los derechos reservados.
- Wikimedia Commons «File:Lsm ohs00.jpg» (190x78 px, tema LSM): CC BY-SA 4.0, no cumple el criterio.

No existe `public/senas/`; la guía dibuja las manos por código.
