# Experimentos de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Plan experimental y resultados preliminares

## 1. Objetivo

Evaluar experimentalmente las alternativas tecnológicas y pedagógicas del proyecto para seleccionar aquellas que proporcionen la mayor efectividad con la menor complejidad y consumo de recursos.

## 2. Principios experimentales

- Comparar alternativas bajo condiciones equivalentes.
- Utilizar entradas idénticas cuando corresponda.
- Registrar resultados correctos, incorrectos y no resueltos.
- Conservar los archivos utilizados durante las pruebas.
- Registrar las versiones de las herramientas.
- Documentar errores y limitaciones.
- Evitar seleccionar tecnologías utilizando únicamente pruebas favorables.
- Separar las pruebas de desarrollo de las pruebas independientes de evaluación.
- No presentar estimaciones como mediciones reales.
- No modificar el producto definitivo durante experimentos aislados.

## 3. Registro de experimentos

Cada experimento deberá contener:

| Campo | Descripción |
|---|---|
| Identificador | Código único del experimento. |
| Fecha | Fecha de ejecución. |
| Hipótesis | Resultado esperado antes de ejecutar la prueba. |
| Alternativas | Tecnologías o algoritmos comparados. |
| Entorno | Sistema operativo, hardware y versiones. |
| Datos de entrada | Archivos y casos utilizados. |
| Procedimiento | Pasos necesarios para reproducir la prueba. |
| Métricas | Indicadores evaluados. |
| Resultados | Mediciones obtenidas. |
| Evidencia | Archivos, registros o capturas. |
| Limitaciones | Factores que restringen las conclusiones. |
| Decisión | Alternativa seleccionada o pendiente. |

## 4. EXP-01. Análisis lingüístico

### Objetivo

Comparar reglas lingüísticas propias con es-compromise para identificar cuál proporciona una mejor relación entre precisión, cobertura, rendimiento y complejidad.

### Alternativas

- Reglas propias mediante JavaScript.
- es-compromise.
- Combinación de ambas alternativas, si resulta conveniente.

### Casos iniciales

1. El perro corre hacia el gato.
2. El gato salta sobre una caja.
3. El pájaro vuela hacia el árbol.
4. El volcán expulsa lava.
5. El hombre empuja una caja.
6. El servidor envía información a la base de datos.
7. La base de datos devuelve información al servidor.
8. El perro no corre hacia el gato.
9. El perro corre porque tiene miedo.
10. El servidor guarda archivos para evitar pérdidas.
11. Ayer el perro corrió hacia el gato.
12. Si el servidor falla, la aplicación deja de responder.
13. El gato que vio al perro saltó.
14. El perro corre hacia el gato y el gato salta sobre una caja.
15. Los perros corren hacia los gatos.
16. La empresa reduce sus costos.

Estos casos constituyen un conjunto inicial de desarrollo. Deberá construirse un conjunto independiente de evaluación.

### Información esperada

- Participantes.
- Acciones.
- Objetos.
- Destinos.
- Receptores.
- Negaciones.
- Condiciones.
- Causas.
- Propósitos.
- Referencias temporales.
- Referencias espaciales.
- Orden de las acciones.

### Métricas

- Porcentaje de interpretaciones correctas.
- Porcentaje de interpretaciones incorrectas.
- Porcentaje de casos no resueltos.
- Precisión por tipo de relación.
- Tiempo de procesamiento.
- Consumo de memoria.
- Tamaño de dependencias.
- Complejidad de integración.

### Resultados preliminares anteriores

Una prueba de reglas propias sobre 16 oraciones registró 14 resultados correctos y 2 incorrectos.

Porcentaje de aciertos: 87,5 %.

Tiempo mediano informado para 10.000 análisis: 10,407 ms.

Los casos problemáticos correspondieron a estructuras condicionales y oraciones subordinadas relativas.

La comparación con es-compromise no pudo completarse debido a un problema de acceso a npm.

El conjunto exacto y los resultados originales deberán recuperarse antes de comparar directamente estas mediciones con nuevas ejecuciones.

### Estado

Incompleto.

No existe todavía una decisión definitiva sobre el analizador lingüístico.

## 5. EXP-02. Segmentación

### Objetivo

Determinar qué mecanismo separa correctamente palabras y oraciones en español.

### Alternativas

- Intl.Segmenter.
- Expresiones regulares.
- Segmentación híbrida.

