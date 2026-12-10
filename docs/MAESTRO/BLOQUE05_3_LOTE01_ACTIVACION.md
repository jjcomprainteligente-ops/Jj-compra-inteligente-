# B05.3 · Activación editorial del lote 01

La entrega parte del PR #41, cierre de compra repartida. Aplica exclusivamente las decisiones documentadas del primer lote de revisión culinaria. El validador del PR #31 confirmó la identidad de las diez recetas, sus contextos y sus huellas. Los diez hashes de ficha coinciden con los del catálogo V3 instalado.

El archivo recibido `JJ_B05_3_LOTE_01_REVISADO.json` tiene SHA-256 `e7da2a5ca2813ca3ec14209b3a09271093483440093008de3fe1c00430199b10`. Se conserva íntegro como evidencia privada. La proyección versionada incluye las decisiones, identificadores, huellas y firmas del contenido revisado. La justificación y la identidad de la persona revisora quedan en el original.

| Decisión | Recetas del lote |
| --- | --- |
| Plato principal | JJ-E03-002, JJ-E03-004, JJ-E03-007, JJ-E03-010 |
| Postre | JJ-E03-003, JJ-E03-006, JJ-E03-009 |
| Otros platos | JJ-E03-001, JJ-E03-005, JJ-E03-008 |
| Vegana | JJ-E03-002, JJ-E03-007 |
| Vegetariana | JJ-E03-003, JJ-E03-008, JJ-E03-009 |
| Revisada para el catálogo general | JJ-E03-004, JJ-E03-010 |
| Dieta pendiente | JJ-E03-001, JJ-E03-005, JJ-E03-006 |

Descubrir recetas muestra la categoría respaldada en los cuatro idiomas de interfaz. Los filtros dietéticos existentes incorporan las cinco clasificaciones restrictivas y conservan sus otros criterios. Las dos decisiones generales y las tres pendientes quedan fuera de los filtros restrictivos. Las clasificaciones corresponden a la preparación recibida. La compra de ingredientes preparados sigue sujeta a comprobación de etiquetas, composición y trazas. Los avisos de alérgenos permanecen en la receta.

La firma compara ingredientes medidos y sin medida, notas, pasos y advertencias con una instantánea estática. Si cualquiera de esas secciones cambia, se retira la clasificación hasta nueva revisión. El enlace a las fichas también exige el mismo hash de origen. Se conservan las 157 recetas, fotos, raciones, tiempos, traducciones y los siete documentos locales. La activación reduce el pendiente editorial a 140 categorías y 143 decisiones dietéticas.


## Comprobaciones · 08/12/2026

La fuente `62874ce6b3f7bb26f4ab5b5229235c6edf1a9954` y árbol `7b6d2088bee55fcb77050ffc82418a513df3bfe5` corresponden al export publicado. La CI de push y PR pasó en la fuente exacta. Los hashes de 444 inputs vinculan los 311 archivos del export al código. Los 308 recursos coinciden por hash con B08.4. La consulta npm no informó vulnerabilidades conocidas y el escaneo del delta no encontró secretos. Se preserva el alcance de las auditorías previas.

La prueba web de menús verifica seis resultados veganos, sus dos categorías nuevas y el rechazo de un plan de 14 por insuficiencia. Tras cancelar se comprueban los siete documentos. Tras confirmar se comprueban un único guardado y la reapertura del menú de seis. En el primer intento, el test buscó un rótulo antiguo de plato. Se corrigió el selector y pasaron los 12 casos sobre los mismos bytes, con sus informes originales conservados. Las expectativas unitarias que contaban solo cuatro veganas se actualizaron a los seis IDs exactos.

Staging `dpl_735AKHPFxvCqwk9m5qiCsxHgoPV8`, READY y con acceso temporal hasta `2026-12-09T18:53:25Z`. Se comprobaron 12 casos de menús, 319 recursos HTTPS en cuatro idiomas y cinco rutas auxiliares 404. La comprobación de red conserva TLS y coteja los hashes de los cuerpos servidos. La navegación probada es web en Chromium y WebKit. Siguen pendientes la aceptación en dispositivos físicos y la revisión de los lotes siguientes.

[Recibo de verificación](../../design/culinary-review/reports/lote-01-verification.json) · [PR #42](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/42).
