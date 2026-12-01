# Corrección visual · Inicio y Mi compra · 01/12/2026

**Publicada y comprobada; revisión estética del propietario pendiente.** La observación del propietario sobre la distancia entre la app y la maqueta cambia la prioridad inmediata: corregir composición visible antes de avanzar a B08.4. Esta entrega actúa sobre la app existente; no inicia un producto nuevo ni modifica el motor de menús, los datos comerciales o las cestas.

## Referencia y diagnóstico

Prevalecen las vistas [02 Inicio](../../referencias/gpt6-v2/extraidos/v2/02_VISTAS_CANONICAS/02_inicio.png) y [03 Mi compra](../../referencias/gpt6-v2/extraidos/v2/02_VISTAS_CANONICAS/03_mi_compra.png), junto con el [contrato visual V2](../../referencias/gpt6-v2/extraidos/v2/04_DOCUMENTACION/02_CONTRATO_VISUAL_DATOS.md). No se abren nuevas alternativas de identidad. Las propuestas antiguas de M3 o Verde Noche no sustituyen Verde Mercado Premium.

La base de comparación es `4995d07319c4ff705a8640f0e0bc6d7b1a8f2cea`, cierre de B08.3. Las capturas anteriores proceden de su export web existente, en un contexto QA aislado de 375 × 812. La lista se siembra explícitamente con cuatro productos sin precio y presupuesto de prueba de 60 euros; no se añade contenido inicial ficticio a la aplicación.

Las capturas confirman dos desviaciones de jerarquía: Inicio intercalaba una tarjeta de planificación antes del buscador y adelantaba la acción principal antes de las categorías en teléfonos pequeños. Mi compra apilaba búsqueda, gestión y presupuesto antes de la primera categoría. Así, las ideas quedaban fuera de la primera vista y apenas se veía el primer producto de la lista QA.

## Cambios de presentación

- Inicio recupera título → búsqueda con micrófono → categorías → presupuesto → acción principal → ideas para cocinar, sin cambiar ese orden según la altura. Las categorías reducen su mínimo de 72 a 56 puntos y la acción principal centra su texto.
- Los accesos existentes de planificación por recetas/presupuesto y el escáner se conservan después de las ideas. Continúan siendo acciones explícitas; esta entrega no incorpora lógica de generación adicional.
- Mi compra utiliza el título canónico, acceso de búsqueda por icono y selector compacto con nombre y recuento. Los productos preceden al presupuesto detallado y a renombrar, compartir o eliminar lista; todas esas acciones se conservan.
- La zona del nombre y sus detalles abre el editor existente. El marcado y la eliminación siguen siendo controles separados de al menos 44 × 44 puntos. Se conserva la confirmación de las acciones destructivas. El botón amarillo de añadir centra su etiqueta.
- Las etiquetas nuevas permanecen centralizadas en español, inglés, alemán y francés. Cantidad, precio, nota y recuento disponen de descripción web y pista accesible nativa; la agrupación del botón no debe suprimir esos detalles.

## Conservación y seguridad

Sin migración de arquitectura, dependencias, esquema, autenticación, servicios, endpoints, permisos o escrituras nuevas. Se conservan los siete documentos locales, los callbacks de edición, marcado y borrado, las confirmaciones y la navegación de cuatro pestañas. El logo oficial, Manrope, la paleta, las 157 recetas y las fotos V3 no forman parte del delta visual.

El presupuesto sigue siendo una cantidad elegida por la persona; el gasto real no deriva de las casillas marcadas. Los productos QA no reciben precios y los datos comerciales continúan pendientes de verificación oficial. Los controles que se desplazan requieren scroll; no se eliminan para aproximar la maqueta.

## Comprobaciones y publicación

En el checkpoint inicial pasan TypeScript, la exportación web y **2.711 pruebas unitarias en 50 archivos**. La matriz final pasa 24 casos en los cuatro idiomas, Chromium y WebKit 375/430, incluidas descripciones accesibles, edición, marcado, renombrado y persistencia. npm no comunica vulnerabilidades conocidas; Gitleaks no detecta secretos en el delta. CI y nueva staging protegida pendientes de cierre. Se corrige además una puntuación duplicada en el rótulo de gasto real. [Resultado local](../../design/visual-v2/reports/local-verification.json). No se atribuyen a este delta resultados de una fuente anterior.

La matriz prevista usa Chromium de escritorio y WebKit a 375/430, en los cuatro idiomas. Comprueba orden geométrico, acceso a las acciones trasladadas, objetivos táctiles, ausencia de desbordamiento/cortes, descripción accesible, edición, marcado, renombrado y persistencia sin resembrar tras recargar. Los siete documentos se comparan durante la lectura; solo compras puede cambiar en los pasos que confirman edición, marcado y renombrado.

