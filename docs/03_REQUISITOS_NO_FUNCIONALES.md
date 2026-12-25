# Requisitos no funcionales de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Propuesta inicial

## 1. Objetivo

Establecer las condiciones de calidad, rendimiento, eficiencia, seguridad y usabilidad que deberá satisfacer Lectura_Veloz.

El sistema deberá maximizar la comprensión y memorización del contenido sin consumir recursos computacionales innecesarios.

## 2. Filosofía del proyecto

**Máxima efectividad + mínima complejidad + mínimo consumo de recursos.**

La reducción del consumo de recursos nunca deberá justificar una pérdida significativa de comprensión o efectividad pedagógica.

## 3. Requisitos no funcionales

### 3.1. Rendimiento y eficiencia

| ID | Nombre | Descripción |
|---|---|---|
| RNF-05 | Memoria RAM | Minimizar el consumo de memoria durante el análisis, la composición y la reproducción de escenas. |
| RNF-06 | CPU | Evitar procesamiento continuo o innecesario. |
| RNF-07 | GPU | No requerir una tarjeta gráfica dedicada. |
| RNF-08 | Almacenamiento | Evitar duplicar imágenes, movimientos y escenas. |
| RNF-09 | Latencia | Minimizar el tiempo entre el análisis del texto y su representación visual. |
| RNF-10 | Fluidez | Evitar interrupciones perceptibles durante la lectura. |
| RNF-22 | Carga bajo demanda | Cargar únicamente los recursos necesarios para representar el fragmento actual. |
| RNF-23 | Liberación de recursos | Detener animaciones y liberar recursos que ya no se utilicen. |

### 3.2. Independencia tecnológica y económica

| ID | Nombre | Descripción |
|---|---|---|
| RNF-01 | Independencia de IA | No depender de modelos de inteligencia artificial durante la ejecución. |
| RNF-02 | Costo económico | El costo obligatorio de funcionamiento deberá ser igual a cero. |
| RNF-03 | Consumo de tokens | El consumo de tokens de inteligencia artificial deberá ser igual a cero. |
| RNF-04 | Funcionamiento local | El sistema deberá funcionar sin Internet después de instalar los recursos necesarios. |
| RNF-11 | Dependencias | Incorporar bibliotecas externas únicamente cuando aporten beneficios demostrables. |
| RNF-17 | Licencias | Utilizar software y recursos gráficos con licencias compatibles con el proyecto. |

### 3.3. Arquitectura y mantenibilidad

| ID | Nombre | Descripción |
|---|---|---|
| RNF-12 | Mantenibilidad | Mantener componentes independientes, comprensibles y fáciles de modificar. |
| RNF-13 | Escalabilidad | Permitir incorporar palabras, imágenes y movimientos sin modificar todo el sistema. |
| RNF-18 | Robustez | Continuar funcionando cuando existan palabras desconocidas o interpretaciones incompletas. |
| RNF-24 | Reproducibilidad | Permitir repetir y verificar los experimentos técnicos. |
| RNF-25 | Simplicidad | Seleccionar la alternativa menos compleja cuando su efectividad sea equivalente. |

### 3.4. Compatibilidad y privacidad

| ID | Nombre | Descripción |
|---|---|---|
| RNF-14 | Compatibilidad | Funcionar inicialmente en Google Chrome y Microsoft Edge. |
| RNF-15 | Idioma | Admitir inicialmente textos en español. |
| RNF-16 | Privacidad | No enviar los textos del usuario a servidores externos durante la ejecución. |

### 3.5. Calidad pedagógica y experiencia de usuario

| ID | Nombre | Descripción |
|---|---|---|
| RNF-19 | Fidelidad semántica | No inventar relaciones, causas, condiciones o acciones ausentes del texto. |
| RNF-20 | Usabilidad | No dificultar la lectura mediante animaciones excesivas o elementos visuales innecesarios. |
| RNF-21 | Efectividad pedagógica | Favorecer la comprensión inmediata y la retención mediante resultados medibles. |

