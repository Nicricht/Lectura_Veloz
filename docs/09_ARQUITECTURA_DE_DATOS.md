# Arquitectura de datos de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Propuesta conceptual

## 1. Objetivo

Diseñar un modelo de datos que permita interpretar textos y construir representaciones visuales dinámicas mediante la reutilización de conceptos, recursos gráficos, movimientos y relaciones.

El modelo deberá ser independiente de las tecnologías de almacenamiento y representación seleccionadas posteriormente.

## 2. Principios

- Separar el significado de su representación visual.
- Separar los personajes de sus movimientos.
- Evitar duplicar recursos gráficos.
- Reutilizar acciones y relaciones.
- Conservar el significado del texto original.
- Almacenar permanentemente únicamente la información necesaria.
- Generar escenas dinámicamente.
- Permitir incorporar nuevos conceptos sin modificar el núcleo del sistema.
- Mantener el funcionamiento local.
- No depender de inteligencia artificial durante la ejecución.

## 3. Entidades principales

### 3.1. Concepto

Representa el significado de una palabra o expresión.

| Campo | Descripción |
|---|---|
| id | Identificador único. |
| nombre | Nombre principal del concepto. |
| categoria | Clasificación semántica. |
| tipo | Concreto, abstracto, acción o relación. |
| descripcion | Significado del concepto. |

Ejemplos: perro, gato, servidor, información, correr y reducción.

### 3.2. Forma lingüística

Representa las diferentes maneras en que un concepto puede aparecer en el texto.

| Campo | Descripción |
|---|---|
| id | Identificador único. |
| texto | Forma lingüística. |
| concepto_id | Concepto relacionado. |
| categoria_gramatical | Sustantivo, verbo, adjetivo u otra categoría. |
| atributos | Género, número, tiempo verbal u otros atributos aplicables. |

Ejemplos: perro, perros, correr, corre y corrió.

Una forma lingüística podrá relacionarse con diferentes conceptos cuando exista ambigüedad semántica.

### 3.3. Recurso gráfico

Representa un elemento visual reutilizable.

| Campo | Descripción |
|---|---|
| id | Identificador único. |
| nombre | Nombre del recurso. |
| formato | Formato gráfico. |
| ubicacion | Referencia al archivo correspondiente. |
| dimensiones | Dimensiones originales. |
| capacidades | Movimientos compatibles. |
| origen | Procedencia del recurso. |
| licencia | Licencia de utilización. |
| atribucion | Información de autoría cuando corresponda. |

Ejemplos: personaje perro, personaje gato, árbol, caja, servidor y calendario.

### 3.4. Asociación visual

Relaciona un concepto con una representación gráfica.

| Campo | Descripción |
|---|---|
| id | Identificador único. |
| concepto_id | Concepto representado. |
| recurso_id | Recurso gráfico asociado. |
| tipo | Literal o mnemotécnica. |
| prioridad | Preferencia entre asociaciones disponibles. |
| personalizada | Indica si fue definida por el usuario. |

Un concepto podrá tener múltiples representaciones.

Un recurso gráfico podrá representar múltiples conceptos, siempre que se conserve el significado correspondiente.

### 3.5. Movimiento

Define una transformación visual reutilizable.

| Campo | Descripción |
|---|---|
| id | Identificador único. |
| nombre | Nombre del movimiento. |
| tipo | Desplazamiento, rotación, transformación o movimiento corporal. |
| duracion | Duración predeterminada. |
| parametros | Valores configurables. |
| compatibilidad | Capacidades requeridas del recurso gráfico. |

Ejemplos: desplazarse, saltar, girar, aumentar, reducir y mover extremidades.

### 3.6. Acción y relación

Define cómo interactúan los elementos de una escena.

| Campo | Descripción |
|---|---|
| id | Identificador único. |
| concepto_id | Concepto asociado a la acción. |
| participantes | Roles necesarios para representar la acción. |
| movimientos | Movimientos requeridos. |
| restricciones | Condiciones necesarias para ejecutar la representación. |
| parametros | Dirección, intensidad, duración u otros atributos. |

Ejemplos: correr hacia, empujar, enviar, recibir y expulsar.

Una acción podrá utilizar múltiples movimientos.

Un movimiento podrá reutilizarse en diferentes acciones compatibles.

### 3.7. Escena

Representa una composición temporal generada a partir del texto.