Las capturas, resultados completos y comparación permanecen en la evidencia privada `scratch/jj-visual-v2-2026-12-01/`; no se guardan tokens, enlaces de acceso temporal o trazas en Git. La [guía de evidencia](../../design/visual-v2/README.md) distingue origen, estado y límites. Antes de publicar se debe identificar el commit revisado y verificar la vista por HTTPS con la protección existente.

## Diferencias y aceptación pendientes

La maqueta utiliza ejemplos y un marco de iPhone; la app usa los datos propios, formatos EUR localizados y áreas seguras del dispositivo. No se añaden los rótulos de maqueta como contenido funcional. Mi compra conserva un botón separado de eliminación que la referencia no muestra, para mantener las acciones existentes; Inicio conserva planificación y escáner en una zona secundaria. La cabecera funcional mantiene campana y perfil.

Esta corrección acerca dos composiciones concretas. No acredita igualdad píxel a píxel ni cierra la revisión estética de las 16 vistas. Menús todavía requiere contrastar su jerarquía con la vista 05; Ahorro y las demás pantallas conservan sus propios pendientes. VoiceOver/TalkBack físicos, texto grande del sistema, teclado nativo y distribución firmada no quedan certificados por una vista WebKit.

B08.4 permanece sin iniciar. La siguiente decisión de producto debe partir de la comparación visual de esta candidata, sin presentar pruebas técnicas como aprobación estética del propietario.


## Parche de herramientas detectado por CI · 01/12 · 22 UTC

La CI inicial de `5704e01` pasó tipos y unitarias pero se detuvo en dos avisos publicados para herramientas: Terser/sourcemaps (`GHSA-6jpm-p5cq-9q44`) y ws/pong (`GHSA-37g9-w4hg-h9qr`). Se aplican solo parches compatibles del lockfile: terser 5.51.2 → 5.51.4, ws 7.5.13 → 7.5.14 y ws de Expo 8.23.0 → 8.23.1. `package.json` se conserva. Instalación limpia sin scripts, consulta npm sin vulnerabilidades conocidas y exportación desde caché limpia: **311 archivos idénticos byte a byte** a la exportación que pasó los 24 casos finales, incluidas todas las fuentes/imágenes/JS. Esto conserva la aplicabilidad de sus capturas y pruebas ejecutables; no se atribuye éxito a la CI inicial fallida. La CI del parche y la staging se comprueban por separado antes de cerrar.


## Cierre de publicación · 01/12/2026

Fuente visual inicial `5704e01`; fuente compilada y de herramientas corregidas `67a816b013afaa148791fa7d6e646b3dc34bcbb2`, árbol `b9817d9e10b15bc086712d9e222da9a15732a749`. Ambas CI del parche pasan (runs 46756615702 y 46756628752), incluidos 178 casos Python, tipos y 2.711 unitarias. [PR #38](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/38) incremental sobre #37, sin fusionar main.

Staging `dpl_H5fvbMnNoeBk1QFnfhpqhJJqwuit`, READY: paquete de 313 archivos verificados; 319 recursos/rutas HTTPS y cuatro idiomas correctos; cinco auxiliares no publicados devuelven 404. Matriz publicada final **24/24**, 36 capturas y siete documentos comprobados. Los 438 inputs de esta fuente permanecen intactos durante publicación; respecto a B08.3 cambian tres archivos de app y el lockfile, con 434 inputs conservados. Acceso temporal solo por conversación hasta **02/12/2026 21:18:18 UTC**. [Verificación final](../../design/visual-v2/reports/verification.json).

El navegador gestionado carece de la CA usada por el entorno: el intento directo queda conservado e interrumpido. Un puente privado valida HTTPS con Node y CA/proxy, coteja el JavaScript remoto por SHA-256 y entrega exactamente las respuestas verificadas a Chromium/WebKit, sin desactivar TLS ni cambiar el almacén de confianza. Su primera pasada pasó 23/24; una recarga agotó cinco segundos mientras cargaba fuentes. La pasada final mantiene los casos, usa timeout HTTP privado de 25 segundos y pasa los 24. Este método verifica representación/interacción con el contenido remoto; no ensaya la negociación TLS ni la descompresión Brotli nativas del navegador. Los intentos previos no se ocultan ni se declaran éxitos.

Se inspeccionaron las capturas publicadas de Inicio y Mi compra en ES375; sus archivos son idénticos a los de la compilación local revisada. La comparación con las PNG originales se conserva por separado; esa coincidencia local/remota no significa igualdad píxel a píxel con la maqueta. La aprobación estética del propietario, Menús/Ahorro/resto de vistas y pruebas físicas continúan pendientes. No se inicia otro bloque.
