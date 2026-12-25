# Matriz de trazabilidad de Lectura_Veloz

**Versión:** 0.2  
**Estado:** Cobertura documental inicial completada

## 1. Objetivo

Relacionar los requisitos funcionales y no funcionales con sus criterios de aceptación, identificar limitaciones y facilitar la verificación del software.

## 2. Matriz de requisitos funcionales

| Requisito | Nombre | Criterios asociados |
|---|---|---|
| RF-01 | Detección de texto | CA-30 |
| RF-02 | Segmentación | CA-31 |
| RF-03 | Análisis lingüístico | CA-01, CA-37 |
| RF-04 | Comprensión estructurada | CA-09, CA-10, CA-11, CA-37 |
| RF-05 | Identificación de relaciones | CA-01, CA-02, CA-03, CA-05, CA-06, CA-07, CA-09, CA-10, CA-12, CA-26 |
| RF-06 | Extracción esencial | CA-23 |
| RF-07 | Destacado | CA-23 |
| RF-08 | Diccionario visual | CA-01, CA-14 |
| RF-09 | Normalización | CA-11, CA-37 |
| RF-10 | Reutilización gráfica | CA-07, CA-14, CA-26 |
| RF-11 | Catálogo de movimientos | CA-01, CA-02, CA-03, CA-08 |
| RF-12 | Composición de escenas | CA-01, CA-02, CA-03, CA-05, CA-06, CA-07, CA-08, CA-26 |
| RF-13 | Animación de personajes | CA-01, CA-02, CA-03, CA-05, CA-08, CA-26 |
| RF-14 | Secuencia narrativa | CA-09, CA-26 |
| RF-15 | Superposición visual | CA-16, CA-18 |
| RF-16 | Conservación del texto | CA-16, CA-17 |
| RF-17 | Negaciones | CA-04, CA-23 |
| RF-18 | Condiciones | CA-12 |
| RF-19 | Conceptos abstractos | CA-06, CA-24 |
| RF-20 | Asociaciones mnemotécnicas | CA-24, CA-26 |
| RF-21 | Personalización | CA-15 |
| RF-22 | Persistencia | CA-15 |
| RF-23 | Palabras desconocidas | CA-13 |
| RF-24 | Control de reproducción | CA-19 |
| RF-25 | Configuración visual | CA-32 |
| RF-26 | Seguimiento de lectura | CA-16, CA-18 |
| RF-27 | Caligramas animados | CA-25 |
| RF-28 | Reconocimiento OCR | Pendiente, funcionalidad futura |
| RF-29 | Recuperación activa | Pendiente, funcionalidad futura |
| RF-30 | Repetición espaciada | Pendiente, funcionalidad futura |

## 3. Matriz de requisitos no funcionales

| Requisito | Nombre | Criterios asociados |
|---|---|---|
| RNF-01 | Independencia de IA | CA-20, CA-21 |
| RNF-02 | Costo económico | CA-20 |
| RNF-03 | Consumo de tokens | CA-21 |
| RNF-04 | Funcionamiento local | CA-20 |
| RNF-05 | Memoria RAM | CA-22, CA-29 |
| RNF-06 | CPU | CA-22, CA-29 |
| RNF-07 | GPU | CA-29 |
| RNF-08 | Almacenamiento | CA-14, CA-29 |
| RNF-09 | Latencia | CA-29 |
| RNF-10 | Fluidez | CA-29 |
| RNF-11 | Dependencias | CA-33 |
| RNF-12 | Mantenibilidad | CA-34 |
| RNF-13 | Escalabilidad | CA-35 |
| RNF-14 | Compatibilidad | CA-36 |
| RNF-15 | Idioma | CA-37 |
| RNF-16 | Privacidad | CA-15, CA-21 |
| RNF-17 | Licencias | CA-38 |
| RNF-18 | Robustez | CA-13 |
| RNF-19 | Fidelidad semántica | CA-04, CA-10, CA-12, CA-13, CA-23, CA-24 |
| RNF-20 | Usabilidad | CA-27 |
| RNF-21 | Efectividad pedagógica | CA-27, CA-28 |
| RNF-22 | Carga bajo demanda | CA-22 |
| RNF-23 | Liberación de recursos | CA-22 |
| RNF-24 | Reproducibilidad | CA-29 |
| RNF-25 | Simplicidad | CA-39 |

## 4. Cobertura documental

| Categoría | Total | Con criterios asociados | Sin criterios asociados | Cobertura |
|---|---:|---:|---:|---:|
| Requisitos funcionales | 30 | 27 | 3 | 90 % |
| Requisitos no funcionales | 25 | 25 | 0 | 100 % |
| Total | 55 | 52 | 3 | 94,55 % |

Excluyendo las tres funcionalidades futuras, los 52 requisitos restantes tienen al menos un criterio de aceptación asociado.

Esta cobertura incluye el requisito experimental de caligramas animados, cuya implementación no es obligatoria para el primer MVP.

## 5. Indicadores de seguimiento

| Indicador | Resultado inicial |
|---|---:|
| Requisitos funcionales | 30 |
| Requisitos no funcionales | 25 |
| Requisitos totales | 55 |
| Criterios de aceptación | 39 |
| Requisitos con criterios asociados | 52 |
| Requisitos futuros sin criterios | 3 |
| Cobertura documental general | 94,55 % |
| Cobertura documental excluyendo funcionalidades futuras | 100 % |
| Criterios ejecutados y acreditados para el producto | 0 |
| Criterios pendientes de validación | 39 |

## 6. Funcionalidades futuras

- RF-28: Reconocimiento OCR.
- RF-29: Recuperación activa.
- RF-30: Repetición espaciada.

Estas funcionalidades recibirán criterios específicos cuando se incorporen al alcance de desarrollo.

## 7. Limitaciones y validaciones pendientes

La asociación entre requisitos y criterios no garantiza una cobertura completa de todas sus condiciones.

Antes de aprobar definitivamente la especificación deberán resolverse las siguientes limitaciones:

- Establecer umbrales de precisión y cobertura lingüística.
- Ampliar las pruebas de comprensión estructurada.
- Verificar todas las variantes lingüísticas contempladas.
- Comprobar la ausencia de costos obligatorios de ejecución.
- Establecer límites cuantitativos de rendimiento.
- Establecer umbrales de efectividad pedagógica.
- Comprobar específicamente la carga de recursos bajo demanda.
- Evaluar la facilidad de uso y la distracción visual.
- Evaluar la efectividad de las asociaciones mnemotécnicas sorprendentes.
- Comprobar la detección y el seguimiento del fragmento de lectura.
- Determinar los criterios obligatorios para cada versión del producto.

## 8. Reglas de mantenimiento

Cuando se incorpore un requisito nuevo, deberá asignarse un identificador único y establecerse al menos un criterio de aceptación asociado.

Cuando se modifique un requisito, deberán revisarse sus criterios de aceptación y actualizarse las pruebas correspondientes.

Ningún requisito se considerará cumplido sin evidencia verificable.

## 9. Historial de cambios

| Versión | Descripción |
|---|---|
| 0.1 | Identificación inicial de requisitos sin criterios asociados. |
| 0.2 | Incorporación de los criterios CA-30 a CA-39 y actualización de la cobertura documental. |
