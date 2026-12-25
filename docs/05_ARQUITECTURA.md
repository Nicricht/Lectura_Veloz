# Arquitectura de software de Lectura_Veloz

**Versión:** 0.1  
**Estado:** Propuesta arquitectónica inicial

## 1. Objetivo

Diseñar una arquitectura modular que permita transformar texto en representaciones visuales dinámicas mediante reglas lingüísticas, estructuras de datos y recursos gráficos reutilizables.

El sistema deberá funcionar localmente, sin depender de modelos de inteligencia artificial durante su ejecución.

## 2. Principios arquitectónicos

- Separación de responsabilidades.
- Bajo acoplamiento entre componentes.
- Alta cohesión interna.
- Reutilización de recursos.
- Procesamiento local.
- Carga bajo demanda.
- Independencia entre análisis lingüístico y representación visual.
- Conservación del texto original.
- Tratamiento explícito de la incertidumbre.
- Simplicidad y eficiencia computacional.
- Selección tecnológica basada en experimentos.

## 3. Arquitectura general

El sistema se organizará en cinco capas:

| Capa | Responsabilidad |
|---|---|
| Captura | Obtener el texto y conservar sus referencias originales. |
| Comprensión | Analizar, interpretar y extraer información relevante. |
| Recursos | Recuperar conceptos, asociaciones, imágenes y movimientos. |
| Representación | Componer escenas y ejecutar animaciones. |
| Presentación | Superponer las representaciones y gestionar la interacción del usuario. |

## 4. Componentes principales

### 4.1. Detector de texto

Responsabilidades:

- Identificar el contenido de lectura.
- Detectar el fragmento activo.
- Conservar las referencias al texto original.
- Detectar cambios relevantes en el contenido.
- Excluir elementos que no correspondan al contenido de lectura.

Entrada: página web o entorno de lectura controlado.

Salida: fragmentos de texto con referencias a su ubicación original.

### 4.2. Segmentador

Responsabilidades:

- Separar párrafos, oraciones y palabras.
- Identificar signos de puntuación.
- Conservar las posiciones originales.
- Evitar confundir saltos de línea visuales con límites de oraciones.

Entrada: fragmento de texto.

Salida: unidades lingüísticas ordenadas.

### 4.3. Analizador lingüístico

Responsabilidades:

- Identificar categorías gramaticales.
- Reconocer formas lingüísticas.
- Normalizar plurales y conjugaciones.
- Identificar conectores.
- Detectar estructuras lingüísticas compatibles con las reglas disponibles.

Entrada: unidades lingüísticas.

Salida: unidades lingüísticas anotadas.

El analizador podrá utilizar reglas propias o bibliotecas deterministas previamente evaluadas.

### 4.4. Intérprete semántico

Responsabilidades:

- Identificar participantes.
- Identificar acciones.
- Identificar objetos, destinos y receptores.
- Reconocer relaciones temporales y espaciales.
- Reconocer causas, propósitos y condiciones explícitas.
- Conservar negaciones.
- Identificar ambigüedades.
- Abstenerse de interpretar información cuando no existan reglas suficientes.

Entrada: unidades lingüísticas anotadas.

Salida: representación semántica estructurada.

### 4.5. Extractor esencial

Responsabilidades:

- Identificar palabras relevantes.
- Conservar las palabras originales y su orden.
- Mantener las relaciones necesarias para comprender el significado.
- Proteger negaciones, condiciones, cantidades y conectores relevantes.
- Generar referencias para destacar el texto original.

Entrada: texto original y representación semántica.

Salida: selección de fragmentos esenciales.

El extractor no deberá sustituir palabras por paráfrasis ni generar un resumen que introduzca información nueva.

### 4.6. Gestor de recursos

Responsabilidades:

- Recuperar conceptos.
- Consultar asociaciones visuales.
- Recuperar recursos gráficos.
- Recuperar movimientos compatibles.
- Gestionar asociaciones personalizadas.
- Cargar recursos bajo demanda.
- Evitar duplicaciones innecesarias.
- Identificar recursos desconocidos o incompatibles.

Entrada: conceptos y acciones interpretados.

Salida: recursos gráficos y movimientos disponibles.

