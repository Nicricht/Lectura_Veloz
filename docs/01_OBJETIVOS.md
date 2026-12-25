# Objetivos y alcance de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Propuesta inicial

## 1. Problema

La lectura tradicional puede dificultar la comprensión inmediata y la retención de información cuando el lector necesita construir representaciones mentales a partir de palabras y conceptos abstractos.

Esto puede provocar:

- Necesidad de releer constantemente.
- Dificultad para mantener la concentración.
- Olvido de información recientemente leída.
- Dificultad para relacionar conceptos.
- Mayor tiempo necesario para estudiar.
- Dificultad para construir imágenes mentales.

## 2. Objetivo general

Desarrollar un sistema que facilite la comprensión inmediata y la memorización de textos mediante representaciones visuales dinámicas, interacciones entre elementos y asociaciones mnemotécnicas superpuestas sobre el texto original.

El sistema deberá funcionar localmente, sin depender de modelos de inteligencia artificial durante su ejecución.

## 3. Objetivos específicos

### OE-01. Comprensión inmediata

Facilitar la identificación de participantes, acciones, objetos, relaciones, causas, condiciones, propósitos y referencias temporales o espaciales.

### OE-02. Visualización automática

Transformar los elementos interpretados del texto en representaciones visuales comprensibles.

### OE-03. Continuidad narrativa

Construir secuencias visuales en las que los personajes y objetos interactúen entre sí.

### OE-04. Memorización

Utilizar asociaciones visuales, movimientos, situaciones sorprendentes y relaciones mnemotécnicas para favorecer la retención.

### OE-05. Reducción de relecturas

Disminuir la necesidad de leer repetidamente un mismo fragmento para comprenderlo.

### OE-06. Velocidad de aprendizaje

Aumentar la cantidad de información comprendida y retenida por unidad de tiempo.

### OE-07. Eficiencia computacional

Minimizar el consumo de memoria RAM, CPU, GPU, almacenamiento y tiempo de procesamiento.

### OE-08. Independencia tecnológica

Evitar la dependencia de modelos de inteligencia artificial, servicios externos y suscripciones obligatorias durante la ejecución.

### OE-09. Reutilización

Construir un catálogo reutilizable de conceptos, personajes, objetos, movimientos y relaciones.

### OE-10. Validación experimental

Comprobar mediante pruebas reproducibles si el sistema mejora la comprensión, la retención y la velocidad de aprendizaje.

## 4. Fundamentos pedagógicos

El proyecto explorará técnicas inspiradas en:

- Asociaciones mnemotécnicas de Ramón Campayo.
- Visualización mental.
- Asociaciones sorprendentes y memorables.
- Organización conceptual de Tony Buzan.
- Codificación verbal y visual.
- Segmentación de información.
- Recuperación activa.
- Repetición espaciada.

La incorporación de una técnica no implicará asumir automáticamente su efectividad.

Cada estrategia deberá evaluarse experimentalmente y conservarse únicamente cuando aporte beneficios relevantes.

## 5. Flujo conceptual del sistema

El sistema integrará cuatro procesos:

### 5.1. Original

Conservar el texto que el usuario está leyendo.

### 5.2. Destacado

Identificar y resaltar palabras relevantes dentro del texto original.

### 5.3. Esencial

Extraer los elementos necesarios para comprender la oración.

La extracción deberá conservar las palabras originales, su orden y las relaciones necesarias para mantener el significado.

### 5.4. Visual

Transformar los elementos interpretados en escenas visuales dinámicas.

Estos cuatro procesos deberán funcionar de manera integrada, sin obligar al usuario a cambiar constantemente entre diferentes pantallas.

## 6. Tipos de representación

### 6.1. Representación literal

Representar visualmente las acciones y relaciones expresadas en el texto.

Ejemplo:

El perro corre hacia el gato.

El perro deberá desplazarse hacia el gato mientras realiza un movimiento corporal compatible con la acción de correr.

### 6.2. Representación mnemotécnica

