# Práctica 14 · Tu laboratorio de IA local

**Ampliación de Sistemas Informáticos (ASI) · 2.º DAM · Grupo 1**

Documentación individual de los experimentos que hicimos en clase con LM Studio en un Mac con Apple M4. Comparamos dos cuantizaciones de Gemma 4 E2B en formato GGUF, Q4_K_M y Q8_0. Las pruebas estudian memoria, velocidad de generación, tiempo de espera, muestreo y uso de documentos.

**Autoría individual** de un estudiante del grupo 1 de Desarrollo de Aplicaciones Multiplataforma. Las [normas comunes](https://mosqueteroweb.github.io/IAconceptos/practicas/segunda-parte/#como-se-entrega) reservan el nombre y los apellidos para la portada del PDF. Por ese motivo se omiten en la documentación pública.

## Abrir la web

Abre `index.html` con JavaScript activado en un navegador moderno. Todos los recursos de la interfaz son locales. No hacen falta LM Studio, una cuenta, claves, instalaciones ni compilación.

Si el navegador restringe los archivos locales, ejecuta desde la carpeta del proyecto este comando con Python 3 disponible.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Visita [localhost en el puerto 3000](http://127.0.0.1:3000/) en la misma máquina. Puedes detener el servidor con Ctrl+C. La copia automática del prompt necesita un contexto seguro, como HTTPS o localhost, y permiso del navegador. Si falla, la página selecciona el texto para copiarlo manualmente.

## Recorrido

| Apartado | Qué se puede consultar |
| --- | --- |
| 01. Hardware | Procesador, memoria compartida, aceleración Metal y configuración de LM Studio. |
| 02. Carga de modelos | Estimaciones de memoria para 4096 y 32 768 tokens, ajustes y cuatro capturas. |
| 03. Benchmark | Medias por pregunta y globales, extremos, dos gráficas y tabla filtrable de 30 ejecuciones con 60 mediciones. |
| 04. Muestreo | Cuatro comienzos de cuento sobre un paraguas roto. Se pueden comparar dos y resaltar el tramo diferente. |
| 05. Documentos | Respuestas registradas y comprobaciones con los artículos del reglamento del planetario. |
| 06. Presets | Instrucción de sistema del preset Programador, copia al portapapeles y captura original. |
| 07. Experimento | Efecto de reducir a la mitad las capas asignadas a la GPU en Q4. |
| 08. Análisis final | Elección individual de modelo para una tarea concreta, límites del estudio, uso de IA y fuentes. |

El índice lateral indica el apartado activo y el progreso de lectura. En pantallas pequeñas se abre desde la cabecera. Los valores de las gráficas se consultan con el puntero, el teclado o un toque. Las tablas anchas se desplazan dentro de su contenedor. Al abrir una captura se puede ampliar, ajustar a la pantalla y cerrar con Escape, el botón de cierre o un clic en el exterior.

## Estructura y decisiones técnicas

```text
asi-practica-14/
├── index.html              Contenido académico y estructura HTML5
├── css/styles.css          Diseño adaptable, foco y movimiento reducido
├── js/
│   ├── data.js             Registros de clase, preguntas y cálculos
│   ├── charts.js           Tablas, gráficas SVG y barras de comparación
│   ├── main.js             Navegación, lectores, portapapeles y galería
│   └── sphere.js           Ilustración de portada en Canvas
├── assets/
│   ├── images/             Seis PNG originales de LM Studio
│   ├── icons/              Símbolo SVG del laboratorio
│   └── fonts/              Fuentes WOFF2 y sus licencias
├── .gitignore
└── README.md
```

La web usa HTML, CSS y JavaScript sin frameworks. Las etiquetas `script` con `defer` mantienen el orden de carga sin pedir datos a un servidor. La esfera se dibuja una vez y las animaciones de entrada respetan la preferencia de movimiento reducido. Las ilustraciones del procesador y del reparto de capas son explicativas.

Las fuentes locales son Space Grotesk, Inter y JetBrains Mono, distribuidas por [Fontsource](https://fontsource.org/) bajo SIL Open Font License. Sus licencias están junto a los archivos. Los iconos se dibujan con SVG.

### Lectura de las cifras

- Cada pregunta tiene tres ejecuciones por modelo. La media global usa las quince mediciones originales de cada métrica y modelo, sin descartar valores atípicos. Solo se redondea al mostrar los resultados.
- El aumento relativo de velocidad se calcula como `(Q4 − Q8) / Q8 × 100`. La reducción de latencia usa `(Q8 − Q4) / Q8 × 100`. En ambos casos se toman las medias globales.
- Para GPU Offload se usa `(normal − mitad) / normal × 100`. Es una prueba independiente del benchmark.
- La memoria de GPU indicada por LM Studio forma parte de la memoria unificada. Los datos de carga son estimaciones. El número de capas asignadas a la GPU también cambia entre cuantizaciones.

## Fuentes y evidencias

Se consultó el [código fuente oficial de IAconceptos](https://github.com/mosqueteroweb/IAconceptos) de MosqueteroWeb, bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es).

- [Práctica 14](https://github.com/mosqueteroweb/IAconceptos/blob/main/docs/practicas/practica-14.md) y [normas comunes](https://github.com/mosqueteroweb/IAconceptos/blob/main/docs/practicas/segunda-parte.md). Del enunciado proceden la ficha del grupo 1, las cinco preguntas del benchmark y el reglamento ficticio. El ejemplo resuelto solo se utilizó como guía para organizar la comparación.
- Módulos [9, hardware](https://github.com/mosqueteroweb/IAconceptos/blob/main/docs/09-hardware.md), [12, inferencia](https://github.com/mosqueteroweb/IAconceptos/blob/main/docs/12-inferencia.md), [14, IA local](https://github.com/mosqueteroweb/IAconceptos/blob/main/docs/14-ia-local.md) y [19, cuantización](https://github.com/mosqueteroweb/IAconceptos/blob/main/docs/19-cuantizacion.md) para las explicaciones teóricas.
- El registro facilitado por el grupo aporta las mediciones, los cuentos, el contenido de las respuestas y la prueba de GPU Offload. Las seis capturas PNG de `assets/images/` documentan el hardware, cuatro configuraciones de carga y el preset. Se usan sin editar. El prompt conserva la ortografía original.

Se utilizó Codex de OpenAI para desarrollar y probar la web, calcular estadísticas y preparar la redacción a partir de los registros. La revisión de las fuentes permitió precisar el objeto del cuento, distinguir los ajustes prescritos de los visibles y corregir la interpretación de la pregunta D. El análisis individual y la declaración de uso de IA requieren la revisión del alumno antes de la entrega.

## Límites y evidencias pendientes

- Las normas piden capturas completas con la fecha y la hora del sistema. Los seis PNG disponibles solo muestran paneles. Faltan además las capturas de los apartados 05 y 07. Antes de entregar se deben revisar los originales completos para evitar divulgar usuarios o claves.
- El artículo 7 responde a la pregunta D. Por tanto, queda pendiente la prueba de una pregunta cuya respuesta no figure en el documento. La respuesta C se conserva y se explica el error de razonamiento.
- Las capturas no acreditan Think desactivado ni la temperatura del benchmark. Tampoco consta el prompt literal del cuento, el Top K de las tres primeras pruebas, una respuesta de prueba del preset o el número de capas del ensayo de GPU Offload. El panel del preset muestra cambios sin guardar.
- El rendimiento medido en este equipo no permite comparar por sí solo la calidad de las respuestas. No se repitieron experimentos ni se añadieron resultados del ejemplo del profesor.

## Compatibilidad con GitHub Pages

El sitio es estático y utiliza rutas relativas. Se ha probado por HTTP bajo el prefijo `/asi-practica-14/`. La carpeta raíz contiene el punto de entrada `index.html`. La publicación queda pendiente de la revisión del alumno. El profesor exige [validación en clase](https://mosqueteroweb.github.io/IAconceptos/practicas/practica-14/#validacion-en-clase) antes de subir la entrega.

[Enunciado oficial](https://mosqueteroweb.github.io/IAconceptos/practicas/practica-14/) · [Repositorio del proyecto](https://github.com/ppv120904-code/asi-practica-14)