### 4.7. Compositor de escenas

Responsabilidades:

- Crear instancias visuales de los participantes.
- Determinar sus posiciones.
- Asociar acciones con movimientos.
- Establecer direcciones.
- Sincronizar interacciones.
- Organizar secuencias temporales.
- Conservar la continuidad entre acciones relacionadas.
- Diferenciar representaciones literales y mnemotécnicas.

Entrada: representación semántica y recursos disponibles.

Salida: definición temporal de una escena.

### 4.8. Motor de animación

Responsabilidades:

- Ejecutar desplazamientos.
- Ejecutar rotaciones y transformaciones.
- Reproducir movimientos corporales compatibles.
- Sincronizar personajes y objetos.
- Gestionar la duración de las acciones.
- Permitir pausar, repetir y detener escenas.
- Evitar procesamiento innecesario fuera del área visible.

Entrada: definición de escena.

Salida: representación visual dinámica.

### 4.9. Motor de superposición

Responsabilidades:

- Mostrar escenas frente al texto original.
- Mantener su asociación con el fragmento correspondiente.
- Actualizar posiciones durante el desplazamiento de la página.
- Conservar la presentación original.
- Aplicar tamaño, transparencia y velocidad configurados.
- Retirar representaciones cuando ya no correspondan.

Entrada: escena visual y referencias al texto.

Salida: representación superpuesta en el entorno de lectura.

### 4.10. Controlador de lectura

Responsabilidades:

- Coordinar los componentes del sistema.
- Determinar qué fragmento debe procesarse.
- Gestionar el estado de reproducción.
- Evitar procesamiento repetido.
- Cancelar operaciones obsoletas.
- Gestionar errores y resultados parciales.

El mecanismo de seguimiento de lectura deberá evaluarse experimentalmente.

### 4.11. Gestor de configuración

Responsabilidades:

- Almacenar preferencias locales.
- Gestionar asociaciones personalizadas.
- Recuperar configuraciones anteriores.
- Restaurar valores predeterminados.

### 4.12. Módulo de evaluación

Responsabilidades:

- Registrar resultados de pruebas.
- Medir tiempos de procesamiento.
- Evaluar precisión y cobertura lingüística.
- Registrar errores y limitaciones.
- Facilitar experimentos reproducibles.
- Medir indicadores pedagógicos durante sesiones de evaluación autorizadas.

## 5. Flujo de procesamiento

1. Detectar el fragmento de lectura.
2. Segmentar el texto.
3. Analizar sus unidades lingüísticas.
4. Interpretar participantes, acciones y relaciones.
5. Extraer y destacar palabras esenciales.
6. Recuperar recursos visuales.
7. Componer una escena.
8. Ejecutar la animación.
9. Superponer la representación frente al texto.
10. Gestionar la reproducción y continuar con el siguiente fragmento.

El texto original deberá mantenerse disponible durante todo el proceso.

## 6. Contratos entre componentes

| Componente | Datos de entrada | Datos de salida |
|---|---|---|
| Detector | Contenido de lectura | Fragmentos con referencias |
| Segmentador | Fragmentos | Unidades lingüísticas |
| Analizador | Unidades lingüísticas | Unidades anotadas |
| Intérprete | Unidades anotadas | Representación semántica |
| Extractor | Texto y representación semántica | Fragmentos esenciales |
| Gestor de recursos | Conceptos y acciones | Recursos compatibles |
| Compositor | Representación semántica y recursos | Escena |
| Motor de animación | Escena | Representación dinámica |
| Motor de superposición | Representación y referencias | Presentación visual |

Los contratos deberán definirse independientemente de las bibliotecas utilizadas.

## 7. Gestión de errores

Cuando el sistema encuentre una palabra desconocida, una estructura ambigua o un recurso incompatible, deberá:

- Conservar el texto original.
- Identificar la limitación.
- Evitar generar interpretaciones incorrectas.
- Representar únicamente las relaciones suficientemente identificadas.
- Continuar funcionando cuando sea posible.

No deberá sustituir una interpretación desconocida por una afirmación inventada.

## 8. Gestión de recursos

El sistema deberá:

