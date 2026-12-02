# Corrección visual · Menús y Ahorro · 02/12/2026

**Composición y recorridos comprobados localmente; privacidad y publicación en curso.** Segunda entrega de la pareja visual iniciada con Inicio/Mi compra en el PR #38. Continúa sobre la app existente, base `6a79b73c948bac2acc5a846813e3622a738b9bdc`; no inicia B08.4 ni cambia arquitectura, datos o servicios.

## Referencias y cambios

Prevalecen las vistas [04 Ahorro](../../referencias/gpt6-v2/extraidos/v2/02_VISTAS_CANONICAS/04_ahorro.png), [05 Menús](../../referencias/gpt6-v2/extraidos/v2/02_VISTAS_CANONICAS/05_menus.png) y el contrato GPT-6 V2 / Verde Mercado Premium. La comparación anterior/actual usa la misma lista QA de cuatro productos sin precio, presupuesto de prueba de 60 euros y un plan de cinco recetas, en contextos aislados. No son datos iniciales de la aplicación ni información comercial.

En Menús, la primera receta quedaba casi fuera de la vista de 375 × 812 porque dos configuradores y sus ayudas precedían al plan. Ahora el orden es título/selector → resumen real de N comidas/personas → todas las recetas → revisar ingredientes → descubrimiento → configuración y propuesta. Se conservan todos los N IDs; los dos platos de ejemplo de la maqueta no autorizan recortar un plan real. Las filas mantienen fotos o ilustración existente, sustitución y detalle; las descripciones accesibles añaden índice, tiempo y personas. Sin plan se muestra primero la explicación, resumen y acción Preparar; los contadores permanecen disponibles después.

En Ahorro se afinan proporciones de presupuesto, tipografía y estado neutral, y se centra el CTA. Nombre de lista, importe y gasto real tienen descripción accesible web y pista nativa. Se conservan importes, registros, herramientas manuales, avisos de cobertura y acciones. Un producto marcado no se convierte en pago confirmado; la prueba con un gasto QA de 12,34 euros comprueba esa separación.

## Conservación y auditoría de la pareja

Solo cambian dos archivos de aplicación: `MenuWorkspace.tsx` y `SecondaryScreens.tsx`. Se mantienen siete documentos locales, sus esquemas y callbacks de dominio. No hay nuevas dependencias, cuentas, permisos, rutas de API, servicios, precios oficiales ni escrituras añadidas. No se modifican las otras pantallas del archivo SecondaryScreens.

La auditoría compara esta entrega con `6a79b73` y ambas entregas visuales con `4995d07`. De los 438 inputs de la fuente anterior, 436 permanecen idénticos; en la pareja completa son 432 idénticos. Los seis cambios acumulados son dos archivos de UI de la entrega anterior, su catálogo visual, el lockfile de herramientas ya parcheado y los dos TSX actuales: concretamente ShoppingApp, HomeList, visual.ts, package-lock, MenuWorkspace y SecondaryScreens. `package.json`, dominio, almacenamiento, recetas, referencias, originales y activos se conservan. Los 308 recursos exportados de esta entrega son idénticos a los de la preview anterior.

Se verifican 75 originales del manifiesto, incluidas las 16 vistas canónicas, y el SHA-256 del PNG oficial `ab7813942787048ff9a37ef86bce0b45bcf6e4a739e7427e679028e008c57596`. README y Estado conservan exactamente su sufijo histórico; Plan y Decisiones son append-only. Manrope y la paleta canónica no cambian.

El escaneo de archivos actuales de la fuente pasa por clasificación: Gitleaks 8.30.1 examinó 2.136 archivos/265.803.428 bytes; salida original 1 con 17 avisos. Los 17 coinciden por regla, archivo y hash de línea con espacios de nombres locales previamente revisados: cero secretos confirmados y cero hallazgos sin resolver. No se alteran reglas. El alcance es el árbol de trabajo, sin historial Git, contenido interno de archivos comprimidos ni credenciales ignoradas de ejecución. El delta posterior se comprueba por separado. La consulta npm actual no comunica vulnerabilidades conocidas; se conserva el parche de herramientas de la entrega anterior. Esto no certifica seguridad absoluta ni permisos de servicios que esta entrega no activa.

## Verificación y límites

Tipos, exportación desde caché limpia y estabilidad de los 438 inputs durante la compilación pasan. Las 2.711 unitarias en 50 archivos pasaron el 01/12; la CI volverá a ejecutarlas sobre la fuente que se publique. La matriz local pasa 60 casos visuales de las cuatro pantallas, cuatro idiomas, Chromium y WebKit 375/430; recorridos de compra y regresiones de privacidad de menús sobre exportación fija. La matriz nueva comprueba conservación de N platos, ausencia de escrituras al consultar/cancelar, persistencia después de confirmaciones, accesibilidad, gasto independiente y una foto V3 real. Los intentos fallidos por oráculos se conservan y no se suman como éxitos.

Capturas, comparación y recibos permanecen privados en `scratch/jj-visual-v2-menus-ahorro-2026-12-01/`. La [guía](../../design/visual-secondary/README.md) distingue evidencia histórica y nueva. La matriz de cuatro pantallas y los 60 recorridos de compra pasan sin omisiones ni intermitencias. La regresión de privacidad de menús, GitHub/CI, el cierre de auditoría y staging protegida siguen pendientes en este checkpoint. [Resultados locales](../../design/visual-secondary/reports/local-preparation.json). La publicación debe cotejar recursos y código con la fuente registrada antes de compartir el enlace temporal.

La corrección no implica igualdad píxel a píxel, aprobación estética del propietario ni revisión de las 16 pantallas completas. Se mantienen los datos reales frente a los ejemplos de la maqueta. Los cinco platos QA requieren scroll; los estados y las cadenas largas pueden ocupar más alto que la referencia. VoiceOver/TalkBack físicos, texto grande del sistema, teclado/safe areas nativos y distribución firmada continúan pendientes. No se inicia otro bloque automáticamente.