### Casos

- Oraciones simples.
- Párrafos extensos.
- Abreviaturas.
- Números decimales.
- Interrogaciones.
- Exclamaciones.
- Saltos de línea.
- Palabras con tildes.

### Métricas

- Límites de oración correctos.
- Límites de palabra correctos.
- Conservación de posiciones originales.
- Tiempo de procesamiento.
- Complejidad.

### Estado

Pendiente.

## 6. EXP-03. Estructuras de búsqueda

### Objetivo

Seleccionar una estructura eficiente para recuperar conceptos y asociaciones visuales.

### Alternativas

- Map.
- Objetos indexados.
- Trie.
- Otras estructuras cuando exista una necesidad justificada.

### Resultados preliminares anteriores

Prueba con 10.000 conceptos sintéticos y 100.000 consultas exactas.

| Alternativa | Tiempo mediano |
|---|---:|
| Map | 3,186 ms |
| Trie | 10,339 ms |

Se utilizaron 11 repeticiones medidas después del calentamiento.

Map presentó una ventaja aproximada de 3,25 veces en esta prueba.

### Limitaciones

- Datos sintéticos.
- Búsquedas exactas.
- No se midió el consumo de memoria.
- No se evaluaron búsquedas por prefijos.
- No se evaluó el comportamiento con un catálogo lingüístico real.

### Decisión provisional

Utilizar Map como candidato principal para búsquedas exactas.

### Estado

Preliminar. Requiere reproducción.

## 7. EXP-04. Formatos gráficos

### Objetivo

Comparar formatos gráficos considerando almacenamiento, calidad visual, facilidad de manipulación y rendimiento.

### Alternativas

- SVG.
- PNG.
- Spritesheets.
- Otros formatos cuando resulte conveniente.

### Resultados preliminares anteriores

Prueba con una silueta de perro de 240 × 120 píxeles.

| Formato | Tamaño |
|---|---:|
| SVG | 253 bytes |
| PNG | 3.014 bytes |
| Spritesheet | 5.626 bytes |

El archivo SVG ocupó aproximadamente un 91,6 % menos que el PNG.

### Limitaciones

- Se utilizó una figura sencilla.
- El spritesheet contenía ocho fotogramas idénticos.
- No se evaluó una animación corporal real.
- No se midió el rendimiento de renderizado en un navegador.
- Los resultados no pueden generalizarse a gráficos complejos.

### Decisión provisional

Evaluar SVG para objetos y transformaciones simples, y spritesheets para movimientos corporales previamente diseñados.

### Estado

Preliminar.

## 8. EXP-05. Movimientos corporales reutilizables

### Objetivo

Comprobar si los personajes disponibles pueden ejecutar movimientos corporales compatibles con las acciones identificadas.

### Recursos candidatos

- Pet Dogs Pack.
- Pet Cats Pack.
- Bird.
- 1BIT Dog Puppy.
- Pixel Cat Animation Set.

### Acciones iniciales

- Caminar.
- Correr.
- Saltar.
- Volar.
- Detenerse.

### Métricas

- Reconocimiento visual del personaje.
- Reconocimiento de la acción.
- Compatibilidad de movimientos.
- Cantidad de fotogramas.
- Almacenamiento.
- Fluidez.
- Facilidad de integración.

### Estado

Pendiente.

## 9. EXP-06. Motores de animación

### Objetivo

Determinar si las funcionalidades nativas del navegador son suficientes para ejecutar las animaciones requeridas.

### Alternativas

- CSS Animations.
- Web Animations API.
- Anime.js.
- Motores gráficos externos, si resultan necesarios.

### Pruebas

- Desplazamiento.
- Rotación.
- Escalado.
- Saltos.
- Secuencias temporales.
- Animaciones simultáneas.
- Pausa.
- Reanudación.
- Cancelación.

### Métricas

- Fotogramas por segundo.
- Tiempo de procesamiento por fotograma.
- Consumo de CPU.
- Consumo de memoria.
- Tamaño de dependencias.
- Complejidad de implementación.

### Estado

Pendiente.

## 10. EXP-07. Composición automática de escenas

### Objetivo

Construir escenas mediante la combinación automática de participantes, acciones, objetos y relaciones.

### Casos

