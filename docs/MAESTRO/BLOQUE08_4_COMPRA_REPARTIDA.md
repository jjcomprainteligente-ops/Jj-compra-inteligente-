# B08.4 · Compra repartida entre dos tiendas

Esta entrega continúa la candidata de PR #40 (`2f857be`) según el orden de REV3. La compra repartida se abre desde Ahorro → Mis precios → Revisar cesta manual. Tras revisar dos establecimientos y calcular su comparación, el botón **Preparar compra repartida** muestra un plan temporal que se puede cerrar y volver a revisar.

Cada producto pendiente se asigna entero a una tienda. Los precios son observaciones manuales sin verificar. Para competir por un mismo producto, las dos ofertas requieren confirmación cruzada de equivalencia. Si solo hay una oferta válida, basta con la confirmación original de esa oferta para el producto. Las revisiones deben corresponder al mismo conjunto de necesidades, código postal, canal y fecha. Los establecimientos declarados deben distinguirse y sus observaciones deben ser independientes.

El cálculo elige el menor desembolso de envases completos por producto. En empate elige el menor sobrante y, si persiste, la primera revisión. El coste proporcional de consumo y la cantidad sobrante se muestran por separado. La cobertura cuenta productos pendientes y excluye los ya marcados como comprados. Solo con cobertura completa aparece el subtotal de toda la lista. En cobertura parcial se muestran los productos ya asignados y los pendientes, con la causa visible.

Cada tienda muestra sus propios gastos declarados y el mínimo aplicado al importe de sus productos asignados. Las promociones, transporte, IGIC, stock y condiciones comerciales siguen pendientes de verificación. El subtotal incluye exclusivamente productos. Los enlaces salen del catálogo oficial de formatos y se abren por separado, sin datos de la lista. El plan vive en memoria y comparte la comprobación de frescura de las revisiones. Cambios de lista, observaciones, día o foco pueden invalidarlo. La interfaz en ES, EN, DE y FR usa los componentes y formatos EUR existentes.

## Auditoría de B08.3 y B08.4

Se conserva la evidencia de B08.3 en su fuente original. El delta de B08.4 comparte su validador de entrada y los guardias de frescura. El motor de envases, el catálogo de comercios y los documentos persistidos conservan sus contratos. La revisión de la pareja cubre la selección y su aritmética, vigencia y ámbito, aislamiento de la navegación externa, cancelación, persistencia, estados de accesibilidad y ausencia de cambios en activos y dependencias. Los resultados del nuevo artefacto se registran aquí al comprobarlos.