- Mantener un catálogo reutilizable.
- Indexar conceptos y formas lingüísticas.
- Cargar imágenes cuando sean necesarias.
- Reutilizar movimientos compatibles.
- Evitar almacenar videos independientes por oración.
- Limitar el almacenamiento temporal.
- Cancelar animaciones obsoletas.
- Liberar recursos cuando dejen de utilizarse.

## 9. Alternativas arquitectónicas

### Alternativa A. Arquitectura nativa del navegador

Utilizar funcionalidades nativas del navegador, reglas propias y recursos gráficos locales.

Ventajas potenciales:

- Menor cantidad de dependencias.
- Implementación inicial sencilla.
- Control directo del procesamiento.
- Funcionamiento local.

Limitaciones potenciales:

- Cobertura lingüística inicialmente reducida.
- Mayor responsabilidad en el desarrollo de reglas.

### Alternativa B. Arquitectura con analizador lingüístico externo

Incorporar una biblioteca de procesamiento lingüístico compatible con español y funcionamiento local.

Ventajas potenciales:

- Mayor cobertura lingüística.
- Reutilización de reglas existentes.
- Menor esfuerzo para determinadas tareas gramaticales.

Limitaciones potenciales:

- Dependencias adicionales.
- Posible incremento de almacenamiento y memoria.
- Necesidad de comprobar que no utiliza modelos de inteligencia artificial.

### Alternativa C. Arquitectura con motor gráfico externo

Incorporar una biblioteca especializada en composición y animación.

Ventajas potenciales:

- Herramientas de animación reutilizables.
- Mayor capacidad gráfica.
- Posible reducción del tiempo de desarrollo.

Limitaciones potenciales:

- Mayor complejidad.
- Dependencias adicionales.
- Posible incremento del consumo de recursos.

Las alternativas B y C podrán combinarse con la arquitectura nativa.

## 10. Tecnologías candidatas

| Responsabilidad | Alternativas por evaluar |
|---|---|
| Segmentación | Intl.Segmenter, reglas propias |
| Análisis lingüístico | Reglas propias, es-compromise, herramientas morfológicas |
| Búsqueda de conceptos | Map, diccionarios indexados, Trie |
| Almacenamiento | JSON, almacenamiento local del navegador, IndexedDB |
| Recursos gráficos | SVG, PNG, spritesheets |
| Animaciones | CSS, Web Animations API, Anime.js |
| Composición gráfica | DOM, SVG, Canvas, motores gráficos externos |
| Referencias al texto | DOM Range |
| Visibilidad | IntersectionObserver |
| Cambios de contenido | MutationObserver |
| Integración web | Extensión de navegador mediante Manifest V3 |

Estas tecnologías son candidatas, no dependencias aprobadas.

Su incorporación deberá justificarse mediante pruebas, revisión de licencias y comparación de alternativas.

## 11. Estrategia de implementación

La implementación se realizará incrementalmente:

1. Laboratorio lingüístico.
2. Laboratorio de recursos gráficos.
3. Laboratorio de movimientos.
4. Composición automática de escenas.
5. Superposición en un entorno controlado.
6. Integración con páginas web reales.
7. Optimización.
8. Validación técnica y pedagógica.

## 12. Seguridad y privacidad

- Procesar localmente el texto.
- Evitar transmitir información del usuario.
- Solicitar únicamente los permisos necesarios.
- Evitar ejecutar código procedente del contenido leído.
- Validar los recursos externos antes de incorporarlos.
- No requerir claves API de inteligencia artificial.
- Mantener separadas las configuraciones del usuario y los recursos del sistema.

## 13. Decisiones pendientes

- Selección del analizador lingüístico.
- Selección de estructuras de búsqueda.
- Selección del formato de almacenamiento.
- Selección de formatos gráficos.
- Selección del motor de animación.
- Mecanismo de seguimiento de lectura.
- Definición de contratos de datos concretos.
- Organización definitiva de carpetas y archivos.
- Límites cuantitativos de rendimiento.

## 14. Estado

La arquitectura descrita constituye una propuesta modular inicial.

No representa una implementación existente.

Las decisiones tecnológicas definitivas deberán respaldarse mediante experimentos reproducibles y criterios de aceptación.
