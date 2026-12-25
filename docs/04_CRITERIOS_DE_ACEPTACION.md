# Criterios de aceptación de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Propuesta inicial

## 1. Objetivo

Establecer pruebas verificables que permitan determinar si Lectura_Veloz cumple sus requisitos funcionales y no funcionales.

El sistema no deberá considerarse exitoso únicamente por mostrar imágenes. Deberá representar acciones, relaciones y secuencias que faciliten la comprensión y memorización del texto.

## 2. Estados de evaluación

| Estado | Significado |
|---|---|
| Pendiente | La prueba todavía no se ha ejecutado. |
| Cumple | Se satisfacen todas las condiciones del criterio. |
| No cumple | Una o más condiciones no se satisfacen. |
| Bloqueado | No es posible ejecutar la prueba por una dependencia o limitación. |
| No aplica | El criterio corresponde a una funcionalidad fuera del alcance de la versión evaluada. |

## 3. Criterios de representación visual

### CA-01. Desplazamiento y movimiento corporal

**Entrada:** El perro corre hacia el gato.

**Resultado esperado:**

- Identificar al perro como participante de la acción.
- Identificar al gato como destino.
- Recuperar los recursos gráficos correspondientes.
- Animar las patas del perro.
- Desplazar al perro hacia el gato.
- Conservar la dirección correcta de la acción.

**Requisitos asociados:** RF-03, RF-05, RF-08, RF-11, RF-12, RF-13.

### CA-02. Salto

**Entrada:** El gato salta sobre una caja.

**Resultado esperado:**

- Identificar al gato y la caja.
- Representar una trayectoria de salto.
- Mostrar una relación espacial coherente con la oración.
- No inventar una posición final cuando la interpretación sea ambigua.

**Requisitos asociados:** RF-05, RF-11, RF-12, RF-13.

### CA-03. Vuelo

**Entrada:** El pájaro vuela hacia el árbol.

**Resultado esperado:**

- Identificar al pájaro y al árbol.
- Representar el movimiento de las alas.
- Desplazar al pájaro hacia el árbol.

**Requisitos asociados:** RF-05, RF-11, RF-12, RF-13.

### CA-04. Negación

**Entrada:** El perro no corre.

**Resultado esperado:**

- Identificar la negación.
- No reproducir una animación afirmativa de correr.
- Conservar el significado original.

**Requisitos asociados:** RF-17, RNF-19.

### CA-05. Interacción física

**Entrada:** El hombre empuja una caja.

**Resultado esperado:**

- Identificar al hombre como participante.
- Identificar la caja como objeto de la acción.
- Representar el contacto entre ambos.
- Sincronizar el movimiento del hombre con el desplazamiento de la caja.

**Requisitos asociados:** RF-05, RF-12, RF-13.

### CA-06. Transferencia de información

**Entrada:** El servidor envía información a la base de datos.

**Resultado esperado:**

- Identificar el servidor como origen.
- Identificar la información como elemento transferido.
- Identificar la base de datos como destino.
- Representar visualmente la transferencia en la dirección correcta.

**Requisitos asociados:** RF-05, RF-12, RF-19.

### CA-07. Inversión de dirección

**Entrada:** La base de datos devuelve información al servidor.

**Resultado esperado:**

- Identificar la base de datos como origen.
- Identificar el servidor como destino.
- Reutilizar los recursos gráficos del criterio anterior.
- Invertir correctamente la dirección de transferencia.

**Requisitos asociados:** RF-05, RF-10, RF-12.

### CA-08. Transformación física

**Entrada:** El volcán expulsa lava.

**Resultado esperado:**

- Identificar el volcán y la lava.
- Representar la expulsión de lava desde el volcán.
- Mostrar una interacción dinámica entre ambos elementos.

**Requisitos asociados:** RF-11, RF-12, RF-13.

## 4. Criterios de comprensión lingüística

### CA-09. Identificación de causas