- Perro que corre hacia un gato.
- Gato que salta sobre una caja.
- Hombre que empuja una caja.
- Servidor que envía información a una base de datos.
- Base de datos que devuelve información al servidor.
- Secuencia de acciones con participantes compartidos.

### Resultados esperados

- Identificar los participantes correctos.
- Mantener la dirección de las acciones.
- Sincronizar los movimientos.
- Reutilizar los recursos.
- Mantener la continuidad narrativa.
- Evitar relaciones inventadas.

### Estado

Pendiente.

## 11. EXP-08. Superposición frente al texto

### Objetivo

Comprobar que las escenas pueden reproducirse frente al fragmento leído sin modificar permanentemente el texto original.

### Tecnologías candidatas

- DOM Range.
- CSS Positioning.
- IntersectionObserver.
- ResizeObserver.
- MutationObserver.

### Casos

- Texto distribuido en múltiples líneas.
- Desplazamiento vertical.
- Cambio de tamaño de ventana.
- Cambio de escala del navegador.
- Modificación dinámica del contenido.
- Activación y desactivación de escenas.

### Métricas

- Alineación visual.
- Latencia de actualización.
- Conservación del texto.
- Interferencia con la lectura.
- Estabilidad.
- Consumo de recursos.

### Estado

Pendiente.

## 12. EXP-09. Rendimiento

### Objetivo

Establecer una línea base cuantitativa del rendimiento del sistema.

### Métricas

- Memoria RAM.
- Utilización de CPU.
- Utilización de GPU.
- Almacenamiento.
- Tiempo de inicialización.
- Latencia de análisis lingüístico.
- Latencia de recuperación de recursos.
- Latencia de composición.
- Latencia hasta el inicio de la animación.
- Fotogramas por segundo.
- Tiempo de procesamiento por fotograma.
- Recursos liberados al finalizar una escena.

### Condiciones

- Diferentes cantidades de conceptos.
- Diferentes longitudes de texto.
- Diferentes cantidades de participantes.
- Animaciones simultáneas.
- Sesiones prolongadas.
- Funcionamiento sin conexión.

### Estado

Pendiente.

Los límites cuantitativos se establecerán después de obtener mediciones reproducibles.

## 13. EXP-10. Efectividad pedagógica

### Objetivo

Determinar si Lectura_Veloz mejora realmente la comprensión y la retención de información.

### Modalidades

- Lectura tradicional.
- Lectura con palabras destacadas.
- Lectura con escenas visuales animadas.

### Métricas

- Comprensión inmediata.
- Respuestas correctas.
- Tiempo de comprensión.
- Cantidad de relecturas.
- Conceptos comprendidos por minuto.
- Retención después de 24 horas.
- Retención después de 7 días.
- Retención después de 30 días.
- Distracción percibida.
- Esfuerzo mental percibido.

### Procedimiento

- Seleccionar textos comparables.
- Evaluar los conocimientos previos.
- Alternar el orden de las modalidades.
- Utilizar preguntas equivalentes.
- Registrar las revisiones realizadas.
- Evitar confundir familiaridad con comprensión.
- Registrar resultados individuales.

### Estado

Pendiente.

No existe todavía evidencia experimental suficiente para afirmar que el producto mejora el aprendizaje.

## 14. EXP-11. Caligramas

### Objetivo

Evaluar si las letras de una palabra pueden formar una figura reconocible sin perder su identidad textual.

### Resultados preliminares anteriores

| Palabra | Cobertura geométrica aproximada |
|---|---:|
| PERRO | 49,6 % |
| GATO | 40,2 % |
| PEZ | 45,8 % |
| ÁRBOL | 50,0 % |
| AVIÓN | 48,3 % |

Se conservaron las letras y su orden mediante un mecanismo de distribución geométrica.

Sin embargo, los resultados visuales no alcanzaron el nivel de reconocimiento esperado.

La cobertura geométrica no equivale a reconocimiento visual.

### Alternativas futuras

- Esqueletización de siluetas.
- Descomposición de formas.
- Distribución mediante estructuras anatómicas.
- Deformaciones vectoriales.
- Almacenamiento de diseños previamente generados.

### Decisión provisional

Mantener los caligramas como investigación experimental independiente del MVP.

### Estado

Preliminar. Resultado visual insuficiente.

## 15. Protocolo de comparación

Para las pruebas de rendimiento se deberá:

1. Registrar el entorno.
2. Utilizar los mismos datos de entrada.
3. Separar el tiempo de inicialización del tiempo de ejecución.
4. Realizar ejecuciones de calentamiento.
5. Repetir las mediciones.
6. Registrar la mediana y la variabilidad.
7. Conservar los resultados individuales.
8. Documentar errores.
9. Repetir las pruebas cuando cambien las condiciones.
10. Justificar cualquier decisión tecnológica.

## 16. Organización propuesta

Los experimentos se mantendrán separados del código definitivo.

Estructura conceptual:

    experiments/
        exp01_linguistica/
        exp02_segmentacion/
        exp03_busqueda/
        exp04_formatos/
        exp05_movimientos/
        exp06_animaciones/
        exp07_escenas/
        exp08_superposicion/
        exp09_rendimiento/
        exp10_aprendizaje/
        exp11_caligramas/

Cada experimento podrá contener:

- README.md.
- Código experimental.
- Datos de entrada.
- Resultados.
- Evidencias.
- Instrucciones de reproducción.

Las carpetas se crearán únicamente cuando sea necesario ejecutar el experimento correspondiente.

## 17. Criterios para seleccionar tecnologías

Una alternativa podrá incorporarse al producto cuando:

- Cumpla las restricciones del proyecto.
- Proporcione la funcionalidad requerida.
- Presente resultados reproducibles.
- Disponga de una licencia compatible.
- No introduzca complejidad injustificada.
- No dependa de modelos de inteligencia artificial durante la ejecución.
- Mantenga la fidelidad semántica.

## 18. Estado general

| Experimento | Estado |
|---|---|
| EXP-01 | Incompleto |
| EXP-02 | Pendiente |
| EXP-03 | Preliminar |
| EXP-04 | Preliminar |
| EXP-05 | Pendiente |
| EXP-06 | Pendiente |
| EXP-07 | Pendiente |
| EXP-08 | Pendiente |
| EXP-09 | Pendiente |
| EXP-10 | Pendiente |
| EXP-11 | Preliminar |

Los resultados anteriores deberán reproducirse y acompañarse de evidencia antes de aprobar decisiones tecnológicas definitivas.

Ningún experimento se considera completamente validado para el producto en esta versión.# Experimentos de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Plan experimental y resultados preliminares

## 1. Objetivo

Evaluar experimentalmente las alternativas tecnológicas y pedagógicas del proyecto para seleccionar aquellas que proporcionen la mayor efectividad con la menor complejidad y consumo de recursos.

## 2. Principios experimentales

- Comparar alternativas bajo condiciones equivalentes.
- Utilizar entradas idénticas cuando corresponda.
- Registrar resultados correctos, incorrectos y no resueltos.
- Conservar los archivos utilizados durante las pruebas.
- Registrar las versiones de las herramientas.
- Documentar errores y limitaciones.
- Evitar seleccionar tecnologías utilizando únicamente pruebas favorables.
- Separar las pruebas de desarrollo de las pruebas independientes de evaluación.
- No presentar estimaciones como mediciones reales.
- No modificar el producto definitivo durante experimentos aislados.

## 3. Registro de experimentos

Cada experimento deberá contener:

| Campo | Descripción |
|---|---|
| Identificador | Código único del experimento. |
| Fecha | Fecha de ejecución. |
| Hipótesis | Resultado esperado antes de ejecutar la prueba. |
| Alternativas | Tecnologías o algoritmos comparados. |
| Entorno | Sistema operativo, hardware y versiones. |
| Datos de entrada | Archivos y casos utilizados. |
| Procedimiento | Pasos necesarios para reproducir la prueba. |
| Métricas | Indicadores evaluados. |
| Resultados | Mediciones obtenidas. |
| Evidencia | Archivos, registros o capturas. |
| Limitaciones | Factores que restringen las conclusiones. |
| Decisión | Alternativa seleccionada o pendiente. |

## 4. EXP-01. Análisis lingüístico

### Objetivo

Comparar reglas lingüísticas propias con es-compromise para identificar cuál proporciona una mejor relación entre precisión, cobertura, rendimiento y complejidad.

### Alternativas

- Reglas propias mediante JavaScript.
- es-compromise.
- Combinación de ambas alternativas, si resulta conveniente.

### Casos iniciales

