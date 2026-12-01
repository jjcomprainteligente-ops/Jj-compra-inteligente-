# B08.3 · Evidencia de comparación manual

La alternativa elegida son tarjetas verticales dentro de la revisión manual existente, frente
a una tabla de dos columnas. Conserva Verde Mercado Premium, Manrope y el PNG oficial.
La [especificación acotada](../../docs/MAESTRO/BLOQUE08_3_COMPARACION_MANUAL.md) distingue
precios manuales, confirmación de identidad, envases completos y condiciones para comparar.

La matriz reproducible original del 27/11/2026 se ejecutó mediante `playwright.basket-comparison.config.ts` para cuatro
idiomas, Chromium y WebKit a 375/430 píxeles. Fixtures sintéticos aislados y rotulados QA;
no se incorporan como datos iniciales de la aplicación. Capturas y resultados completos
permanecen en el directorio privado de evidencia; trazas y vídeo desactivados.

Los recibos públicos de cierre contienen alcance, contadores y hashes, sin datos personales,
credenciales ni enlaces que concedan acceso. WebKit no certifica un iPhone físico.


La [verificación publicada](reports/verification.json) distingue la aplicación `d8c7b59` y la receta/seguridad `ff0b121`: 72 casos locales del 27/11, 2.711 unitarias completas el 01/12 (58 del ensamblador), 178 Python en CI y ocho casos WebKit alojados nuevos a 375/430. Los 313 archivos públicos mantienen sus bytes, aunque cross-spawn se corrige únicamente en el lockfile. Helper y doce partes son transporte técnico, quedan fuera de la salida pública y no cambian la app. Staging protegida con cuatro idiomas/319 recursos verificados; acceso temporal fuera de Git hasta 2026-12-02 14:35:42 UTC.

El [checkpoint local](reports/local-preparation.json) mantiene íntegros su fecha, fuente y estado de publicación pendiente del 27/11. No sustituye el cierre posterior ni se reetiqueta como evidencia nueva. La prueba física/nativa, revisión estética y auditoría de pareja tras B08.4 siguen pendientes; no se inicia otro bloque.
