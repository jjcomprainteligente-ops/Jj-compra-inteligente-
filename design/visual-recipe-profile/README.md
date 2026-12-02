# Evidencia visual · Receta y Perfil

[Informe](../../docs/MAESTRO/CORRECCION_VISUAL_RECETA_PERFIL_2026-12-02.md). Base `6eafc44`, PR #39. Referencias 06/15 GPT-6 V2 / Verde Mercado Premium. La app conserva fotos, datos y funciones; no se dibujan pantallas para simular una implementación.

La evidencia privada está en `scratch/jj-visual-v2-receta-perfil-2026-12-02/`: before/ y after-root/ contienen seis capturas cada una (receta V3, legacy y Perfil en 375/430), con una misma lista/menú QA. Los casos nuevos y las regresiones dejan sus resultados separados. El test de foto comprueba recurso detail960 y contain sin usar capturas artificiales o precios comerciales.

Para reproducir: exportar web a una carpeta separada y mantenerla fija; servirla en un puerto libre; ejecutar playwright.visual-fidelity.config.ts con JJ_VISUAL_BASE_URL y evidencia privada. Matriz prevista 96 (60 anteriores +36 nuevos), cuatro idiomas, Chromium y WebKit 375/430. La verificación publicada se centra en los36 casos nuevos y todos los recursos; las regresiones completas se comprueban localmente. El método HTTPS y sus límites se documentarán en el resultado final.

CI y publicación aún pendientes. No se certifican las 16 vistas ni un iPhone físico. Los enlaces de acceso temporal solo se comparten por conversación, con caducidad.


## Comprobación local

[Resultado](reports/local-preparation.json): matriz lógica 96, no una corrida única; 60 regresiones conservadas y 36 casos nuevos repetidos tras el detector de glifos. Journey 60 y privacidad 40 separados. La interfaz/export no cambió para corregir el test; el informe 95/96 original permanece privado. CI y staging pendientes.
