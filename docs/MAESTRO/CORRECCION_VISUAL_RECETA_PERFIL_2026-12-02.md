# Corrección visual · Detalle de receta y Perfil · 02/12/2026

**Entrega técnica publicada y comprobada; aceptación estética y física pendiente.** Continúa la app existente sobre `6eafc44a372ea452e5df2fa1414e3f01ff21a862` / PR #39. La auditoría completa de la pareja visual anterior permanece cerrada con sus pruebas y alcance; esta entrega abre otro ajuste acotado y no inicia B08.4.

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


## Resultado local y corrección del oráculo

La compilación de la interfaz, sus 438 inputs y los 308 recursos se mantienen idénticos durante las pruebas. Resultado visual lógico: **96 casos** = 60 regresiones anteriores comprobadas en la primera corrida + 36 casos nuevos repetidos íntegramente tras corregir su detector. No se presenta como una única corrida Playwright. Los 60 recorridos de compra y los 40 casos de privacidad pasan por separado; total lógico local de 196 casos. Tipos correctos. [Trazabilidad local](../../design/visual-recipe-profile/reports/local-preparation.json).

El primer informe 96 se conserva con 95 pasadas y un fallo en DE430: WebKit asignó un rectángulo de 395,93 píxeles a una línea con espacio colapsado, frente a 394 de su contenedor. La medición de caracteres visibles dio cero glifos desbordados. El detector mantiene la tolerancia de 1 píxel y, si un Range global desborda, comprueba los glifos no blancos. No se cambió producto ni export para satisfacer el test. Las 36 nuevas pasan sin fallos, omisiones o intermitencias; se reutilizan únicamente las 60 regresiones cuyos archivos y código exportado no cambiaron. Las capturas usadas para comparar proceden de estados QA equivalentes, con seis imágenes anteriores y 205 posteriores verificadas.

La fuente inicial 286e9a7 contiene el producto; el siguiente commit incorpora el oráculo corregido y este resultado. El paquete público no cambia por esa corrección de pruebas. CI de la fuente final y staging continúan como gates de publicación.


## Continuación REV3 · parche compatible de Expo

El propietario entrega [REV3](fuentes/JJ_PLAN_CODEX_2026-12-02_REV3.md) y encarga terminar únicamente PR #40. No se reinician los bloques cerrados ni se inicia B08.4. La comprobación remota de `ccc67bf` y su reproducción local detectaron dos parches esperados dentro de SDK 58: Expo 58.1.1 y expo-location 58.0.24. Se modifican solo esas dos dependencias directas; el lock generado por npm recoge los transitivos exigidos por Expo, incluido Metro 0.88.1, y resoluciones compatibles de Babel. Se revisó el árbol sin introducir overrides nuevos ni editar el lock a mano.

La afirmación anterior de dependencias intactas corresponde al checkpoint previo al incidente. El producto sigue limitado a los dos TSX descritos. Ahora 434 de los 438 inputs de PR #39 permanecen idénticos: cambian esos TSX y package.json/lock. Instalación limpia sin scripts, compatibilidad y consulta npm de esta fuente se comprueban de nuevo. La equivalencia de export determinará qué pruebas previas pueden reutilizarse; no se transfieren sus PASS a un artefacto diferente por declaración. CI, staging y dos capturas comparables de Inicio quedan pendientes hasta sus recibos finales. La producción y main se conservan.


La instalación limpia, compatibilidad, tipos, 2.711 unitarias en 50 archivos y export web pasan; npm informa cero avisos conocidos. Los 308 recursos y metadata conservan sus bytes; el bundle JavaScript y su referencia en index.html cambian por el nuevo toolchain. Por ello se ejecutará la matriz completa necesaria de 96 visuales, 60 recorridos y 40 casos de privacidad sobre este export. Las 196 pruebas anteriores conservan su propio artefacto y no se atribuyen al nuevo. [Recibo del parche](../../design/visual-recipe-profile/reports/sdk-patch.json).


## Cierre técnico REV3 · fuente c1a2a2d

[PR #40](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/40) termina esta entrega sin fusión. Fuente exacta `c1a2a2dce827d326161794a144668a1f1008f498`, árbol `33d165ab7c464703efce3835495cd25ad3b47abc`. Los checkpoints previos conservan su fecha y artefacto. [Verificación final](../../design/visual-recipe-profile/reports/verification.json).

El parche compatible pasa instalación limpia, compatibilidad, tipos, 2.711 unitarias/50 archivos, consulta npm sin avisos conocidos y export web. Ambas CI de la fuente pasan, incluidos 178 casos Python y reproducción de catálogo/fotos. El cambio real de bundle motivó 96 visuales en una sola corrida nueva  + 60 recorridos  + 40 privacidad, todos correctos, cero fallos/omisiones/intermitencias. Los informes anteriores se conservan; esta repetición completa responde al cambio real de bundle y no se suma como cobertura nueva. Los 308 recursos, logo/Manrope, 157 recetas, siete documentos y dominios permanecen conservados; 434/438 inputs de PR #39 coinciden. El delta de fuente y cierre se comprueba sin reabrir el escaneo completo anterior.

El primer proceso de comprobación remota se interrumpió antes de producir recibos; sus logs se conservan y se retoman solo los controles remotos incompletos sobre el mismo despliegue. Las pruebas locales no se repiten.

Staging `dpl_AvfJMhkHPE2sJxZUBjiu4KSMPHRf`, READY: https://jj-compra-inteligente-83uzcbejy-cmj2hwhc6b-1051.vercel.app. Sus 313 archivos públicos coinciden con el paquete probado; se verifican cuatro idiomas/319 recursos HTTPS, 36 casos receta/Perfil publicados, 84 capturas y cinco auxiliares 404. El transporte existente verifica TLS mediante proxy/CA gestionados y comprueba el hash del bundle antes de servir los cuerpos remotos exactos al navegador; no se desactiva TLS ni la protección. Acceso temporal entregado solo por conversación hasta `2026-12-03T20:29:59Z`. Configuración/SSO/dominios y producción canónica conservados; el alias personal de staging avanza automáticamente por Vercel, sin asignación manual ni promoción.

Las dos capturas reales de Inicio de REV3 usan español, misma fixture/estado/SHA, viewport 375×812 CSS y escala 2, mobile/touch y UA explícitos iPhone/WebKit y Android/Chromium. Resultado PASS sin errores de página ni desbordamiento horizontal; sus configuraciones, fechas y hashes están en la verificación final. Son perfiles emulados, no dispositivos físicos. Las capturas finales de receta/Perfil y foto/pasos/advertencias se conservan en la evidencia privada y se entregan por conversación. La aceptación estética del propietario, VoiceOver/TalkBack físicos, texto grande/safe areas y distribución firmada permanecen pendientes separados; no se convierten en un nuevo gate de desarrollo. No se inicia B08.4 ni se afirma el MVP completo.