**Entrada:** El perro corre porque tiene miedo.

**Resultado esperado:**

- Identificar la acción de correr.
- Identificar el miedo como causa.
- No confundir la causa con la consecuencia.

**Requisitos asociados:** RF-04, RF-05, RF-14.

### CA-10. Identificación de propósitos

**Entrada:** El servidor guarda archivos para evitar pérdidas.

**Resultado esperado:**

- Identificar la acción de guardar archivos.
- Identificar evitar pérdidas como propósito.
- No representar el propósito como un resultado ya confirmado.

**Requisitos asociados:** RF-04, RF-05, RNF-19.

### CA-11. Identificación temporal

**Entrada:** Ayer el perro corrió.

**Resultado esperado:**

- Identificar ayer como referencia temporal.
- Reconocer la acción en pasado.
- Conservar la información temporal.

**Requisitos asociados:** RF-04, RF-09.

### CA-12. Condiciones

**Entrada:** Si el servidor falla, la aplicación deja de responder.

**Resultado esperado:**

- Identificar el fallo del servidor como condición.
- Identificar la falta de respuesta como consecuencia.
- No representar la condición como un acontecimiento confirmado.

**Requisitos asociados:** RF-05, RF-18, RNF-19.

### CA-13. Palabras desconocidas

**Entrada:** Una oración que contenga palabras sin asociaciones registradas.

**Resultado esperado:**

- Conservar las palabras desconocidas.
- No inventar asociaciones.
- Continuar funcionando sin errores.
- Representar únicamente los elementos interpretados con suficiente certeza.

**Requisitos asociados:** RF-23, RNF-18, RNF-19.

### CA-23. Extracción esencial

**Entrada:** El perro negro no corre hacia el gato porque está cansado.

**Resultado esperado:**

- Seleccionar palabras presentes en el texto original.
- Conservar su orden.
- Mantener la negación, la dirección y la causa.
- Resaltar las palabras seleccionadas.
- No introducir palabras nuevas ni modificar el significado.

**Requisitos asociados:** RF-06, RF-07, RF-17, RNF-19.

## 5. Criterios de reutilización y almacenamiento

### CA-14. Reutilización de recursos

**Procedimiento:** Procesar varias oraciones que contengan la palabra perro.

**Resultado esperado:**

- Recuperar la misma asociación visual cuando corresponda al mismo concepto.
- Reutilizar los recursos gráficos.
- No crear copias permanentes innecesarias.

**Requisitos asociados:** RF-08, RF-10, RNF-08.

### CA-15. Persistencia de asociaciones

**Procedimiento:** Personalizar una asociación visual y reiniciar el sistema.

**Resultado esperado:**

- Conservar la asociación personalizada.
- Recuperarla después del reinicio.
- No requerir almacenamiento externo.

**Requisitos asociados:** RF-21, RF-22, RNF-16.

## 6. Criterios de interfaz

### CA-16. Superposición visual

**Procedimiento:** Activar una escena correspondiente a una oración.

**Resultado esperado:**

- Mostrar la escena frente al fragmento original.
- No colocarla exclusivamente en un panel independiente.
- Mantener disponible el texto original.
- Evitar una obstrucción permanente de la lectura.

**Requisitos asociados:** RF-15, RF-16, RF-26.

### CA-17. Conservación del texto

**Procedimiento:** Activar y posteriormente desactivar las representaciones visuales.

**Resultado esperado:**

- Recuperar la presentación original del texto.
- Conservar todas las palabras.
- No modificar permanentemente el contenido.

**Requisitos asociados:** RF-16.

### CA-18. Desplazamiento de página

**Procedimiento:** Desplazar la página mientras una representación está activa.

**Resultado esperado:**

- Mantener la escena asociada al fragmento correspondiente.
- Actualizar su posición o desactivarla cuando corresponda.
- Evitar superposiciones sobre fragmentos incorrectos.

**Requisitos asociados:** RF-15, RF-26.

