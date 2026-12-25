# Investigación tecnológica de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Investigación preliminar

## 1. Objetivo

Identificar tecnologías, algoritmos, bibliotecas, recursos gráficos y proyectos existentes que permitan implementar Lectura_Veloz con la mayor efectividad posible, reduciendo la complejidad, el tiempo de desarrollo y el consumo de recursos.

## 2. Restricciones

- No utilizar modelos de inteligencia artificial durante la ejecución.
- No depender de servicios de pago obligatorio.
- Priorizar el procesamiento local.
- Priorizar herramientas gratuitas y de código abierto.
- Comprobar las licencias de utilización y distribución.
- Evitar dependencias innecesarias.
- Reutilizar componentes existentes cuando resulte conveniente.
- No seleccionar tecnologías únicamente por su popularidad.

## 3. Criterios de evaluación

Cada alternativa deberá evaluarse considerando:

- Cobertura funcional.
- Precisión.
- Fidelidad semántica.
- Facilidad de implementación.
- Tiempo de desarrollo.
- Consumo de memoria RAM.
- Utilización de CPU y GPU.
- Almacenamiento.
- Latencia.
- Fluidez.
- Dependencias.
- Licencia.
- Mantenibilidad.
- Funcionamiento local.

## 4. Segmentación de texto

| Alternativa | Características |
|---|---|
| Intl.Segmenter | Segmentación nativa de palabras y oraciones. |
| Expresiones regulares | Reglas específicas y control directo. |
| Segmentador propio | Adaptación a las necesidades particulares del proyecto. |

Referencia:

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter

Hipótesis inicial: utilizar Intl.Segmenter y complementar los casos especiales mediante reglas propias.

## 5. Análisis lingüístico

| Alternativa | Características | Licencia identificada preliminarmente |
|---|---|---|
| Reglas propias | Control directo y ausencia de dependencias externas. | Por definir para el proyecto |
| es-compromise | Procesamiento lingüístico de español basado principalmente en reglas. | Pendiente de auditoría |
| Apertium | Herramientas de análisis morfológico y procesamiento lingüístico. | GPL, según componente |
| EspMorfo | Análisis morfológico del español. | GPL-3.0 o posterior |
| FreeLing | Herramientas de análisis lingüístico con componentes de diferentes enfoques. | AGPL, según componente |
| Peggy | Generación de analizadores mediante gramáticas. | MIT |
| Nearley | Analizador basado en gramáticas. | MIT |

Referencias:

- https://github.com/spencermountain/es-compromise
- https://github.com/apertium
- https://github.com/TALP-UPC/FreeLing
- https://github.com/peggyjs/peggy
- https://github.com/kach/nearley

Se deberá verificar qué componentes utilizan exclusivamente reglas y cuáles dependen de modelos estadísticos o de aprendizaje automático.

La selección inicial deberá comparar reglas propias con es-compromise mediante un conjunto común de oraciones.

## 6. Interpretación semántica

El sistema necesita identificar:

- Participantes.
- Acciones.
- Objetos.
- Destinos.
- Receptores.
- Relaciones espaciales.
- Relaciones temporales.
- Causas.
- Propósitos.
- Condiciones.
- Negaciones.

Alternativas:

- Patrones lingüísticos.
- Gramáticas.
- Diccionarios de verbos.
- Reglas de dependencias.
- Clasificación semántica de conceptos.
- Combinación de reglas y estructuras lingüísticas.

La interpretación deberá abstenerse cuando las reglas disponibles no permitan establecer una relación suficientemente confiable.

## 7. Diccionarios visuales

| Proyecto | Utilidad | Licencia preliminar |
|---|---|---|
| Emojibase | Datos y palabras clave asociados con emojis. | Revisar código y datos |
| Unicode CLDR | Anotaciones y nombres en español. | Unicode |
| Noto Emoji | Recursos gráficos reutilizables. | Apache-2.0 para los recursos SVG correspondientes |
| OpenMoji | Representaciones visuales vectoriales. | CC BY-SA 4.0 para gráficos |
| ARASAAC | Pictogramas educativos. | CC BY-NC-SA |
| Game Icons | Siluetas y representaciones de objetos. | CC BY 3.0 o CC0, según recurso |

Referencias:

- https://github.com/milesj/emojibase
- https://github.com/unicode-org/cldr
- https://github.com/googlefonts/noto-emoji
- https://github.com/hfg-gmuend/openmoji
- https://arasaac.org/
- https://github.com/game-icons/icons

Estos recursos pueden facilitar la construcción del catálogo inicial de conceptos visuales.