## 4. Indicadores de rendimiento

Los siguientes indicadores deberán medirse durante los experimentos:

| Indicador | Unidad | Objetivo |
|---|---|---|
| Consumo de RAM | MB | Minimizar |
| Utilización de CPU | Porcentaje | Minimizar |
| Utilización de GPU | Porcentaje | Minimizar |
| Almacenamiento | KB o MB | Minimizar |
| Latencia de análisis | Milisegundos | Minimizar |
| Latencia de representación | Milisegundos | Minimizar |
| Fluidez de animaciones | FPS y tiempo entre fotogramas | Mantener una reproducción estable |
| Dependencias externas | Cantidad y tamaño | Minimizar |
| Solicitudes externas durante la ejecución | Cantidad | 0 |
| Consumo de tokens | Tokens | 0 |
| Costo obligatorio de ejecución | CLP | $0 |
| Tiempo de implementación | Horas | Minimizar |

Los límites cuantitativos de RAM, CPU, almacenamiento y latencia se establecerán después de realizar mediciones en un equipo de referencia.

No se considerarán resultados comprobados aquellas estimaciones que no hayan sido verificadas experimentalmente.

## 5. Indicadores de efectividad pedagógica

| Indicador | Objetivo |
|---|---|
| Comprensión inmediata | Aumentar |
| Retención después de 24 horas | Aumentar |
| Retención después de 7 días | Aumentar |
| Retención después de 30 días | Aumentar |
| Cantidad de relecturas necesarias | Reducir |
| Tiempo necesario para comprender | Reducir |
| Conceptos comprendidos por minuto | Aumentar |
| Distracción provocada por las animaciones | Reducir |
| Errores de interpretación semántica | Reducir |

Se realizarán pruebas comparativas entre lectura tradicional, lectura con destacado y lectura con representaciones visuales animadas.

Las pruebas deberán utilizar textos de dificultad comparable y controlar, en la medida de lo posible, los efectos de familiaridad y repetición.

## 6. Estrategias de optimización

- Reutilizar imágenes, personajes y movimientos.
- Evitar almacenar videos independientes para cada oración.
- Priorizar funcionalidades nativas del navegador.
- Utilizar estructuras de datos eficientes.
- Cargar recursos bajo demanda.
- Detener animaciones fuera del área visible.
- Evitar analizar repetidamente texto que no ha cambiado.
- Precalcular operaciones costosas cuando sea conveniente.
- Mantener un almacenamiento temporal de tamaño controlado.
- Incorporar dependencias únicamente después de evaluar sus beneficios.
- Comparar soluciones existentes antes de desarrollar alternativas propias.

## 7. Metodología de selección tecnológica

Toda biblioteca, algoritmo o recurso gráfico deberá evaluarse considerando:

- Funcionalidad real.
- Efectividad.
- Consumo de memoria RAM.
- Consumo de CPU y GPU.
- Almacenamiento.
- Latencia.
- Facilidad de implementación.
- Tiempo de desarrollo.
- Dependencias.
- Licencia.
- Capacidad de reutilización.
- Compatibilidad con español.
- Funcionamiento local.
- Facilidad de mantenimiento.

Cuando dos alternativas presenten una efectividad equivalente, se seleccionará aquella que requiera menos recursos y complejidad.

## 8. Validación

Los requisitos no funcionales deberán comprobarse mediante pruebas reproducibles y criterios de aceptación.

Cada experimento deberá documentar el entorno utilizado, las versiones de las herramientas, la metodología, los resultados obtenidos y sus limitaciones.

## 9. Estado de implementación

Los requisitos establecidos en este documento corresponden a condiciones de calidad propuestas.

Su cumplimiento deberá verificarse durante el desarrollo y no podrá darse por demostrado únicamente mediante la documentación.
