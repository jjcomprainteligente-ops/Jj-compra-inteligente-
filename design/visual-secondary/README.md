# Evidencia visual · Menús/Ahorro y auditoría de pareja

[Informe](../../docs/MAESTRO/CORRECCION_VISUAL_MENUS_AHORRO_2026-12-02.md). Referencias canónicas 04/05, Verde Mercado Premium. Base `6a79b73` / PR #38. No se crea una identidad nueva ni una maqueta de sustitución.

El antes y después usa la misma lista QA y un plan real de cinco IDs conservados. Se añaden escenarios sin plan y con un gasto confirmado QA para distinguir presupuesto, marcado y pagos. Las capturas son ejecutables; no se generan imágenes para simular implementación. Están fuera de Git en `scratch/jj-visual-v2-menus-ahorro-2026-12-01/`, con seis capturas `before/` y seis `after-root/` de 375/430. Los casos finales y los recibos de publicación conservarán sus rutas separadas.

Para reproducir: exportar web sin modificarla durante la ejecución; servir en un puerto libre; ejecutar `playwright.visual-fidelity.config.ts` con `JJ_VISUAL_BASE_URL` y una carpeta de evidencia privada. La matriz incluye 24 regresiones Inicio/Mi compra y 36 casos Menús/Ahorro. Los casos de recetas muestran todos los N elementos; no se omiten platos para copiar dos ejemplos de la PNG. Los contextos de navegador son de QA; no se usan datos del propietario ni se añade semilla al arranque de la app.

La publicación protegida y su verificación están pendientes en este checkpoint. Los hashes, pruebas y límites se documentarán en informes JSON; los tokens y trazas permanecen fuera del repositorio. La simulación web a tamaño iPhone no sustituye una prueba física.


## Publicación y auditoría cerradas

[Verificación final](reports/verification.json): fuente `7024391`, PR #39, ambas CI correctas. 160 casos locales y 60 publicados, cuatro idiomas, 319 recursos y cinco auxiliares 404; 121 capturas publicadas. Método Node/TLS y límites físicos explícitos en el informe. La comparación de ocho imágenes y la evidencia completa permanecen privadas. Se conserva producción canónica; alias personal actualizado automáticamente por Vercel. No equivale a aprobación estética de las 16 vistas.