| Campo | Descripción |
|---|---|
| id | Identificador temporal. |
| texto_original | Fragmento representado. |
| participantes | Instancias de los conceptos involucrados. |
| acciones | Acciones identificadas. |
| relaciones | Relaciones semánticas entre participantes. |
| secuencia | Orden de ejecución visual. |
| posicion_texto | Referencia al fragmento original. |
| estado | Pendiente, activa, pausada o finalizada. |

Las escenas deberán generarse dinámicamente.

No será obligatorio almacenar permanentemente todas las escenas producidas.

## 4. Relaciones entre entidades

| Entidad de origen | Entidad relacionada | Cardinalidad conceptual |
|---|---|---|
| Concepto | Forma lingüística | Muchos a muchos |
| Concepto | Asociación visual | Uno a muchos |
| Recurso gráfico | Asociación visual | Uno a muchos |
| Concepto | Acción | Uno a muchos |
| Acción | Movimiento | Muchos a muchos |
| Recurso gráfico | Movimiento compatible | Muchos a muchos |
| Escena | Participante | Uno a muchos |
| Escena | Acción ejecutada | Uno a muchos |

Los participantes y las acciones ejecutadas deberán representarse como instancias independientes de sus definiciones reutilizables.

## 5. Ejemplo conceptual

Texto:

El perro corre hacia el gato.

Interpretación:

- Participante de origen: perro.
- Acción: correr.
- Relación espacial: hacia.
- Participante de destino: gato.
- Negación: ausente.
- Condición: ausente.

Composición:

- Recuperar el recurso gráfico del perro.
- Recuperar el recurso gráfico del gato.
- Recuperar los movimientos compatibles con correr.
- Determinar la dirección del desplazamiento.
- Crear las instancias visuales de los participantes.
- Ejecutar la escena.
- Mantener la referencia al texto original.

## 6. Clasificación del almacenamiento

### 6.1. Datos persistentes del sistema

- Conceptos.
- Formas lingüísticas.
- Recursos gráficos.
- Asociaciones predeterminadas.
- Movimientos.
- Definiciones de acciones.
- Reglas lingüísticas.

### 6.2. Datos persistentes del usuario

- Asociaciones personalizadas.
- Configuración visual.
- Preferencias de reproducción.

### 6.3. Datos temporales

- Texto actualmente procesado.
- Segmentación.
- Interpretación lingüística.
- Participantes de las escenas.
- Acciones ejecutadas.
- Posiciones visuales.
- Estado de reproducción.

Los datos temporales deberán eliminarse cuando ya no sean necesarios, salvo que exista una razón de reutilización debidamente justificada.

## 7. Tratamiento de la incertidumbre

El modelo deberá distinguir entre:

- Información explícitamente identificada.
- Información derivada mediante reglas verificables.
- Información ambigua.
- Información desconocida.

No deberá inventar participantes, causas, acciones o relaciones para completar una escena.

Las asociaciones mnemotécnicas podrán incorporar elementos visuales adicionales, pero deberán distinguirse de la información factual del texto.

## 8. Decisiones tecnológicas pendientes

Se deberán comparar experimentalmente las siguientes alternativas:

- JSON y otros formatos de almacenamiento.
- Mapas hash.
- Diccionarios indexados.
- Tries.
- Bases de datos locales.
- Almacenamiento nativo del navegador.
- Formatos gráficos vectoriales.
- Imágenes rasterizadas.
- Spritesheets.
- Animaciones mediante transformaciones.
- Animaciones mediante estructuras articuladas.

La selección deberá considerar efectividad, rendimiento, consumo de recursos, facilidad de implementación y mantenimiento.

## 9. Validación

La arquitectura deberá permitir:

- Incorporar nuevos conceptos.
- Incorporar nuevas formas lingüísticas.
- Reutilizar recursos gráficos.
- Reutilizar movimientos compatibles.
- Construir escenas diferentes utilizando los mismos recursos.
- Representar correctamente la dirección de las acciones.
- Conservar negaciones y condiciones.
- Evitar duplicaciones innecesarias.
- Mantener la trazabilidad entre el texto y su representación visual.

## 10. Estado

Este documento establece un modelo conceptual inicial.

No constituye un esquema definitivo de base de datos ni obliga a utilizar una tecnología específica.

Las entidades, relaciones y estructuras deberán refinarse mediante experimentación antes de implementar el producto definitivo.