1. El perro corre hacia el gato.
2. El gato salta sobre una caja.
3. El pájaro vuela hacia el árbol.
4. El volcán expulsa lava.
5. El hombre empuja una caja.
6. El servidor envía información a la base de datos.
7. La base de datos devuelve información al servidor.
8. El perro no corre hacia el gato.
9. El perro corre porque tiene miedo.
10. El servidor guarda archivos para evitar pérdidas.
11. Ayer el perro corrió hacia el gato.
12. Si el servidor falla, la aplicación deja de responder.
13. El gato que vio al perro saltó.
14. El perro corre hacia el gato y el gato salta sobre una caja.
15. Los perros corren hacia los gatos.
16. La empresa reduce sus costos.

Estos casos constituyen un conjunto inicial de desarrollo. Deberá construirse un conjunto independiente de evaluación.

### Información esperada

- Participantes.
- Acciones.
- Objetos.
- Destinos.
- Receptores.
- Negaciones.
- Condiciones.
- Causas.
- Propósitos.
- Referencias temporales.
- Referencias espaciales.
- Orden de las acciones.

### Métricas

- Porcentaje de interpretaciones correctas.
- Porcentaje de interpretaciones incorrectas.
- Porcentaje de casos no resueltos.
- Precisión por tipo de relación.
- Tiempo de procesamiento.
- Consumo de memoria.
- Tamaño de dependencias.
- Complejidad de integración.

### Resultados preliminares anteriores

Una prueba de reglas propias sobre 16 oraciones registró 14 resultados correctos y 2 incorrectos.

Porcentaje de aciertos: 87,5 %.

Tiempo mediano informado para 10.000 análisis: 10,407 ms.

Los casos problemáticos correspondieron a estructuras condicionales y oraciones subordinadas relativas.

La comparación con es-compromise no pudo completarse debido a un problema de acceso a npm.

El conjunto exacto y los resultados originales deberán recuperarse antes de comparar directamente estas mediciones con nuevas ejecuciones.

### Estado

Incompleto.

No existe todavía una decisión definitiva sobre el analizador lingüístico.

## 5. EXP-02. Segmentación

### Objetivo

Determinar qué mecanismo separa correctamente palabras y oraciones en español.

### Alternativas

- Intl.Segmenter.
- Expresiones regulares.
- Segmentación híbrida.

### Casos

- Oraciones simples.
- Párrafos extensos.
- Abreviaturas.
- Números decimales.
- Interrogaciones.
- Exclamaciones.
- Saltos de línea.
- Palabras con tildes.

### Métricas

- Límites de oración correctos.
- Límites de palabra correctos.
- Conservación de posiciones originales.
- Tiempo de procesamiento.
- Complejidad.

### Estado

Pendiente.

## 6. EXP-03. Estructuras de búsqueda

### Objetivo

Seleccionar una estructura eficiente para recuperar conceptos y asociaciones visuales.

### Alternativas

- Map.
- Objetos indexados.
- Trie.
- Otras estructuras cuando exista una necesidad justificada.

### Resultados preliminares anteriores

Prueba con 10.000 conceptos sintéticos y 100.000 consultas exactas.

| Alternativa | Tiempo mediano |
|---|---:|
| Map | 3,186 ms |
| Trie | 10,339 ms |

Se utilizaron 11 repeticiones medidas después del calentamiento.

Map presentó una ventaja aproximada de 3,25 veces en esta prueba.

### Limitaciones

- Datos sintéticos.
- Búsquedas exactas.
- No se midió el consumo de memoria.
- No se evaluaron búsquedas por prefijos.
- No se evaluó el comportamiento con un catálogo lingüístico real.

### Decisión provisional

Utilizar Map como candidato principal para búsquedas exactas.

### Estado

Preliminar. Requiere reproducción.

## 7. EXP-04. Formatos gráficos

### Objetivo

Comparar formatos gráficos considerando almacenamiento, calidad visual, facilidad de manipulación y rendimiento.

### Alternativas

- SVG.
- PNG.
- Spritesheets.
- Otros formatos cuando resulte conveniente.

### Resultados preliminares anteriores

Prueba con una silueta de perro de 240 × 120 píxeles.

| Formato | Tamaño |
|---|---:|
| SVG | 253 bytes |
| PNG | 3.014 bytes |
| Spritesheet | 5.626 bytes |

El archivo SVG ocupó aproximadamente un 91,6 % menos que el PNG.

### Limitaciones

