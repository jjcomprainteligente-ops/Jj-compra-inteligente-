# B08.4 · Compra repartida entre dos tiendas

Esta entrega continúa la candidata de PR #40 (`2f857be`) según el orden de REV3. La compra repartida se abre desde Ahorro → Mis precios → Revisar cesta manual. Tras revisar dos establecimientos y calcular su comparación, el botón **Preparar compra repartida** muestra un plan temporal que se puede cerrar y volver a revisar.

Cada producto pendiente se asigna entero a una tienda. Los precios son observaciones manuales sin verificar. Para competir por un mismo producto, las dos ofertas requieren confirmación cruzada de equivalencia. Si solo hay una oferta válida, basta con la confirmación original de esa oferta para el producto. Las revisiones deben corresponder al mismo conjunto de necesidades, código postal, canal y fecha. Los establecimientos declarados deben distinguirse y sus observaciones deben ser independientes.

El cálculo elige el menor desembolso de envases completos por producto. En empate elige el menor sobrante y, si persiste, la primera revisión. El coste proporcional de consumo y la cantidad sobrante se muestran por separado. La cobertura cuenta productos pendientes y excluye los ya marcados como comprados. Solo con cobertura completa aparece el subtotal de toda la lista. En cobertura parcial se muestran los productos ya asignados y los pendientes, con la causa visible.

Cada tienda muestra sus propios gastos declarados y el mínimo aplicado al importe de sus productos asignados. Las promociones, transporte, IGIC, stock y condiciones comerciales siguen pendientes de verificación. El subtotal incluye exclusivamente productos. Los enlaces salen del catálogo oficial de formatos y se abren por separado, sin datos de la lista. El plan vive en memoria y comparte la comprobación de frescura de las revisiones. Cambios de lista, observaciones, día o foco pueden invalidarlo. La interfaz en ES, EN, DE y FR usa los componentes y formatos EUR existentes.

## Auditoría de B08.3 y B08.4

Se conserva la evidencia de B08.3 en su fuente original. El delta de B08.4 comparte su validador de entrada y los guardias de frescura. El motor de envases, el catálogo de comercios y los documentos persistidos conservan sus contratos. La revisión de la pareja cubre la selección y su aritmética, vigencia y ámbito, aislamiento de la navegación externa, cancelación, persistencia, estados de accesibilidad y ausencia de cambios en activos y dependencias. Los resultados del nuevo artefacto se registran aquí al comprobarlos.


## Resultados comprobados · 03/12/2026

Fuente `5334810fc8d3798b446ebb6eb85bc7dc7066f4b3` y árbol `6bf90a79cb415f9efbd735d53300c3ea22b322cf`. Ambas CI correctas. Pasa TypeScript, la comprobación de Expo, la compilación web, 2.732 unitarias en 51 archivos y 178 pruebas Python en CI. npm informa cero vulnerabilidades conocidas. Los 308 recursos exportados coinciden por hash con PR #40, incluido el PNG oficial. Los 441 inputs corresponden al artefacto publicado. Se mantienen los 157 IDs de recetas y los siete documentos locales.

La prueba de reparto da 12/12 en español, inglés, alemán y francés, con Chromium y WebKit 375/430. Ejercita coberturas del 0 %, 50 % y 100 %, envases completos, consumo, sobrante, mínimos y gastos desconocidos. Con la fixture aislada, 1,20 € de leche asignada a A y 4,00 € de arroz asignado a B producen 5,20 € de productos. El mínimo de A es de 3,00 € y queda sin alcanzar. La prueba intercepta los dos enlaces oficiales y comprueba que son independientes, sin datos de la lista. La cancelación y reapertura preservan los bytes de los siete documentos. Se verifican el estado expandido, los controles de 44 puntos y la ausencia de desbordamiento horizontal en estados capturados.

Las 36 comprobaciones de B08.3 combinan trece casos completados antes de una interrupción, acreditados por el registro secuencial y las capturas requeridas, con una corrida posterior de 23 resultados JSON sobre el mismo export. Se mantienen las evidencias originales y se evita atribuirlas a una sola corrida. Pasan tres casos adicionales de B08.2 en WebKit 375 y español. Las matrices históricas de B08.3 conservan su propia fuente y fecha.

El despliegue `dpl_AENEAhUHsUjzFKqgNixdeDWdvj7N` de staging, READY y protegido, coincide con 313 archivos públicos verificados. En la vista publicada pasan 12 casos de reparto y 48 capturas, 319 recursos HTTPS en cuatro idiomas y cinco respuestas 404 para los archivos auxiliares. La comprobación de HTTPS usa el transporte existente con TLS y el hash del bundle. Producción canónica y configuración de Vercel se preservan. Acceso temporal por conversación hasta `2026-12-04T20:43:21Z`.

La auditoría de pareja revisó la reutilización del validador de B08.3, el origen de ofertas, las condiciones de vigencia, la separación entre subtotal y costes externos, las lecturas de frescura y los enlaces. La mejora de accesibilidad conserva el disparador al abrir y cerrar, con su estado expandido anunciado. El escaneo por delta da cero hallazgos nuevos y los hashes de todos los archivos restantes enlazan con los escaneos previos. Los 17 nombres de almacenamiento ya clasificados conservan la evidencia original. Historial, ignorados e interiores de archivos comprimidos quedan fuera del escaneo. WebKit y Chromium aquí corresponden a pruebas web en navegador. Quedan la aceptación física y la verificación de disponibilidad, condiciones y precios oficiales.

[Verificación reproducible](../../design/basket-split/reports/verification.json) · [PR #41](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/41).