Sin embargo, los recursos estáticos no resuelven por sí solos la necesidad de representar acciones corporales e interacciones.

## 8. Personajes animados reutilizables

| Recurso | Características | Licencia preliminar |
|---|---|---|
| Pet Dogs Pack | Perros con animaciones corporales. | CC0 |
| Pet Cats Pack | Gatos con animaciones corporales. | CC0 |
| Bird | Pájaro con movimientos de vuelo y aterrizaje. | CC0 |
| 1BIT Dog Puppy | Perro con movimientos de carrera y salto. | CC0 |
| Pixel Cat Animation Set | Gato con animaciones, incluyendo salto. | CC BY 4.0 |

Referencias:

- https://luizmelo.itch.io/pet-dogs-pack
- https://luizmelo.itch.io/pet-cat-pack
- https://inmenus.itch.io/bird
- https://jinxedbyte.itch.io/1bit-dog-puppy
- https://bragorn.itch.io/pixel-cat-animation-set

Antes de incorporar estos recursos se deberán verificar:

- Archivos realmente disponibles.
- Tamaño de descarga y almacenamiento.
- Cantidad de fotogramas.
- Movimientos disponibles.
- Compatibilidad visual.
- Licencias.
- Atribuciones.
- Procedencia de los recursos.

No todos los personajes incluyen todos los movimientos requeridos.

## 9. Formatos gráficos

| Formato | Ventajas potenciales | Limitaciones potenciales |
|---|---|---|
| SVG | Escalabilidad y posibilidad de modificar elementos. | Mayor complejidad en gráficos detallados. |
| PNG | Compatibilidad y facilidad de utilización. | Resolución fija. |
| Spritesheet | Reproducción de movimientos corporales existentes. | Necesidad de disponer de fotogramas. |
| GIF | Animaciones listas para reproducir. | Control limitado de acciones y fotogramas. |
| Animación articulada | Reutilización de movimientos compatibles. | Mayor complejidad de preparación. |

No se seleccionará un único formato para todos los casos sin realizar pruebas.

## 10. Motores de animación

| Alternativa | Características | Licencia preliminar |
|---|---|---|
| CSS Animations | Animaciones nativas del navegador. | Sin dependencia externa |
| Web Animations API | Control programático de animaciones. | Sin dependencia externa |
| Anime.js | Transformaciones y secuencias. | MIT |
| SVG.js | Manipulación de elementos SVG. | MIT |
| PixiJS | Renderizado gráfico acelerado. | MIT |
| Phaser | Motor para escenas y juegos bidimensionales. | MIT |
| Lottie | Reproducción de animaciones previamente definidas. | MIT, según implementación |
| DragonBonesJS | Animaciones mediante estructuras articuladas. | MIT, pendiente de revisión |

Referencias:

- https://github.com/juliangarnier/anime
- https://github.com/svgdotjs/svg.js
- https://github.com/pixijs/pixijs
- https://github.com/phaserjs/phaser
- https://github.com/airbnb/lottie-web
- https://github.com/DragonBones/DragonBonesJS

Hipótesis inicial: utilizar mecanismos nativos del navegador y añadir bibliotecas únicamente cuando exista una ventaja demostrable.

## 11. Superposición sobre el texto

| Tecnología | Responsabilidad |
|---|---|
| DOM Range | Referenciar fragmentos de texto y obtener sus posiciones. |
| TreeWalker | Recorrer nodos de texto. |
| CSS Custom Highlight API | Destacar fragmentos sin modificar el contenido textual. |
| IntersectionObserver | Detectar elementos dentro del área visible. |
| ResizeObserver | Detectar cambios de dimensiones. |
| MutationObserver | Detectar cambios en el contenido de la página. |
| CSS Positioning | Posicionar escenas frente al texto. |
| Manifest V3 | Integrar el sistema mediante una extensión de navegador. |

Estas tecnologías permiten explorar una implementación sin reconocimiento OCR durante el alcance inicial.

## 12. Estructuras de búsqueda

| Alternativa | Aplicación |
|---|---|
| Map | Búsqueda exacta de conceptos mediante claves. |
| Diccionario indexado | Recuperación directa de asociaciones. |
| Trie | Búsqueda por prefijos. |
| Aho-Corasick | Búsqueda simultánea de múltiples patrones. |
| Expresiones regulares | Reconocimiento de estructuras específicas. |
| Distancia de Levenshtein | Identificación de posibles variantes ortográficas. |

Las búsquedas aproximadas deberán utilizarse con precaución para evitar asociaciones semánticas incorrectas.

## 13. Almacenamiento

Alternativas:

- Archivos JSON.
- Mapas en memoria.
- LocalStorage.
- Chrome Storage.
- IndexedDB.
- SQLite.

Hipótesis inicial:

- Catálogos estáticos mediante archivos locales.
- Índices de búsqueda en memoria.
- Configuraciones mediante almacenamiento local.
- Escenas temporales generadas dinámicamente.

La incorporación de una base de datos deberá justificarse mediante necesidades reales de almacenamiento y consulta.

## 14. Caligramas

Se investigará la posibilidad de transformar las letras de una palabra en una figura reconocible.

| Proyecto | Utilidad potencial |
|---|---|
| OpenType.js | Obtener contornos vectoriales de caracteres. |
| SVGnest | Distribuir figuras dentro de regiones. |
| Warp.js | Deformar elementos vectoriales. |
| Flubber | Interpolar formas vectoriales. |
| Game Icons | Obtener siluetas de referencia. |
| Caligrama | Explorar distribución de texto dentro de figuras. |

Referencias:

- https://github.com/opentypejs/opentype.js
- https://github.com/Jack000/SVGnest
- https://github.com/benjamminf/warpjs
- https://github.com/veltman/flubber
- https://github.com/maosuarez/caligrama

Los experimentos preliminares mostraron que distribuir letras dentro de una silueta no garantiza que el resultado sea reconocible.

Por esta razón, los caligramas permanecerán como funcionalidad experimental y no serán obligatorios para el MVP.

## 15. Proyectos relacionados

### WordsEye

Proyecto de transformación de lenguaje natural en escenas visuales tridimensionales.

Referencia:

https://www.cs.columbia.edu/~coyne/images/wordseye_siggraph.pdf

Utilidad: estudiar la separación entre interpretación semántica y composición de escenas.

No se ha confirmado una implementación abierta completa que pueda reutilizarse directamente.

### Text2Picto

Proyecto de transformación de texto en representaciones pictográficas.

Utilidad: estudiar asociaciones semánticas, sinónimos y mecanismos de recuperación de recursos visuales.

Limitación: la representación pictográfica no garantiza acciones animadas ni continuidad narrativa.

### Visual Genome

Conjunto de datos que contiene objetos y relaciones visuales.

Referencia:

https://huggingface.co/datasets/ranjaykrishna/visual_genome

Utilidad potencial: estudiar estructuras de relaciones entre objetos.

Limitaciones: tamaño, idioma, naturaleza principalmente estática y necesidad de revisar licencias.

No se propone descargar el conjunto completo para el MVP.

## 16. Alternativas preliminares de implementación

### Alternativa A

- HTML, CSS y JavaScript.
- Funcionalidades nativas del navegador.
- Reglas lingüísticas propias.
- Catálogos locales.
- Mapas de búsqueda.
- Recursos SVG y spritesheets.
- Animaciones nativas.

### Alternativa B

- Arquitectura de la alternativa A.
- Analizador lingüístico externo.
- Adaptador para conservar los contratos internos.

### Alternativa C

- Arquitectura de la alternativa A o B.
- Motor gráfico externo.
- Herramientas especializadas de animación.

Las alternativas no son mutuamente excluyentes.

## 17. Orden de experimentación

| Experimento | Objetivo |
|---|---|
| EXP-01 | Comparar reglas propias y es-compromise. |
| EXP-02 | Comparar métodos de segmentación. |
| EXP-03 | Comparar estructuras de búsqueda. |
| EXP-04 | Comparar formatos gráficos. |
| EXP-05 | Evaluar movimientos corporales reutilizables. |
| EXP-06 | Comparar mecanismos de animación. |
| EXP-07 | Componer escenas con múltiples participantes. |
| EXP-08 | Evaluar superposición frente al texto. |
| EXP-09 | Medir rendimiento y consumo de recursos. |
| EXP-10 | Evaluar comprensión y retención. |
| EXP-11 | Investigar caligramas reconocibles. |

## 18. Estado de la investigación

Las herramientas identificadas constituyen alternativas candidatas.

Se deberá distinguir entre:

- Herramientas identificadas.
- Documentación revisada.
- Código fuente inspeccionado.
- Herramientas instaladas.
- Herramientas ejecutadas.
- Herramientas evaluadas experimentalmente.
- Herramientas aprobadas para el producto.

No se considerará una herramienta validada únicamente porque exista un repositorio o una descripción de sus funcionalidades.

Las licencias indicadas son preliminares y deberán verificarse para las versiones y archivos concretos que se incorporen.

La investigación todavía requiere ampliar la búsqueda de proyectos, completar las auditorías y realizar pruebas comparativas reproducibles.