- Se utilizó una figura sencilla.
- El spritesheet contenía ocho fotogramas idénticos.
- No se evaluó una animación corporal real.
- No se midió el rendimiento de renderizado en un navegador.
- Los resultados no pueden generalizarse a gráficos complejos.

### Decisión provisional

Evaluar SVG para objetos y transformaciones simples, y spritesheets para movimientos corporales previamente diseñados.

### Estado

Preliminar.

## 8. EXP-05. Movimientos corporales reutilizables

### Objetivo

Comprobar si los personajes disponibles pueden ejecutar movimientos corporales compatibles con las acciones identificadas.

### Recursos candidatos

- Pet Dogs Pack.
- Pet Cats Pack.
- Bird.
- 1BIT Dog Puppy.
- Pixel Cat Animation Set.

### Acciones iniciales

- Caminar.
- Correr.
- Saltar.
- Volar.
- Detenerse.

### Métricas

- Reconocimiento visual del personaje.
- Reconocimiento de la acción.
- Compatibilidad de movimientos.
- Cantidad de fotogramas.
- Almacenamiento.
- Fluidez.
- Facilidad de integración.

### Estado

Pendiente.

## 9. EXP-06. Motores de animación

### Objetivo

Determinar si las funcionalidades nativas del navegador son suficientes para ejecutar las animaciones requeridas.

### Alternativas

- CSS Animations.
- Web Animations API.
- Anime.js.
- Motores gráficos externos, si resultan necesarios.

### Pruebas

- Desplazamiento.
- Rotación.
- Escalado.
- Saltos.
- Secuencias temporales.
- Animaciones simultáneas.
- Pausa.
- Reanudación.
- Cancelación.

### Métricas

- Fotogramas por segundo.
- Tiempo de procesamiento por fotograma.
- Consumo de CPU.
- Consumo de memoria.
- Tamaño de dependencias.
- Complejidad de implementación.

### Estado

Pendiente.

## 10. EXP-07. Composición automática de escenas

### Objetivo

Construir escenas mediante la combinación automática de participantes, acciones, objetos y relaciones.

### Casos

- Perro que corre hacia un gato.
- Gato que salta sobre una caja.
- Hombre que empuja una caja.
- Servidor que envía información a una base de datos.
- Base de datos que devuelve información al servidor.
- Secuencia de acciones con participantes compartidos.

### Resultados esperados

- Identificar los participantes correctos.
- Mantener la dirección de las acciones.
- Sincronizar los movimientos.
- Reutilizar los recursos.
- Mantener la continuidad narrativa.
- Evitar relaciones inventadas.

### Estado

Pendiente.

## 11. EXP-08. Superposición frente al texto

### Objetivo

Comprobar que las escenas pueden reproducirse frente al fragmento leído sin modificar permanentemente el texto original.

### Tecnologías candidatas

- DOM Range.
- CSS Positioning.
- IntersectionObserver.
- ResizeObserver.
- MutationObserver.

### Casos

- Texto distribuido en múltiples líneas.
- Desplazamiento vertical.
- Cambio de tamaño de ventana.
- Cambio de escala del navegador.
- Modificación dinámica del contenido.
- Activación y desactivación de escenas.

### Métricas

- Alineación visual.
- Latencia de actualización.
- Conservación del texto.
- Interferencia con la lectura.
- Estabilidad.
- Consumo de recursos.

### Estado

Pendiente.

## 12. EXP-09. Rendimiento

### Objetivo

Establecer una línea base cuantitativa del rendimiento del sistema.

### Métricas

- Memoria RAM.
- Utilización de CPU.
- Utilización de GPU.
- Almacenamiento.
- Tiempo de inicialización.
- Latencia de análisis lingüístico.
- Latencia de recuperación de recursos.
- Latencia de composición.
- Latencia hasta el inicio de la animación.
- Fotogramas por segundo.
- Tiempo de procesamiento por fotograma.
- Recursos liberados al finalizar una escena.

### Condiciones

- Diferentes cantidades de conceptos.
- Diferentes longitudes de texto.
- Diferentes cantidades de participantes.
- Animaciones simultáneas.
- Sesiones prolongadas.
- Funcionamiento sin conexión.

### Estado

Pendiente.

Los límites cuantitativos se establecerán después de obtener mediciones reproducibles.

## 13. EXP-10. Efectividad pedagógica

### Objetivo

