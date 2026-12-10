# B05.3 · Activación editorial del lote 02

El lote continúa el PR #42 sobre el cierre `5a64d514ef2cf5a34384d28cfd4ec06169a9dbd7`. El origen es `referencias/revision-culinaria/B05_3/lotes/lote_02_011_020.json`, blob `a3f418623cf4c03d14fa1ac27038f1129b14f3c4`. El adjunto R2 tiene 193.067 bytes y SHA-256 `f3115482223802ebed800ab4bf82f9a845eb353616402f6caea6c80c2407f5f9`. El original se conserva en privado.

Antes de la incorporación se ejecutaron los dos comandos del repositorio. `--check` reprodujo 150 fichas, 15 lotes y 17 archivos. `--validate-response` aceptó 10 recetas con 10 categorías y 10 dietas revisadas. Verificó la estructura y el contexto, con `applicationActivated=false` y `editorialJudgmentCertified=false` en ese paso. Los diez hashes de ficha coinciden con el catálogo V3 instalado. Se contrastó R2 con el lote original. La diferencia respecto a R1 procede de la nota de entrega, ya que el adjunto recibido es R2.

| Decisión | Recetas del lote |
| --- | --- |
| Plato principal | JJ-E03-011, JJ-E03-013, JJ-E03-014, JJ-E03-015, JJ-E03-016, JJ-E03-018, JJ-E03-020 |
| Postre | JJ-E03-012 |
| Otros platos | JJ-E03-017, JJ-E03-019 |
| Vegana | JJ-E03-016, JJ-E03-017 |
| Vegetariana | JJ-E03-012, JJ-E03-013, JJ-E03-015 |
| Catálogo general (`any`) | JJ-E03-011, JJ-E03-014, JJ-E03-018, JJ-E03-019, JJ-E03-020 |

Las condiciones de los bizcochos y el mascarpone, kecap manis, salsa de soja y garam masala se muestran como indicaciones de elección en los cuatro idiomas. Las salsas deben ser de composición vegetal para la opción vegetariana. Los avisos originales de ingredientes y alérgenos permanecen en la receta. Los cinco `any` quedan fuera de los filtros restrictivos. El cuajo variable se conserva como incertidumbre en las dos recetas de queso. La elección precisa del producto y sus trazas siguen sujetos a comprobación de etiqueta.

Se preservan las diez filas del lote 01 y la firma estática condiciona cada decisión del lote 02 al contenido revisado. Se conservan las 157 recetas, fotos, raciones, tiempos, traducciones de recetas y los siete documentos locales. El pendiente editorial de V3 pasa a 130 categorías y 133 dietas. Las nueve referencias de ALDI quedan registradas para un trabajo B06 separado, con coordenadas y recibos técnicos por comprobar. La discrepancia 2/2A y el 403 notificado de Mercadona siguen pendientes.


## Comprobaciones · 10/12/2026

El commit `efb012eda231618699e1a5df4416badf86d4b60c` y su árbol `93259d1c37b20806cb443cb4862f9fe35730f355` identifican la versión publicada en staging. Los controles de GitHub pasaron para ese commit. El control de compatibilidad exigió Expo 58.1.2, expo-status-bar 58.0.6 y React Native 0.88.2 dentro del SDK 58. El commit separado aplica esos tres parches directos y actualiza la fijación existente de minimatch 11.0.8 a 11.0.10 para corregir el aviso bajo GHSA-3924-r96c-gp9w. Pasaron la instalación limpia sin ejecutar scripts, la comprobación de compatibilidad, el chequeo de tipos, cinco pruebas de patrones usados por Expo y la compilación web. `npm audit` devolvió cero avisos y Gitleaks finalizó con cero hallazgos en los archivos modificados.

Se verificaron las huellas de los 444 archivos de entrada y de los 311 archivos de la compilación web. Los 308 recursos coinciden por hash con el lote 01. La matriz editorial comprueba los ocho resultados veganos, los dieciséis vegetarianos, las condiciones antes de elegir ingredientes, el rechazo de un plan de 14 por insuficiencia y la conservación de siete documentos al cancelar. Tras confirmar comprueba un único guardado y la reapertura del menú de ocho comidas. Los seis casos de Inicio y Mi compra amplían la cobertura del cambio de SDK. Las decisiones del lote 01 se vuelven a ejercer sin repetir la matriz anterior completa.

En el primer intento, el verificador de recursos buscó JJ-E03-016 en la primera página del catálogo sin filtros. La página muestra 20 recetas y la ficha ocupa la posición 23. Se repitió el mismo verificador en la misma versión de staging con JJ-E03-013, visible en la posición 20. El ensayo de los filtros comprueba JJ-E03-016 por ID. Los recibos de ambos intentos se conservaron.

La vista de prueba `dpl_E9xqrz9yXoBCQkv9JzVNPy3q7Yzs` quedó disponible con acceso temporal hasta `2026-12-11T10:47:06Z`. Se comprobaron 12 casos de menús, 319 recursos HTTPS en cuatro idiomas y cinco rutas auxiliares que devolvieron HTTP 404. Las pruebas visuales usaron Chromium de escritorio y WebKit a 375 y 430 píxeles de ancho. Node verificó TLS y las huellas de los cuerpos servidos antes de entregarlos a los navegadores. Este método deja pendiente comprobar la conexión HTTPS nativa en un iPhone. Quedan la aceptación en dispositivos físicos, etiquetas comerciales y los lotes siguientes.

[Recibo de verificación](../../design/culinary-review/reports/lote-02-verification.json) · [PR #42](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/42).
