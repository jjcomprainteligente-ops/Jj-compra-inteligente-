# Corrección visual · Detalle de receta y Perfil · 02/12/2026

**En verificación local.** Continúa la app existente sobre `6eafc44a372ea452e5df2fa1414e3f01ff21a862` / PR #39. La auditoría completa de la pareja visual anterior permanece cerrada con sus pruebas y alcance; esta entrega abre otro ajuste acotado y no inicia B08.4.

## Referencias y cambios

Prevalecen las vistas [06 Detalle de receta](../../referencias/gpt6-v2/extraidos/v2/02_VISTAS_CANONICAS/06_detalle_receta.png), [15 Perfil](../../referencias/gpt6-v2/extraidos/v2/02_VISTAS_CANONICAS/15_perfil_hogar.png) y el contrato GPT-6 V2 / Verde Mercado Premium. No se crea identidad nueva. La comparación anterior/actual conserva el mismo estado QA aislado: lista de cuatro productos sin precio, presupuesto de prueba de 60 euros, menú de cinco IDs y preferencias explícitas.

En detalle, la foto grande y el aviso temporal empujaban todos los ingredientes fuera de la primera vista móvil. Se priorizan título y metadatos → raciones → ingredientes completos → foto recibida → pasos y advertencias. La foto conserva el recurso detail de 960 píxeles y el modo contain; no se recorta ni reemplaza. Los 150 detalles recibidos incluyen 148 imágenes de 960×640 y dos de 960×720; el marco existente mantiene visibles ambos formatos. Se conservan las notas temporales, cantidades, redondeos, ingredientes sin medida, pasos, editoriales y alérgenos. Los botones de 44 puntos y la revisión mantienen sus callbacks. La CTA centra el texto sin cambiar su acción.

Se corrige una omisión concreta del detalle antiguo: las notas de ingredientes legacy existían en datos y en los cuatro recursos de traducción, pero el render las excluía por ID. Retirar esa condición permite ver, por ejemplo, la nota sobre agua de casa. No modifica datos ni cantidades. No se añaden casillas decorativas ni se ocultan ingredientes para copiar los tres ejemplos de la maqueta.

Perfil agrupa las cinco filas principales —modo local, hogar, presupuesto, tiendas y privacidad— antes del estado de colaboración familiar. Idioma, notificaciones y los demás ajustes permanecen en la zona de preferencias, accesibles con scroll. Las filas reducen su mínimo a 60 puntos, conservan subtítulos completos y describen idioma/origen o presupuesto mediante aria-describedby web y pista nativa. Se mantienen los testIDs y callbacks anteriores, navegación de retorno y honestidad de modo local/sin sincronización.

## Conservación y seguridad

Solo se modifican las ramas de detalle/Perfil y estilos propios en `MenuWorkspace.tsx` y `SecondaryScreens.tsx`. Se mantienen la composición ya comprobada de Inicio, Mi compra, Menús y Ahorro, todos los datos/callbacks, siete documentos locales, sus esquemas y las confirmaciones. Sin dependencias, autenticación, permisos, servicios, rutas API o escrituras nuevas. RecipePhoto, FlowPage, archivos de datos, dominio y almacenamiento permanecen intactos.

De los 438 inputs de la fuente anterior, 436 son idénticos: los dos archivos modificados son los mismos que en la entrega previa, con cambios en otras ramas. Se verifican 75 originales del kit, incluidas las 16 canónicas, y los 308 recursos exportados conservan su hash. Logo oficial y Manrope se conservan. El presupuesto sigue siendo elegido por la persona; marcar un producto no registra un pago ni acredita ahorro. Esta entrega no activa hogares compartidos o cuentas.

La consulta npm y compatibilidad pasan sin modificar el lockfile. El delta de fuente y los documentos se escanean antes de publicar; el escaneo completo y la clasificación de 17 nombres locales sin secretos confirmados de la auditoría anterior conservan su fecha y alcance. No se atribuyen como un nuevo escaneo de historial o archivos comprimidos, ni se afirma seguridad absoluta.

## Verificación prevista

Exportación desde caché limpia, estabilidad de los 438 inputs y tipos pasan. La nueva matriz añade 36 casos de receta V3, receta legacy y Perfil a los 60 anteriores: 96 en cuatro idiomas, Chromium y WebKit 375/430. Se ejecutan también los 60 recorridos de compra y 40 casos de privacidad. Los casos comprueban orden, contenido completo, foto real, raciones 1–12, cancelación/revisión sin escrituras, callbacks de retorno y cambio de idioma que solo modifica preferencias. La comprobación de cantidades usa oráculos públicos fijos y no el escalador del dominio como respuesta esperada.

Las capturas y recibos permanecen privados en `scratch/jj-visual-v2-receta-perfil-2026-12-02/`; los tokens y trazas no se incorporan a Git. Seis capturas before/after-root 375/430 usan exactamente el mismo estado. [Guía de evidencia](../../design/visual-recipe-profile/README.md).

Matriz final, CI y staging pendientes en este checkpoint. No equivale a aprobación estética del propietario o a igualdad píxel a píxel. Las fotos reales, ingredientes completos, avisos y controles funcionales explican diferencias con los ejemplos de maqueta. Las demás vistas, lectores físicos, texto grande del sistema, teclado/safe areas y distribución firmada continúan pendientes.