Utilizar asociaciones visuales sorprendentes para representar conceptos difíciles de visualizar directamente.

Ejemplo:

Un engranaje puede representar un mecanismo o proceso.

Un calendario puede representar una fecha o planificación.

Los elementos podrán interactuar de manera memorable, siempre que sus asociaciones permitan recuperar el significado original.

Las asociaciones mnemotécnicas deberán distinguirse de las representaciones literales.

## 7. Alcance del primer MVP

El primer producto mínimo viable deberá permitir:

- Procesar textos en español.
- Segmentar palabras y oraciones.
- Identificar participantes y acciones básicas.
- Reconocer relaciones entre elementos.
- Reconocer negaciones y condiciones contempladas por el conjunto inicial de reglas.
- Recuperar recursos visuales locales.
- Reutilizar personajes, objetos y movimientos.
- Componer escenas automáticamente.
- Reproducir acciones secuenciales.
- Superponer escenas frente al texto.
- Conservar el contenido original.
- Pausar, repetir y detener animaciones.
- Funcionar sin inteligencia artificial durante la ejecución.

## 8. Estrategia de desarrollo incremental

### Fase 1. Laboratorio lingüístico

Comparar analizadores lingüísticos y reglas propias mediante pruebas reproducibles.

### Fase 2. Laboratorio visual

Evaluar formatos gráficos, personajes, movimientos y mecanismos de animación.

### Fase 3. Composición de escenas

Combinar participantes, acciones, objetos y relaciones utilizando recursos reutilizables.

### Fase 4. Superposición

Integrar las escenas sobre un entorno de lectura controlado.

### Fase 5. Integración con el navegador

Adaptar el sistema para funcionar sobre páginas web reales.

### Fase 6. Validación pedagógica

Evaluar comprensión, retención, velocidad de aprendizaje y distracción.

## 9. Funcionalidades fuera del alcance inicial

Las siguientes funcionalidades no serán obligatorias para el primer MVP:

- Reconocimiento OCR.
- Procesamiento de documentos escaneados.
- Caligramas generados automáticamente.
- Animaciones tridimensionales.
- Aplicaciones móviles nativas.
- Sincronización entre dispositivos.
- Almacenamiento en la nube.
- Reconocimiento mediante seguimiento ocular.
- Sistemas completos de recuperación activa.
- Sistemas completos de repetición espaciada.

Podrán incorporarse posteriormente si los experimentos justifican su utilidad.

## 10. Principios de diseño

- Priorizar la comprensión antes que la decoración.
- Priorizar escenas e interacciones antes que iconos aislados.
- Conservar el significado antes que aumentar la velocidad.
- Reutilizar antes que duplicar.
- Investigar antes de implementar.
- Medir antes de optimizar.
- Comparar antes de seleccionar.
- Evitar complejidad innecesaria.
- No inventar información ausente del texto.
- Mantener el control de reproducción en manos del usuario.

## 11. Indicadores de éxito

| Indicador | Dirección esperada |
|---|---|
| Comprensión inmediata | Aumentar |
| Retención de información | Aumentar |
| Conceptos comprendidos por minuto | Aumentar |
| Cantidad de relecturas | Reducir |
| Tiempo necesario para comprender | Reducir |
| Errores de interpretación | Reducir |
| Distracción visual | Reducir |
| Consumo de recursos computacionales | Minimizar |
| Consumo de tokens | Cero |
| Costos obligatorios de ejecución | Cero |

Los objetivos cuantitativos deberán establecerse después de obtener una línea base experimental.

## 12. Filosofía del proyecto

Máxima efectividad + mínima complejidad + mínimo consumo de recursos.

El éxito del proyecto no se medirá por la cantidad de animaciones, bibliotecas o funcionalidades incorporadas, sino por su capacidad demostrable para facilitar el aprendizaje.

## 13. Visión a largo plazo

Construir una herramienta de aprendizaje que permita convertir la lectura en una experiencia visual, dinámica y memorable, utilizando representaciones reutilizables y técnicas de aprendizaje verificadas experimentalmente.
