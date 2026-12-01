# Evidencia de corrección visual V2 · 01/12/2026

Entrega incremental de Inicio y Mi compra. [Informe](../../docs/MAESTRO/CORRECCION_VISUAL_INICIO_COMPRA_2026-12-01.md). La dirección vigente es GPT-6 V2 / Verde Mercado Premium; no se genera una nueva identidad ni un hero fotográfico.

## Originales y estados comparables

- [Inicio canónico](../../referencias/gpt6-v2/extraidos/v2/02_VISTAS_CANONICAS/02_inicio.png).
- [Mi compra canónica](../../referencias/gpt6-v2/extraidos/v2/02_VISTAS_CANONICAS/03_mi_compra.png).
- Base anterior: `4995d07319c4ff705a8640f0e0bc6d7b1a8f2cea`, export web de B08.3.
- Estado QA explícito: cuatro productos sin precio, uno marcado y presupuesto de prueba de 60 euros. La semilla solo existe en el navegador de pruebas; no se introduce en el arranque de la app ni contiene datos del propietario.

La evidencia privada se conserva bajo `scratch/jj-visual-v2-2026-12-01/`: `before/home-es-375.png`, `before/list-es-375.png`, matriz `after/`, registros de compilación y unitarias, y los recibos de publicación que se generen. Capturas y archivos privados no se incorporan a Git. El checkpoint documental inicial todavía no acredita una staging nueva.

## Reproducción

1. Exportar la revisión de la app con `npx expo export --platform web --max-workers 2 --output-dir dist-visual-v2` y servir esa exportación sin reconstruirla mientras se ejecutan pruebas.
2. Ejecutar `playwright.visual-fidelity.config.ts` sobre esa URL: cuatro idiomas, Chromium de escritorio y WebKit a 375/430. Los navegadores y sus bibliotecas deben estar disponibles en el entorno; no se instalan dependencias nuevas en la app.
3. Ejecutar `tests/purchase-journey/home-entry-layout.spec.ts` con la configuración de recorridos para el estado sin lista. Los controles secundarios pueden requerir scroll; la comprobación no exige que todos quepan simultáneamente en la primera vista.
4. Inspeccionar las capturas ejecutables junto a los originales. Las aserciones de geometría, accesibilidad y almacenamiento complementan esa inspección, sin sustituir el juicio estético.
5. Tras CI y publicación, comprobar los bytes del paquete, recursos, protección y pantallas por HTTPS. Entregar el enlace temporal solo por conversación, con su caducidad.

Las capturas WebKit son pruebas web en un viewport móvil; no demuestran ejecución de un binario nativo ni aprobación física o estética. La fidelidad completa de las 16 vistas y los flujos con fuentes grandes continúan siendo criterios separados.


## Publicación comprobada

Fuente `67a816b`, PR #38. [Resultado final](reports/verification.json): 24 casos locales y 24 publicados, cuatro idiomas, 319 recursos HTTPS y cinco auxiliares 404; captura ES375 de ambas pantallas revisada. Evidencia completa y comparación autocontenida permanecen privadas; el método Node/TLS y los intentos previos tienen alcance explícito en el informe. No se certifican las 16 vistas ni un iPhone físico.