### CA-19. Control de reproducción

**Procedimiento:** Pausar, repetir y detener una escena.

**Resultado esperado:**

- Pausar el movimiento.
- Reiniciar la secuencia cuando se solicite.
- Detener la reproducción y retirar la superposición cuando corresponda.

**Requisitos asociados:** RF-24.

## 7. Criterios de eficiencia e independencia

### CA-20. Funcionamiento sin Internet

**Procedimiento:** Desconectar Internet después de instalar los recursos necesarios y cargar un texto disponible localmente.

**Resultado esperado:**

- Analizar el texto.
- Recuperar los recursos gráficos locales.
- Componer y reproducir escenas.
- No depender de servicios externos.

**Requisitos asociados:** RNF-01, RNF-02, RNF-04.

### CA-21. Independencia de inteligencia artificial

**Procedimiento:** Inspeccionar las dependencias y monitorizar las solicitudes de red durante la ejecución.

**Resultado esperado:**

- No ejecutar modelos de inteligencia artificial.
- No realizar solicitudes a servicios de inteligencia artificial.
- No consumir tokens.
- No requerir claves API de inteligencia artificial.
- No transmitir el texto del usuario.

**Requisitos asociados:** RNF-01, RNF-03, RNF-16.

### CA-22. Optimización de animaciones

**Procedimiento:** Desplazar una escena activa fuera del área visible.

**Resultado esperado:**

- Detener su reproducción.
- Evitar procesamiento gráfico innecesario.
- Liberar los recursos temporales que ya no se necesiten.

**Requisitos asociados:** RNF-05, RNF-06, RNF-22, RNF-23.

## 8. Criterios mnemotécnicos

### CA-24. Representación de conceptos abstractos

**Entrada:** La empresa reduce sus costos.

**Resultado esperado:**

- Identificar la empresa y los costos.
- Representar visualmente la reducción.
- Utilizar asociaciones o transformaciones reutilizables.
- Conservar el significado original.

**Requisitos asociados:** RF-19, RF-20, RNF-19.

### CA-25. Caligramas animados

**Entrada:** PERRO.

**Resultado esperado:**

- Conservar las cinco letras originales.
- Distribuirlas formando una figura reconocible de un perro.
- Permitir recuperar la presentación original de la palabra.
- Evaluar el reconocimiento de la figura sin mostrar previamente su significado.

**Estado de alcance:** Experimental.

**Requisitos asociados:** RF-27.

### CA-26. Secuencia narrativa mnemotécnica

**Entrada:** El perro corre hacia el gato y el gato salta sobre una caja.

**Resultado esperado:**

- Identificar ambas acciones.
- Reutilizar el mismo gato dentro de la secuencia.
- Representar primero el desplazamiento del perro.
- Representar posteriormente el salto del gato.
- Mantener continuidad entre las escenas.
- Evitar limitar la representación a imágenes estáticas independientes.
- No inventar relaciones causales que el texto no establezca.

**Requisitos asociados:** RF-05, RF-10, RF-12, RF-13, RF-14, RF-20.

## 9. Criterios de calidad pedagógica

### CA-27. Comprensión inmediata

Comparar tres modalidades:

1. Lectura tradicional.
2. Lectura con palabras esenciales destacadas.
3. Lectura con representaciones visuales animadas.

Registrar:

- Tiempo de lectura.
- Respuestas correctas.
- Cantidad de relecturas.
- Conceptos comprendidos por minuto.

Utilizar textos de dificultad comparable y alternar el orden de las modalidades para reducir sesgos.

El umbral de mejora se establecerá después de obtener una línea base.

**Requisitos asociados:** RNF-20, RNF-21.

### CA-28. Retención de información

Evaluar el recuerdo de los conceptos estudiados después de:

- 24 horas.
- 7 días.
- 30 días.

Comparar los resultados con la lectura tradicional.

Registrar las sesiones de repaso realizadas entre evaluaciones.