Determinar si Lectura_Veloz mejora realmente la comprensión y la retención de información.

### Modalidades

- Lectura tradicional.
- Lectura con palabras destacadas.
- Lectura con escenas visuales animadas.

### Métricas

- Comprensión inmediata.
- Respuestas correctas.
- Tiempo de comprensión.
- Cantidad de relecturas.
- Conceptos comprendidos por minuto.
- Retención después de 24 horas.
- Retención después de 7 días.
- Retención después de 30 días.
- Distracción percibida.
- Esfuerzo mental percibido.

### Procedimiento

- Seleccionar textos comparables.
- Evaluar los conocimientos previos.
- Alternar el orden de las modalidades.
- Utilizar preguntas equivalentes.
- Registrar las revisiones realizadas.
- Evitar confundir familiaridad con comprensión.
- Registrar resultados individuales.

### Estado

Pendiente.

No existe todavía evidencia experimental suficiente para afirmar que el producto mejora el aprendizaje.

## 14. EXP-11. Caligramas

### Objetivo

Evaluar si las letras de una palabra pueden formar una figura reconocible sin perder su identidad textual.

### Resultados preliminares anteriores

| Palabra | Cobertura geométrica aproximada |
|---|---:|
| PERRO | 49,6 % |
| GATO | 40,2 % |
| PEZ | 45,8 % |
| ÁRBOL | 50,0 % |
| AVIÓN | 48,3 % |

Se conservaron las letras y su orden mediante un mecanismo de distribución geométrica.

Sin embargo, los resultados visuales no alcanzaron el nivel de reconocimiento esperado.

La cobertura geométrica no equivale a reconocimiento visual.

### Alternativas futuras

- Esqueletización de siluetas.
- Descomposición de formas.
- Distribución mediante estructuras anatómicas.
- Deformaciones vectoriales.
- Almacenamiento de diseños previamente generados.

### Decisión provisional

Mantener los caligramas como investigación experimental independiente del MVP.

### Estado

Preliminar. Resultado visual insuficiente.

## 15. Protocolo de comparación

Para las pruebas de rendimiento se deberá:

1. Registrar el entorno.
2. Utilizar los mismos datos de entrada.
3. Separar el tiempo de inicialización del tiempo de ejecución.
4. Realizar ejecuciones de calentamiento.
5. Repetir las mediciones.
6. Registrar la mediana y la variabilidad.
7. Conservar los resultados individuales.
8. Documentar errores.
9. Repetir las pruebas cuando cambien las condiciones.
10. Justificar cualquier decisión tecnológica.

## 16. Organización propuesta

Los experimentos se mantendrán separados del código definitivo.

Estructura conceptual:

    experiments/
        exp01_linguistica/
        exp02_segmentacion/
        exp03_busqueda/
        exp04_formatos/
        exp05_movimientos/
        exp06_animaciones/
        exp07_escenas/
        exp08_superposicion/
        exp09_rendimiento/
        exp10_aprendizaje/
        exp11_caligramas/

Cada experimento podrá contener:

- README.md.
- Código experimental.
- Datos de entrada.
- Resultados.
- Evidencias.
- Instrucciones de reproducción.

Las carpetas se crearán únicamente cuando sea necesario ejecutar el experimento correspondiente.

## 17. Criterios para seleccionar tecnologías

Una alternativa podrá incorporarse al producto cuando:

- Cumpla las restricciones del proyecto.
- Proporcione la funcionalidad requerida.
- Presente resultados reproducibles.
- Disponga de una licencia compatible.
- No introduzca complejidad injustificada.
- No dependa de modelos de inteligencia artificial durante la ejecución.
- Mantenga la fidelidad semántica.

## 18. Estado general

| Experimento | Estado |
|---|---|
| EXP-01 | Incompleto |
| EXP-02 | Pendiente |
| EXP-03 | Preliminar |
| EXP-04 | Preliminar |
| EXP-05 | Pendiente |
| EXP-06 | Pendiente |
| EXP-07 | Pendiente |
| EXP-08 | Pendiente |
| EXP-09 | Pendiente |
| EXP-10 | Pendiente |
| EXP-11 | Preliminar |

Los resultados anteriores deberán reproducirse y acompañarse de evidencia antes de aprobar decisiones tecnológicas definitivas.

Ningún experimento se considera completamente validado para el producto en esta versión.
