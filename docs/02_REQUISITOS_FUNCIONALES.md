
# Requisitos funcionales de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Propuesta inicial

## 1. Objetivo

Desarrollar un sistema que facilite la comprensión inmediata y la memorización de textos mediante representaciones visuales y animaciones secuenciales superpuestas sobre el contenido que está leyendo el usuario.

El sistema deberá funcionar sin depender de modelos de inteligencia artificial durante su ejecución.

## 2. Filosofía del proyecto

**Máxima efectividad + mínima complejidad + mínimo consumo de recursos.**

Se priorizará la reutilización de algoritmos, bibliotecas y recursos gráficos existentes antes de desarrollar soluciones propias.

## 3. Requisitos funcionales

### 3.1. Detección y comprensión del texto

| ID | Nombre | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-01 | Detección de texto | Identificar el texto visible en una página web. | Alta |
| RF-02 | Segmentación | Separar el contenido en palabras y oraciones. | Alta |
| RF-03 | Análisis lingüístico | Identificar sustantivos, verbos, adjetivos y conectores mediante reglas. | Alta |
| RF-04 | Comprensión estructurada | Identificar quién, qué, cuándo, dónde, cómo, por qué y para qué, cuando estén expresados. | Alta |
| RF-05 | Identificación de relaciones | Reconocer interacciones entre personajes, objetos y conceptos. | Alta |
| RF-06 | Extracción esencial | Seleccionar palabras esenciales sin modificar su significado ni orden original. | Alta |
| RF-07 | Destacado | Resaltar las palabras esenciales dentro del texto original. | Alta |
| RF-09 | Normalización | Reconocer plurales, conjugaciones y variantes lingüísticas. | Alta |
| RF-17 | Negaciones | Evitar representar como afirmativa una acción negada. | Alta |
| RF-18 | Condiciones | Diferenciar acciones reales de acciones hipotéticas o condicionales. | Alta |
| RF-23 | Palabras desconocidas | Conservar el texto cuando no exista una representación confiable. | Alta |

### 3.2. Recursos visuales

| ID | Nombre | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-08 | Diccionario visual | Asociar palabras y conceptos con recursos gráficos. | Alta |
| RF-10 | Reutilización gráfica | Utilizar un mismo recurso visual en diferentes oraciones. | Alta |
| RF-19 | Conceptos abstractos | Representar conceptos mediante transformaciones y asociaciones visuales. | Alta |
| RF-20 | Asociaciones mnemotécnicas | Crear escenas sorprendentes que faciliten la memorización. | Alta |
| RF-21 | Personalización | Permitir modificar asociaciones entre palabras e imágenes. | Media |
| RF-22 | Persistencia | Guardar localmente las asociaciones personalizadas. | Media |

### 3.3. Composición y animación

| ID | Nombre | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-11 | Catálogo de movimientos | Asociar acciones con movimientos reutilizables. | Alta |
| RF-12 | Composición de escenas | Combinar automáticamente personajes, objetos, acciones y relaciones. | Alta |
| RF-13 | Animación de personajes | Representar movimientos corporales cuando existan recursos compatibles. | Alta |
| RF-14 | Secuencia narrativa | Reproducir acciones respetando sus relaciones temporales y causales. | Alta |

### 3.4. Interfaz y experiencia de lectura

| ID | Nombre | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-15 | Superposición visual | Mostrar las animaciones frente al texto que se está leyendo. | Alta |
| RF-16 | Conservación del texto | Mantener disponible el contenido original sin sustituirlo. | Alta |
| RF-24 | Control de reproducción | Permitir pausar, repetir y detener las animaciones. | Alta |
| RF-25 | Configuración visual | Ajustar tamaño, transparencia y velocidad de las animaciones. | Media |
| RF-26 | Seguimiento de lectura | Activar las escenas correspondientes al fragmento que se está leyendo. | Alta |

### 3.5. Funcionalidades experimentales y futuras

| ID | Nombre | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-27 | Caligramas animados | Transformar las letras de una palabra en una figura reconocible. | Experimental |
| RF-28 | Reconocimiento OCR | Detectar texto que no esté disponible directamente mediante el DOM. | Futura |
| RF-29 | Recuperación activa | Evaluar si el lector recuerda los conceptos estudiados. | Futura |
| RF-30 | Repetición espaciada | Programar repasos para favorecer la retención. | Futura |

## 4. Ejemplo de funcionamiento esperado

**Texto original:**

El perro corre hacia el gato porque quiere jugar.

**Interpretación:**

- Participante: perro.
- Acción: correr.
- Destino: gato.
- Causa: quiere jugar.

**Representación visual:**

El sistema recupera los recursos gráficos del perro y del gato. Posteriormente, ejecuta una animación en la que el perro mueve sus patas mientras se desplaza hacia el gato.

La escena deberá aparecer frente al texto original, conservando su significado y permitiendo continuar la lectura.

## 5. Alcance del primer MVP

- Introducir texto en español.
- Identificar participantes y acciones.
- Reconocer relaciones y negaciones.
- Recuperar imágenes automáticamente.
- Componer escenas reutilizables.
- Animar personajes y objetos.
- Superponer las escenas frente al texto.
- Funcionar localmente sin inteligencia artificial.

## 6. Restricciones funcionales

- No inventar información ausente del texto.
- No limitar las representaciones a iconos estáticos aislados.
- No almacenar una animación independiente para cada oración.
- No sustituir permanentemente el texto original.
- No alterar el significado de las negaciones, condiciones o relaciones.
- No representar una interpretación incierta como un hecho confirmado.

## 7. Validación

Cada requisito deberá contar con criterios de aceptación que permitan comprobar objetivamente su cumplimiento.

Los criterios se documentarán en el archivo `04-criterios-de-aceptacion.md`.

## 8. Estado de implementación

Los requisitos descritos corresponden a funcionalidades propuestas. Su inclusión en este documento no implica que hayan sido implementados o verificados.