El umbral de mejora se establecerá después de obtener una línea base.

**Requisitos asociados:** RNF-21.

### CA-29. Rendimiento computacional

Medir:

- Consumo de memoria RAM.
- Utilización de CPU.
- Utilización de GPU.
- Almacenamiento.
- Latencia de análisis.
- Latencia de representación.
- Fluidez de animaciones.

Registrar el equipo utilizado, el navegador, las versiones y las condiciones de ejecución.

Los límites de aceptación se establecerán después de obtener mediciones reproducibles.

**Requisitos asociados:** RNF-05, RNF-06, RNF-07, RNF-08, RNF-09, RNF-10, RNF-24.

## 10. Registro de resultados

Cada prueba deberá registrar:

| Campo | Descripción |
|---|---|
| Identificador | Código del criterio evaluado. |
| Fecha | Fecha de ejecución. |
| Versión | Versión del software evaluado. |
| Entrada | Texto o datos utilizados. |
| Resultado esperado | Comportamiento definido. |
| Resultado obtenido | Comportamiento observado. |
| Estado | Cumple, no cumple, pendiente, bloqueado o no aplica. |
| Evidencia | Captura, registro o resultado reproducible. |
| Observaciones | Errores y limitaciones detectadas. |

## 11. Consideraciones finales

No se declarará cumplido un criterio sin evidencia de su ejecución.

La efectividad pedagógica deberá comprobarse experimentalmente y no podrá inferirse únicamente de la calidad visual de las animaciones.

Los criterios deberán actualizarse cuando se incorporen nuevas funcionalidades.

Todos los criterios se encuentran inicialmente pendientes de ejecución. La cobertura completa de los requisitos deberá revisarse mediante una matriz de trazabilidad antes de aprobar la especificación definitiva.

## 12. Criterios adicionales derivados de la matriz de trazabilidad

### CA-30. Detección de texto visible

**Procedimiento:** Cargar una página web que contenga títulos, párrafos, botones, elementos ocultos y contenido fuera del área visible.

**Resultado esperado:**

- Identificar el texto visible correspondiente al contenido de lectura.
- Conservar el orden original del texto.
- Excluir elementos ocultos.
- Actualizar la detección cuando cambie el contenido visible.
- No modificar el contenido original de la página.

**Requisitos asociados:** RF-01.

### CA-31. Segmentación de palabras y oraciones

**Entrada:** El perro corre hacia el gato. Después, el gato salta sobre una caja.

**Resultado esperado:**

- Identificar las dos oraciones.
- Separar correctamente sus palabras.
- Conservar los signos de puntuación.
- Mantener las posiciones originales de las palabras.
- No confundir los saltos de línea visuales con el final de una oración.

**Casos adicionales:**

- Abreviaturas.
- Signos de interrogación y exclamación.
- Números decimales.
- Palabras con tildes.
- Oraciones distribuidas en múltiples líneas.

**Requisitos asociados:** RF-02.

### CA-32. Configuración visual

**Procedimiento:** Modificar el tamaño, la transparencia y la velocidad de una animación.

**Resultado esperado:**

- Aplicar correctamente cada configuración.
- Mantener la escena asociada al texto correspondiente.
- Conservar la secuencia y el significado de la representación.
- Permitir recuperar la configuración predeterminada.

**Requisitos asociados:** RF-25.

### CA-33. Auditoría de dependencias

**Procedimiento:** Inspeccionar todas las bibliotecas externas utilizadas por el proyecto.

**Resultado esperado:**

- Identificar cada dependencia y su versión.
- Documentar su propósito.
- Justificar su incorporación.
- Registrar su tamaño y licencia.
- Compararla con alternativas nativas cuando corresponda.
- Eliminar dependencias innecesarias.

**Requisitos asociados:** RNF-11.

### CA-34. Independencia de componentes

**Procedimiento:** Modificar un movimiento visual sin cambiar el funcionamiento del analizador lingüístico.

**Resultado esperado:**

- Modificar únicamente los componentes directamente relacionados.
- Mantener operativo el análisis lingüístico.
- Mantener operativas las funcionalidades no afectadas.
- Superar las pruebas de regresión correspondientes.

**Requisitos asociados:** RNF-12.

### CA-35. Incorporación de nuevos recursos

**Procedimiento:** Incorporar un nuevo concepto visual y asociarlo con un movimiento existente.

**Ejemplo:** Incorporar un caballo y reutilizar una animación de desplazamiento compatible.

**Resultado esperado:**

- Registrar el nuevo concepto.
- Asociarlo con su recurso gráfico.
- Reutilizar los movimientos compatibles.
- Reconocer el concepto en una oración.
- No modificar el núcleo del sistema para incorporar el concepto.
- No afectar las asociaciones existentes.

**Requisitos asociados:** RNF-13.

### CA-36. Compatibilidad con navegadores

**Procedimiento:** Ejecutar las pruebas correspondientes al MVP en Google Chrome y Microsoft Edge.

**Resultado esperado:**

- Detectar y analizar el texto correctamente.
- Recuperar los recursos visuales.
- Reproducir las animaciones.
- Mantener la superposición frente al texto.
- Permitir controlar la reproducción.
- No presentar errores que impidan utilizar las funcionalidades principales.

Registrar las versiones de los navegadores utilizados.

**Requisitos asociados:** RNF-14.

### CA-37. Procesamiento del idioma español

**Procedimiento:** Procesar un conjunto de oraciones en español que incluya diferentes estructuras lingüísticas.

**Casos mínimos:**

- Sustantivos singulares y plurales.
- Verbos conjugados.
- Palabras con tildes.
- Adjetivos.
- Negaciones.
- Condiciones.
- Causas.
- Propósitos.
- Referencias temporales.
- Referencias espaciales.

**Resultado esperado:**

- Reconocer correctamente las estructuras contempladas por el alcance del MVP.
- Conservar el significado original.
- Identificar los casos que no puedan interpretarse de forma confiable.
- No inventar información para completar interpretaciones desconocidas.

Registrar la cantidad de interpretaciones correctas, incorrectas y no resueltas.

El umbral de precisión y cobertura se establecerá mediante experimentos reproducibles.

**Requisitos asociados:** RNF-15, RF-03, RF-04, RF-09.

### CA-38. Auditoría de licencias

**Procedimiento:** Revisar las licencias de las bibliotecas, imágenes, personajes, fuentes y animaciones incorporadas.

**Resultado esperado:**

- Identificar el origen de cada recurso.
- Registrar su licencia.
- Comprobar su compatibilidad con la distribución prevista del proyecto.
- Incorporar las atribuciones obligatorias.
- Excluir recursos cuya autorización de uso no pueda verificarse.

**Requisitos asociados:** RNF-17.

### CA-39. Comparación de complejidad

**Procedimiento:** Comparar al menos dos alternativas técnicas cuando exista una decisión arquitectónica relevante.

**Indicadores:**

- Efectividad.
- Precisión.
- Tiempo de implementación.
- Cantidad de dependencias.
- Consumo de memoria RAM.
- Utilización de CPU.
- Almacenamiento.
- Latencia.
- Facilidad de mantenimiento.

**Resultado esperado:**

- Documentar las alternativas evaluadas.
- Registrar las mediciones obtenidas.
- Identificar las ventajas y limitaciones.
- Justificar la alternativa seleccionada.
- Priorizar la solución menos compleja cuando su efectividad sea equivalente.

**Requisitos asociados:** RNF-25.

## 13. Estado de los criterios adicionales

Todos los criterios adicionales se encuentran pendientes de ejecución.

La cobertura documental deberá actualizarse en la matriz de trazabilidad.

La existencia de estos criterios no implica que los requisitos hayan sido implementados ni que su cumplimiento esté demostrado.
