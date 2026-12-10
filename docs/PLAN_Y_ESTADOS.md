# Tablero maestro y control del trabajo | JJ Compra Inteligente
**Estado al crear este kit:** documentación preparada **fuera del repositorio**. Ninguna tarea ejecutada en Codex. GitHub no accesible desde esta conversación (0 repositorios visibles).

## Leyenda
`PENDIENTE` sin comenzar | `EN CURSO` Codex está trabajando | `EN REVISIÓN` evidencia entregada | `APROBADO` usuario aprueba + criterios cumplidos | `BLOQUEADO` falta dependencia. Solo actualizar estado con pruebas y fecha.

| Bloque | Nombre | Dependencia | Estado | Puerta de aprobación |
|---|---|---|---|---|
| B00 | Auditoría repo | acceso GitHub/Codex | BLOQUEADO | diagnóstico aceptado |
| B01 | Identidad visual | B00 | PENDIENTE | elegir V1/V2/V3 y logotipo |
| B02 | Arquitectura UX de pantallas | B01 | PENDIENTE | revisar flujos y vistas |
| B03 | Prototipo visual en iPhone | B02 | PENDIENTE | capturas + prueba de uso aprobadas |
| B04 | Listas y presupuesto | B03 | PENDIENTE | funcionalidades y persistencia validadas |
| B05 | Menús, recetas e IA | B04 | PENDIENTE | precisión + confirmación validadas |
| B06 | Comparador de precios | B04 | PENDIENTE | fuentes legítimas + transparencia |
| B07 | Cuentas y hogares | B04 | PENDIENTE | privacidad, RLS y sincronización |
| B08 | QA y piloto Tenerife | B04–B07 | PENDIENTE | reportes + testers |
| B09 | Comercio real integrado | acuerdos y B08 | BLOQUEADO | autorización comercial + checkout |

## Gestión obligatoria por bloque
- **Objetivo:** una frase de resultado observable.
- **Entradas:** archivos y decisiones aprobadas.
- **Trabajo:** tareas concretas, sin ampliar alcance.
- **Evidencia:** enlaces, screenshots, comandos y pruebas reales.
- **Criterios de aceptación:** checklist verificable.
- **Decisión:** Aprobado / Repetir / Bloqueado + quién y fecha.
- **Siguiente:** exactamente el siguiente bloque autorizable.

## Control de cambios
- Si surge una idea nueva: añadir a `DECISIONES_Y_RIESGOS.md` con estado **propuesta** y revisar prioridad; no asumir aprobación.
- Cualquier cambio de alcance requiere descripción de impacto en tiempo, coste, datos y UX.
- No declarar «funciona» sin prueba; no declarar «subido a GitHub» sin commit/PR visible.
- Al crear una nueva conversación, compartir este tablero y el último PR/commit. No reconstruir el plan desde memoria.

## Mini bitácora (rellena Codex una vez empiece)
| Fecha UTC | Bloque | Cambio/verificación | PR/commit | Resultado | Próximo paso |
|---|---|---|---|---|---|
| 2026-10-29 | Documentación | Kit de trabajo y dirección visual preparado localmente fuera de repo | ninguno | listo para importar | obtener repo y lanzar B00 |


## Actualización vigente tras B00 — 2026-10-29 20:43:46 UTC

La tabla inicial y la bitácora anteriores se conservan como estado de origen del kit. Esta actualización registra el estado de trabajo posterior a la auditoría local.

| Bloque | Estado vigente | Evidencia y límite | Próxima puerta |
|---|---|---|---|
| B00 | APROBADO para continuar en diseño | El propietario respondió «Sigue» tras recibir el diagnóstico. Se auditó la base local sin cambios y pasaron TypeScript y 50 pruebas unitarias. La trazabilidad Git sigue pendiente. | Repositorio/remoto/rama por identificar para futuros PRs. |
| B01 | EN CURSO | Se preparan tres propuestas aisladas: V1 Verde Esencial, V2 Verde Noche y V3 Verde Mercado. No hay dirección ni logotipo elegidos. | Revisión de pantallas y selección explícita del propietario. |
| B02 | PENDIENTE; bloqueado por selección B01 | No autorizado ni iniciado. | Aprobación de identidad y logotipo. |
| B03–B08 | PENDIENTES | No se adelanta funcionalidad ni infraestructura. | Las dependencias originales de cada bloque. |
| B09 | BLOQUEADO | Sin acuerdos, checkout ni autorización comercial. | Las dependencias originales. |

### Evidencia de continuidad

- Base local: `/workspace/jjcompraintelwgiemt`; Expo 58.0.21, React Native 0.88.1, React 19.3.0 y TypeScript 6.0.3.
- La carpeta no es un repositorio Git operativo; el conector GitHub devolvió cero repositorios accesibles. No se conoce remoto, rama ni historial y no hay commit o PR que enlazar.
- El informe de referencia está en `docs/B00_DIAGNOSTICO.md`. La documentación del kit se incorpora mediante archivos nuevos, preservando íntegros los archivos previos de la app.
- En B01 se limita el código al prototipo visual aislado: sin nuevas funciones de negocio, persistencia, backend, IA, cuentas o pagos.
- Las búsquedas con ChatGPT siguen fuera de la app. Ninguna propuesta de integración se considera aprobada.
- Las capturas, comandos y resultados concretos de B01 se añadirán al cierre; no se dan por realizados por esta actualización.

| Fecha UTC | Bloque | Cambio/verificación | PR/commit | Resultado | Próximo paso |
|---|---|---|---|---|---|
| 2026-10-29 20:43:46 UTC | B00 → B01 | Diagnóstico entregado; «Sigue» autoriza continuar con identidad visual; importación documental sin sobrescrituras. | ninguno; Git pendiente | B01 en curso, sin identidad aprobada | entregar tres propuestas y esperar selección |


## Entrega B01 para revisión — 2026-10-29 21:00:48 UTC

Este es el estado vigente posterior a la entrega visual; las tablas anteriores se mantienen como historial.

| Bloque | Estado vigente | Evidencia | Próxima puerta |
|---|---|---|---|
| B01 | EN REVISIÓN | Tres direcciones, tres marcas, nueve pantallas y 27 capturas a tres tamaños. PDF de cinco páginas. 41 pares de contraste AA; TypeScript y 50 pruebas unitarias correctos. Los 18 archivos previos permanecen intactos. | Selección explícita de V1/V2/V3 y M1/M2/M3, o ajustes pedidos por el propietario. |
| B02 | PENDIENTE; bloqueado por selección B01 | No iniciado. | Dirección y marca aprobadas. |

Informe: `docs/B01_IDENTIDAD_VISUAL.md`. Evidencia: `design/b01/evidence/`. Prototipo aislado: `design/b01/`; son capturas Chromium web a escala iPhone, no pruebas iOS nativas. Sin nuevas dependencias, backend ni cambios en la app previa. Sin rama/PR/commit por falta de repositorio Git operativo.

| Fecha UTC | Bloque | Cambio/verificación | PR/commit | Resultado | Próximo paso |
|---|---|---|---|---|---|
| 2026-10-29 21:00:48 UTC | B01 | Alternativas y evidencia entregadas; limitaciones nativas documentadas. | ninguno; Git pendiente | EN REVISIÓN, ninguna identidad elegida | esperar selección del propietario |

## Selección vigente del propietario — 2026-10-29 22:15:34 UTC

Mensaje: «Verde mercado y m3 pero el logo tendremos que trabajarlo más adelante».

| Bloque | Estado vigente | Decisión y alcance | Siguiente paso |
|---|---|---|---|
| B01 | DIRECCIÓN APROBADA; LOGOTIPO DEFINITIVO PENDIENTE | V3 Verde Mercado seleccionada. M3 es la referencia provisional; se pospone el trabajo del logo por decisión del propietario. | Conservar las alternativas y retomar la marca más adelante. |
| B02 | PENDIENTE DE INICIO | Base visual definida: V3 con M3 provisional. El logo definitivo no bloquea las pantallas. No se ha iniciado B02 en esta actualización. | Diseño UX de las cinco vistas dentro de su propio bloque. |

Solo se actualiza documentación. La aplicación, prototipos, capturas, PDF y ZIP anteriores se conservan sin cambios. No hay nuevos commits ni PRs; la trazabilidad Git sigue pendiente. Las tablas anteriores se mantienen como historial y esta selección prevalece sobre sus estados de revisión.


## Entrega B02 para revisión — 2026-10-29 23:05:51 UTC

El propietario respondió «Sigue» tras registrar V3 Verde Mercado y M3 provisional. Eso autorizó B02; el logo definitivo sigue diferido. Las entradas anteriores se conservan como historial.

| Bloque | Estado vigente | Evidencia | Próxima puerta |
|---|---|---|---|
| B02 | EN REVISIÓN | Cinco vistas; ocho estados críticos más antiguo/no comparable; F1–F5 y componentes; 59 vistas comprobadas, 32 contrastes correctos, TypeScript y50 pruebas existentes correctos. | Revisión de ChatGPT y aprobación/ajustes del propietario. |
| B03 | PENDIENTE; no iniciado | Sin validación nativa ni integración del diseño en la aplicación de fase1. | Diseño B02 aprobado. |

Informe: `docs/B02_ENTREGA_VISUAL.md`. Mapa/componentes: `docs/B02_FLUJOS_Y_COMPONENTES.md`. Evidencia y PDF: `design/b02/evidence/`. Prototipo aislado en `design/b02/`, sin dependencias nuevas, backend, persistencia ni IA. Se conservaron67 archivos anteriores y33 evidencias B01; esta actualización solo amplía los registros documentales. No hay rama, commit o PR por falta de Git operativo.

| Fecha UTC | Bloque | Cambio/verificación | PR/commit | Resultado | Próximo paso |
|---|---|---|---|---|---|
| 2026-10-29 23:05:51 UTC | B02 | Entrega UX y pantallas Verde Mercado, M3 provisional; evidencia web y límites nativos documentados. | ninguno | EN REVISIÓN | esperar aprobación de diseño antes de B03 |

## Autorización B03 y B04 — 2026-10-30 UTC

El propietario respondió «Me gusta puedes seguir» y pidió montar B03 y B04 directamente. B02 queda aprobado como base de implementación; esta autorización permite realizar ambos bloques consecutivamente sin otra pausa entre ellos. Las entradas anteriores se conservan como historial. No autoriza avanzar a B05 ni sustituye la revisión de resultados.

| Bloque | Estado vigente | Evidencia y alcance | Siguiente paso |
|---|---|---|---|
| B02 | APROBADO por el propietario | Se conserva la entrega V3 Verde Mercado con M3 provisional; el logo definitivo sigue diferido. | Utilizarla como referencia para la integración. |
| B03 | EN CURSO; autorizado junto con B04 | Integración aditiva de cinco pantallas en la app Expo existente, preservando el comparador manual. | Completar navegación, estados y evidencia de ejecución; validación nativa pendiente. |
| B04 | EN CURSO; autorizado tras B03 sin pausa adicional | Reglas y almacenamiento aislados para listas locales, presupuesto, precios introducidos/estimados, cantidades, duplicados y deshacer; integración y verificación en curso. | Probar 10+ productos, persistencia, errores y recorridos completos. |
| B05–B08 | PENDIENTES | No se han autorizado nuevas integraciones, cuentas ni servicios. | Revisar B03/B04 antes de encargar otro bloque. |
| B09 | BLOQUEADO | Sin acuerdos comerciales ni autorización de checkout. | Mantener sus dependencias originales. |

Registro de trabajo: `docs/B03_B04_ENTREGA.md`. Copia previa: `archives/B00-B02-source-before-B03-B04.zip`. No hay Git operativo ni PR/commit disponible. Los resultados completos de TypeScript, pruebas, exportación y capturas se incorporarán al cierre; no se declaran aprobados en esta entrada. La ausencia de simulador iOS deja pendientes capturas nativas, teclado, VoiceOver, Dynamic Type, gestos y zonas seguras reales.

| Fecha UTC | Bloque | Cambio/verificación | PR/commit | Resultado | Próximo paso |
|---|---|---|---|---|---|
| 2026-10-30 UTC | B02 → B03/B04 | Aprobación de B02 y autorización expresa para integrar pantallas y listas/presupuesto consecutivamente; copia de conservación preparada. | ninguno; Git pendiente | B03/B04 EN CURSO | completar integración y registrar pruebas reales |


## Entrega vigente B03/B04 — 2026-10-30 UTC

Esta entrada prevalece sobre los estados de trabajo anteriores, conservados como historial.

| Bloque | Estado vigente | Evidencia y límites | Próximo paso |
|---|---|---|---|
| B03 | EN REVISIÓN; implementación integrada | Cinco pantallas Verde Mercado/M3 provisional; 50 capturas ejecutadas en tres tamaños CSS de iPhone. Navegación, estados y formularios activos. Capturas y uso nativos pendientes. | Revisión visual y comprobación en iPhone. |
| B04 | EN REVISIÓN; funcionalidad local implementada | Listas, productos, presupuestos, unidades, duplicados, confirmaciones y deshacer. 127 pruebas, 20 recorridos web; 12 productos persistentes y escritura sin red con la app cargada. | Validar en teléfono y revisar la entrega. |
| B05–B08 | PENDIENTES | No iniciados por esta entrega. Menús sigue como vista previa. | Nuevo encargo tras revisión. |
| B09 | BLOQUEADO | Sin acuerdos ni comercio. | Mantener requisitos originales. |

`npm run check` correcto y exportación web/iOS/Android correcta. [Entrega](B03_B04_ENTREGA.md), [capturas](../design/b03-b04/review.html) e informes en `design/b03-b04/evidence/`. No hay PR/commit por falta de Git operativo. Ningún archivo previo eliminado; App.tsx y dependencias intactos. Continúan abiertos iPhone físico/accesibilidad nativa y 8 avisos de paquetes de la cadena de herramientas Expo (3 altos, 5 bajos; dos dependencias raíz). No se declara distribución lista ni aceptación nativa.


## Entrega vigente B05 — 2026-10-30 UTC

El propietario pidió «Sigue con b05 y justo después aremos la prueba». Se autoriza el bloque determinista de menús y recetas seguido de la prueba; no se convierte la evidencia web anterior en aceptación nativa ni se aprueba una integración de IA con costes/backend.

| Bloque | Estado vigente | Evidencia y límites | Siguiente paso |
|---|---|---|---|
| B03/B04 | Implementados; revisión nativa pendiente | Sus fuentes, entregables y capturas previos permanecen conservados. Los recorridos anteriores vuelven a pasar con B05. | Incluir compras y presupuesto en la prueba de teléfono. |
| B05 determinista | EN REVISIÓN; preparado para la prueba | Cinco cenas, siete recetas, personas, cambio de plato, ingredientes escalados, revisión editable, texto de ChatGPT, duplicados y confirmación atómica/deshacer. 228 pruebas y 36 recorridos web correctos; 38 capturas y exportación web/iOS/Android correctas. | Ejecutar [prueba guiada](B05_PRUEBA_GUIADA.md) con el propietario. |
| B05 IA/voz conectadas | CONDICIONADAS; no implementadas | Búsquedas con ChatGPT fuera de la app. No hay llamadas IA, claves, backend ni micrófono. | Decisión específica sobre coste, arquitectura y privacidad si se solicitan después. |
| B06–B08 | PENDIENTES | No iniciados por este encargo. | Nueva prioridad después de la prueba. |
| B09 | BLOQUEADO | Sin acuerdos ni comercio integrado. | Mantener requisitos originales. |

[Entrega B05](B05_ENTREGA.md) · [Capturas](../design/b05/review.html). Fuentes previas en `archives/B00-B04-source-before-B05.zip`; informes B05 separados. Git sigue sin estar operativo, sin PR/commit. Continúan pendientes uso real de iPhone, teclado/VoiceOver/Dynamic Type/zonas seguras y resolución compatible de avisos de dependencias Expo antes de distribuir.


## Entrega vigente B06 — 2026-10-30 UTC

El propietario autorizó «Sigue con bo6. Estoy con las pruebas». Las pruebas de B05 continúan por su cuenta; no se declaran aprobadas ni se modifica su entrega archivada.

| Bloque | Estado vigente | Evidencia y límites | Siguiente paso |
|---|---|---|---|
| B05 | Pruebas del propietario en curso | ZIP, fuentes y capturas conservados; sus recorridos vuelven a pasar con B06. | Incorporar los fallos que comunique. |
| B06 manual | EN REVISIÓN | Observaciones con tienda, producto/formato/calidad, contenido, precio, fecha y procedencia; comparación exacta por unidad; exclusiones visibles. 324 pruebas, 52 recorridos y 41 capturas web correctos. | Revisión y prueba del piloto, sin presentar aportaciones como precios actuales verificados. |
| B06 fuentes verificadas | Sin proveedor conectado | No se simula verificación, stock, descuentos ni acuerdos. Las aportaciones manuales están permitidas por el bloque. | Integrar una fuente solo con procedencia legítima y alcance aprobado. |
| B07–B08 | PENDIENTES | No iniciados por este encargo. | Nueva prioridad después de revisar pruebas. |
| B09 | BLOQUEADO | Sin acuerdos ni comercio integrado. | Mantener requisitos originales. |

[Entrega B06](B06_ENTREGA.md) · [Galería](../design/b06/review.html). Copia previa: `archives/B00-B05-source-before-B06.zip`. Siguen pendientes validación nativa, trazabilidad Git y corrección compatible de avisos en herramientas Expo antes de distribución.

### Solicitud de enlace web

El propietario pidió el enlace y autorizó expresamente subir a Vercel la vista comprobada de B05 (código compilado y tipografías, sin datos de usuario ni credenciales). Se preparó una copia estática independiente en `previews/b05-web/`. La primera revisión automática exigió ese permiso; una vez dado, Vercel respondió 403 por falta de autorización de la conexión al equipo. Se facilitó el enlace de acceso de cuenta. No hay un despliegue publicado ni un enlace de app que declarar hasta completar ese paso; no se eluden permisos ni se sustituye B05 por B06 durante sus pruebas.


### Enlace B05 publicado y comprobado — 2026-10-30 19:00 UTC

El propietario confirmó «Hecho» tras autorizar el acceso de Vercel. La vista estable B05 está publicada en el proyecto existente, despliegue `dpl_67mSMKzUQCXQqc77pj5KgqB8K2zU`, estado **READY**, destino **staging**. URL del despliegue: https://jj-compra-inteligente-lwjqxfixy-cmj2hwhc6b-1051.vercel.app . El enlace compartido facilitado al propietario vence el **31/10/2026 a las 17:59:45 UTC**. La protección del proyecto se conserva; no se guarda el parámetro de acceso en fuentes.

Se conserva el JavaScript B05 original, SHA256 `925616c882beb201f1afb184285f15a4a0365c756879924c1f54801546ba6a34`. El alojamiento excluía las rutas que contenían `node_modules`: se añadieron siete copias idénticas de fuentes en rutas planas y siete reescrituras exactas en `previews/b05-web/vercel.json`. Sin cambios en lógica, listas, recetas, B06, dependencias ni entregables anteriores. Solo se subieron HTML, JavaScript compilado, fuentes y configuración estática de alojamiento; sin datos de usuario, fixtures ni credenciales.

**Verificación ejecutada:** 23 URL HTTPS con estado 200 y tamaño/SHA1 idénticos al manifiesto, incluidas las siete rutas originales reescritas y las siete rutas planas. Chromium a 390×844: inicio, crear lista y persistencia local, generar menú, revisar ingredientes y cancelar sin modificar compras; fuentes cargadas, cero errores JavaScript y sin desbordamiento horizontal. Las peticiones HTTPS del navegador de prueba se realizaron con el cliente Node de Playwright y la CA configurada, manteniendo validación TLS, sin alterar el almacén permanente de certificados. No equivale a Safari/iPhone físico.

Evidencia: `previews/b05-web/.vercel/hosted-evidence/report.json`, `https-report.json` y dos capturas. Reproducción del recorrido: `JJ_B05_SHARE_URL='<enlace compartido vigente>' node scripts/verify-b05-hosted.cjs`, con el proxy y CA del entorno y Chromium configurado. Las listas de esta comprobación existieron únicamente en un contexto de navegador desechable. Los datos del propietario continúan en su propio navegador/dispositivo. B05 sigue en prueba del propietario; B06 conserva su estado de revisión. No se inicia B07 ni se declara aceptación nativa.


## Requisito transversal I01/I02 y auditoría P01 — 31/10/2026 UTC

El propietario encargó es/en/de/fr, detección del dispositivo, elección en bienvenida/Perfil, prioridad manual persistida, recursos centrales, recetas/accesibilidad, euro y formatos locales, preparación del idioma de IA y ampliación futura. Autorizó empezar e impuso una auditoría completa después de cada dos bloques. Las implicaciones de persistencia y protección entre pestañas se comunicaron antes de sus cambios.

| Bloque | Estado vigente | Evidencia y alcance | Siguiente puerta |
|---|---|---|---|
| I01 | IMPLEMENTADO y verificado automáticamente | Registro central, Expo Localization compatible, negociación/fallback es, formatos exactos, preferencias independientes y contrato de IA sin conexión. | Validación nativa y revisión del propietario. |
| I02 | IMPLEMENTADO y verificado en web | Bienvenida, Perfil → Idioma, navegación, formularios, errores, recetas, comparadores y etiquetas accesibles en cuatro idiomas. Tema y recursos visuales anteriores conservados. | Probar los cuatro idiomas en iPhone real. |
| P01 | AUDITORÍA AUTOMÁTICA COMPLETADA tras I01 + I02 | TypeScript, 496 pruebas unitarias, 124 recorridos web correctos y 120 capturas; 0 fallos/inestabilidad. Doce capturas duplicadas se omiten en el segundo proyecto. | No confundir este resultado con certificación nativa o de seguridad absoluta. |
| Publicación de esta versión | PREPARADA, NO PUBLICADA | Snapshot web compilado y fuentes en previews/i18n-web, destino de prueba previsto staging; el preview B05 no se sustituye. | La autorización anterior era B05; revisar y autorizar publicación separada. |
| Lotes V2 posteriores / B07–B09 | Sin avance por este requisito | No se añade integración comercial, IA, sincronización, pagos ni icono/3D. | Seguir aprobación y dependencias de cada bloque; auditar cada pareja. |

La auditoría encontró que Web Locks por sí solo no evita lecturas antiguas de localStorage. Se añadió un registro local de huellas en IndexedDB, con reserva de durabilidad estricta antes de escribir y confirmación de la lectura canónica. Los resultados ambiguos bloquean nuevas escrituras; no se borran datos ni reservas automáticamente. La corrección se verificó con dos pestañas reales y fallos inyectados. Las cuatro claves y esquemas de negocio se conservan; nativo usa cola JS, sin IndexedDB.

[Entrega y auditoría](I18N_ENTREGA_Y_AUDITORIA.md) · [Contrato](I18N_CONTRATO_Y_PLAN.md) · [Guía de prueba](I18N_PRUEBA_GUIADA.md). Copia previa archives/B00-B06-source-before-i18n.zip; fuente/export nuevos separados, sin archivos previos eliminados. No hay Git operativo, PR ni commit.

Siguen pendientes Safari/iPhone físico, VoiceOver/Dynamic Type/teclado/zonas seguras y 13 paquetes con avisos de herramientas Expo (2 altos, 9 moderados, 2 bajos; 0 críticos). No se identificó un parche compatible en los rangos consultados y no se forzaron cambios mayores. También permanece la separación contable de pagos confirmados prevista en V2 Lote3A. No se declara la app lista para distribución.


## Publicación I01/I02 y autorización permanente — 31/10/2026 UTC

El propietario respondió «Sí» y encargó subir siempre una vista de prueba al terminar y comprobar cada entrega, para verla y probarla. Esta autorización está incorporada aditivamente a AGENTS.md; no se repetirá la confirmación para previews de ese alcance.

I01/I02 está publicado en staging READY, dpl_EijJvk6xY9bKAAS2EaYc9exGweNo, URL base https://jj-compra-inteligente-m0ga298mt-cmj2hwhc6b-1051.vercel.app . Enlace compartido hasta 01/11/2026 14:27:50 UTC; protección conservada y B05 independiente. Cuatro idiomas comprobados en la web publicada, listas/menús/cancelación/preferencia tras recarga correctos y 23 URL idénticas al snapshot por tamaño/SHA1. Bundle SHA256 coincide con la auditoría.

[Publicación y verificación](I18N_PUBLICACION.md). Esta vista tiene datos locales propios; no borra ni mueve datos de B05. Siguen pendientes aceptación de iPhone/Safari físico y los avisos de herramientas registrados en la entrega. Sin nuevo bloque funcional ni promoción a producción.


## 31/10/2026 — G00: GitHub como base y conciliación V2

El propietario ordena copiar el código al repositorio `jjcomprainteligente-ops/Jj-compra-inteligente-` y continuar la actualización. Se localiza la fuente editable original, se conserva la base remota `16ea5dd` y sus tres commits y se prepara la importación sin sustituir la app por un bundle de Vercel.

| Entrega | Estado en esta revisión | Evidencia / siguiente paso |
|---|---|---|
| G00 — Importación | EN CURSO | TypeScript y 496 pruebas unitarias correctas; manifiesto y revisión de exclusiones en `docs/github/`. Falta cerrar subida y verificación remota. |
| V00 — Conciliación GPT-6 V2 | DIAGNÓSTICO DOCUMENTADO; ORIGINALES BLOQUEADOS | `V2_CONCILIACION_VISUAL_2026-10-31.md`: 489 raster y 20 ZIP revisados; originales/recorte del logo ausentes. Recuperar adjuntos. |
| V01/V02 — Corrección visual | PENDIENTE DE REFERENCIAS | No aplicar una interpretación nueva del diseño. Preservar idiomas, lógica y datos; cotejar originales antes de corregir. |

GitHub pasa a ser la fuente principal; Vercel conserva su función de preview. La fidelidad V2, Safari/iPhone físico y avisos de dependencias no quedan resueltos por esta importación.


## 31/10/2026 — Cierre G00 verificado en GitHub y preview

- **G00 VERIFICADO:** código visible en `main`, commit `732d1817f3b856384e98191dd82cb92241011271`; tres commits previos preservados. Clon independiente: npm ci, TypeScript, 496 pruebas y exportación web correctos; manifiesto 85/85.
- **PREVIEW VERIFICADA:** despliegue staging `dpl_Ewmo9hTVBK4WTkkjagSscWy5qj4g`, metadatos del commit de origen, cuatro idiomas y 23 recursos/URLs correctos. Reutiliza el artefacto i18n conservado con fuentes runtime idénticas; no incorpora cambios visuales.
- **AUDITORÍA DE ENTREGA:** revisión de importación, secretos/artefactos excluidos, conservación, reproducción y prueba remota en `github/G00_ENTREGA_Y_AUDITORIA.md`, con evidencia `design/github-g00/`.
- **V00 BLOQUEADO EN RECUPERACIÓN DE ORIGINALES:** diagnóstico de diferencias completado; se han solicitado de nuevo los adjuntos V2/Premium. V01/V02 pendientes de esos archivos. No se etiqueta la preview actual como V2.
- **ABIERTOS:** avisos de dependencias, iPhone/Safari físico y separación de pagos confirmados. Sin nuevas funciones comerciales ni servicios.


## 06/11/2026 — V01/V02 comprobados; cierre de auditoría

Originales V2 recuperados y preservados en GitHub. Base visual y pantallas existentes implementadas con logo exacto, cuatro idiomas y datos locales conservados. TypeScript y 496 pruebas unitarias correctos;128 recorridos web correctos,0 fallos/0 intermitentes,12 skip deliberados y 120 capturas saludables. Exportación web/iOS/Android correcta. Evidencia final `design/v2/evidence/run-2026-11-06T15-03-13-733Z-1VEvNi/`.

La auditoría de la pareja está en `V2_ENTREGA_V01_V02_Y_AUDITORIA.md`; preview remota y PR de revisión se están preparando. No se declaran terminadas las 16 pantallas ni nueve estados. Quedan abiertos10 paquetes con avisos (2 altos), pruebas físicas y módulos futuros. Siguiente: entregar la preview de este commit y recoger diferencias visuales concretas antes de ampliar funciones.


## 06/11/2026 — Publicación V2 comprobada

Preview staging READY `dpl_FEo2wA8AwT4zmcZeGFxSBWpgaL7A`, código `3dbcff9435a6d2aad97e7766e2e38d0fabe790c7`, [PR #1](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/1). Cuatro idiomas, 27 recursos/URLs y 12 capturas remotas correctos; JavaScript decodificado y logo coinciden en hashes. Se conserva protección y producción. Enlace temporal fuera de Git. Detalles en `V2_PUBLICACION_VERIFICADA.md`. Estado de V01/V02: EN REVISIÓN VISUAL; avisos de dependencias, pruebas físicas y módulos futuros permanecen abiertos.


## Verificación integral de los seis adjuntos — baseline 416c787

**Estado del encargo completo: PARCIAL / SIN CIERRE.** La revisión anterior de V01/V02 abarca las vistas que ya existían. Su publicación y 128pruebas correctas no completan por sí solas 16pantallas y 9 estados. Auditoría trazable: `AUDITORIA_COMPLETITUD_V2.md`; diferencias visuales: `AUDITORIA_CORRESPONDENCIA_VISUAL_V2.md`.

| Área | Estado comprobado | Cierre pendiente |
|---|---|---|
| Referencias y logo horizontal | Conservados y verificados | Mantener originales; derivados y demo de marca tienen etapas separadas. |
| Pantallas canónicas | 6 vistas centrales presentes, 2 paneles parciales, 1 presupuesto en formulario, 7 ausentes | Completar rutas y composición: Buscar producto, Detalle producto, Voz, Escáner, Mis tiendas, Historial y Notificaciones; Presupuesto completo; receta/ingredientes como páginas. |
| Estados B03.14 | 4 variantes parciales, 5 ausentes | Preparación ejecutable de los nueve, acciones útiles y pruebas por estado; no simular servicios ni permisos. |
| Datos y confirmación | Listas/menús/comparadores locales útiles | Deshacer altas/ediciones manuales, revisión manual de equivalencias g/kg y registro separado de gastos cuando se implemente Historial. |
| Evidencia | 128 pruebas web y 120 capturas de 10 escenas existentes | Matriz 16+9 con pruebas/capturas de cada objetivo en cuatro idiomas; QA física y accesibilidad pendientes. |
| Marca adicional | PNG horizontal estático | Isotipo/iconos/variantes/vector/tamaños/movimiento y demo aislada según B01-L, con aprobación antes de integrar cambios de marca/3D. |
| B07/IA/B09 | Condicionados o bloqueados | No activar cuentas, sincronización, backend IA, precios comerciales ni checkout sin su alcance, permisos y validación. |

Orden de entregas pequeñas para completar la preparación: A) navegación/subpantallas locales, campana y tiendas/presupuesto/historial/notificaciones; B) búsqueda/ficha/entradas manuales y nueve estados; auditoría A+B; C) receta/ingredientes completos y CTA de Menús; D) cotejo visual/idiomas/cobertura 25 y criterios de aceptación; auditoría C+D. Las funciones de hardware/servicios y marca se tratan en sus bloques, sin declararlas listas por preparar la apariencia.


## 07/11/2026 — V2: dos bloques locales y auditoría automatizada completada

El propietario autorizó continuar la preparación que faltaba. El código está guardado en GitHub: `dfd2a4eb917ef6d49aab794a0d36d799eed6c77d`, rama `codex/v2-cobertura-local`, [PR #2 en borrador](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/2), con base en el PR visual anterior y su historial conservado. El alcance de esta pareja es la navegación y los flujos locales V2; no sustituye las puertas de aceptación de B07–B09 o de marca.

| Entrega | Estado vigente | Alcance comprobable / límite |
|---|---|---|
| A — Navegación y entradas locales | IMPLEMENTADA; EN REVISIÓN | Buscar y Detalle de productos guardados, voz y escáner opcionales con consentimiento, favoritas y avisos internos. Cuatro pestañas y cuatro idiomas; sin catálogo comercial ni notificaciones del teléfono. |
| B — Dinero, revisión y estados | IMPLEMENTADA; EN REVISIÓN | Presupuesto completo, gastos confirmados separados de productos marcados, Historial, receta e ingredientes como páginas, deshacer y duplicados g/kg y ml/L con decisión explícita. Nueve estados rotulados como ejemplos; no simulan permisos o servicios. |
| Auditoría tras la pareja A+B | VERIFICACIÓN AUTOMATIZADA COMPLETA | TypeScript, 660 pruebas unitarias y 182 pruebas web correctas; cero fallos y cero intermitentes. 24 duplicados deliberados de matriz omitidos. Exportaciones web/iOS/Android completadas. |
| Correspondencia visual 16+9 | EN REVISIÓN, SIN APROBACIÓN ESTÉTICA | Matriz de 16 pantallas y nueve ejemplos en es/en/de/fr a tres tamaños CSS. Una captura ejecutable no acredita igualdad píxel a píxel ni aceptación del propietario. |
| Preview de esta entrega | PENDIENTE DE VERIFICACIÓN Y PUBLICACIÓN | GitHub precede a Vercel. Publicar staging y verificar el código/recursos antes de entregar el enlace; mantener protección y producción. |

Las cinco claves anteriores y el logo horizontal original se conservan. Se añaden dos almacenes versionados independientes: gastos confirmados y preferencias de tiendas/avisos. Ambos utilizan la protección de escritura existente; se corrigió su admisión en la lista de claves protegidas. Voz y cámara solo se activan en navegadores compatibles tras consentimiento y una acción explícita; nativo mantiene entrada manual. No hay nuevas cuentas, sincronización, pagos, backend de IA o fuentes comerciales.

Seguridad de dependencias: Expo 58.0.21 → 58.0.23, dentro de la misma versión mayor y sin `overrides`. El informe npm posterior registra cinco avisos moderados, cero altos y cero críticos. No se declara ausencia absoluta de vulnerabilidades; las cinco advertencias y sus cadenas de herramientas siguen abiertas.

Auditoría detallada: [V2_COBERTURA_LOCAL_Y_AUDITORIA.md](V2_COBERTURA_LOCAL_Y_AUDITORIA.md). Informe final: `design/v2/evidence/run-2026-11-07T16-48-40-655Z-p3mv4e/report.json`. Registra 182 pruebas web correctas de 206 registradas, 24 omisiones deliberadas de matrices duplicadas, cero fallos/intermitentes y 420 capturas sin errores de ejecución, claves visibles, recortes ni desbordamientos detectados. Son 300 capturas nuevas de 16 pantallas más nueve ejemplos y 120 de las diez escenas anteriores, en cuatro idiomas y tres tamaños. La comprobación de integridad confirma que los artefactos anteriores permanecen idénticos. La navegación visual conserva las seis claves de negocio de sus contextos de prueba. Los sensores se verifican mediante APIs simuladas, sin atribuir pruebas físicas.

Quedan pendientes revisión visual del propietario/ChatGPT, piloto físico iPhone/Safari y Android, accesibilidad nativa, variantes de marca/3D y los módulos comerciales, cuentas y hogares condicionados. La entrega no completa por sí sola todos los seis paquetes ni B00–B09.

### Cierre de publicación y ajuste accesible — 2026-11-08

Código final de la preview: `746395e614e68624e012e76d13e0fa377e241c6a`. Tras los 182 casos de la suite completa se añadieron dos atributos `aria-checked` al formulario de gastos; los 20 casos locales se repitieron y pasan, sin fallos ni intermitentes. Exportación web/iOS/Android repetida. Preview staging READY, protección conservada y verificación remota en cuatro idiomas / 27 recursos correcta. El enlace temporal se entrega en la conversación y caduca el 9 de noviembre a las 09:00 UTC; su credencial no se guarda en GitHub.

La publicación de código e informes está cerrada; la aprobación estética y el piloto físico siguen pendientes. La revisión automática bloqueó publicar las 100 capturas seleccionadas en GitHub público por posible información sensible y falta de autorización específica. Se mantienen locales, con petición de autorización separada; los informes de texto se conservan en `design/v2/entrega-local-2026-11-07/reports/`. Este bloqueo de imágenes no bloquea la app publicada ni modifica el resultado de pruebas.

## Entrega de filtros y privacidad local — 2026-11-09

Continúa la construcción autorizada mientras el propietario termina las traducciones de sus 150 recetas. La elección visual vigente y el código anterior se conservan.

| Bloque de esta pareja | Estado | Evidencia y límite |
|---|---|---|
| A · Filtros de Menús | IMPLEMENTADO; EN REVISIÓN | Tiempo, preferencia e ingredientes excluidos solo en sesión; propuestas de cinco recetas únicas; confirmación antes de cambiar un plan; presupuesto orientativo sin costes inventados. Catálogo inicial de siete recetas. |
| B · Copias y borrado local | IMPLEMENTADO; EN REVISIÓN | Copia JSON de siete documentos permitidos; seis categorías de borrado independientes con revisión, palabra/casilla, CAS y limpieza de deshacer. No borra documentos corruptos o futuros; permite conservarlos exportándolos. |
| Auditoría tras la pareja | VERIFICACIÓN AUTOMATIZADA COMPLETA | TypeScript, 758pruebas unitarias y 222 casos web correctos,0 fallos / 0 intermitentes. 24 omisiones deliberadas de matrices duplicadas. Los 40 casos nuevos también se probaron por separado. |
| Preview de esta pareja | PUBLICADA Y VERIFICADA | Staging READY desde `fd78ecb09a2d141a9c23426be4a80d087908b1b5`, cuatro idiomas y 27 recursos verificados, incluida descarga JSON y borrado confirmado aislado. Protección conservada. |

Código y revisión: [PR #3](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/3), base PR #2. Auditoría y límites: [MENUS_PRIVACIDAD_Y_AUDITORIA.md](MENUS_PRIVACIDAD_Y_AUDITORIA.md). Informes públicos en `design/menus-privacy/reports/`. Las 420 capturas base y 24 nuevas se conservan localmente; no se publican imágenes o archivos personales de copia.

La preview usa el mismo código de aplicación comprobado y su enlace se entrega por la conversación, con caducidad el 10 de noviembre a las 09:10 UTC y sin guardar la credencial en GitHub. No es aprobación estética ni prueba física iPhone/Safari. `npm audit` mantiene cinco avisos moderados, cero altos/críticos. No se añadieron dependencias o servicios externos.

Pendientes: recibir e incorporar las 150 recetas con su biblioteca persistente, revisión visual, piloto físico y de accesibilidad, trabajo de marca adicional por etapas. Hogares/cuentas/sincronización y comercio real siguen condicionados. No se declara terminada toda la fase por cerrar esta pareja.

## Paneles accesibles y compatibilidad WebKit — 2026-11-10

Continúa la construcción autorizada mientras se prepara la biblioteca de recetas del propietario. Se conserva GPT-6 V2 / Verde Mercado Premium y el PNG oficial exacto. Esta pareja no cambia la arquitectura de datos ni añade servicios.

| Bloque | Estado | Comprobación y límite |
|---|---|---|
| A · Paneles y campos compartidos | IMPLEMENTADO; EN REVISIÓN | Zona segura inferior, foco interior/retorno al disparador, cierre táctil accesible, ayudas de campos y desplazamiento integral cuando texto/cabecera/pie dejan sin espacio al cuerpo. Borradores y bloqueos conservados. |
| B · WebKit y preparación del piloto | IMPLEMENTADO; VERIFICADO EN MOTOR | Suite independiente de 42 casos en cuatro idiomas y dos tamaños; capacidades reales Web Locks/WebCrypto/IndexedDB strict. Guía física preparada. WebKit Linux no certifica Safari iOS ni iPhone físico. |
| Auditoría tras la pareja | VERIFICACIÓN AUTOMATIZADA COMPLETA | TypeScript, 758 pruebas unitarias, 248 casos Chromium y 42 WebKit correctos; cero fallos/intermitentes en las pasadas finales. 24 omisiones deliberadas de matrices duplicadas de Chromium. Exportaciones web/iOS/Android completadas. |
| Publicación | PENDIENTE DE VERIFICACIÓN REMOTA | Guardar esta fuente en GitHub antes de subir la compilación comprobada a Vercel staging; conservar protección y despliegues anteriores. |

La nueva matriz de paneles incluye 26 casos de teclado, borrador, guardado ocupado y texto CSS al 200 % en 320×568, en es/en/de/fr. Las 420 capturas base y las adicionales de paneles/WebKit se mantienen locales. Los informes públicos se guardan en `design/mobile-readiness/reports/`. Se verificó la integridad de los 75 archivos originales/extractos; no se modifica la marca.

[Auditoría y comandos](PANELES_WEBKIT_Y_AUDITORIA.md) · [Guía de aceptación física](IPHONE_PRUEBA_DE_PANELES.md). Cinco avisos moderados de herramientas continúan abiertos; no existe un parche oficial compatible hoy. Sin overrides ni degradación de Expo. Pendientes: revisión visual, iPhone/Safari físico y accesibilidad nativa, incorporación de las 150 recetas cuando se reciban, variantes de marca/3D y módulos condicionados de hogares/comercio. No se declara terminada toda la aplicación ni B00–B09.


### Publicación verificada — 2026-11-10

Fuente de aplicación: `23bde4371aa041a6ab96ab2f62afe815a6f5c472`, [PR #7](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/7), base en la entrega de filtros/privacidad. Preview `staging` READY: `dpl_BX1bmmAu4j653jPPJ3oS9AqjFp6K`, URL base https://jj-compra-inteligente-e3qq1imu1-cmj2hwhc6b-1051.vercel.app . Protección conservada. Verificación remota correcta en es/en/de/fr y 27 recursos por bytes/hash, incluidos filtros, guardado, menús, copia JSON exacta y borrado confirmado aislado. El enlace temporal se entrega únicamente en la conversación; vence el 11 de noviembre de 2026 a las 15:00:33 UTC. Su credencial queda fuera de GitHub. Informe: `design/mobile-readiness/reports/hosted-verification.json`.

Los borradores separados [PR #4, piloto de tiendas](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/4) y [PR #5, especificación de precios y salida externa](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/5) se localizaron en GitHub y permanecen intactos. No forman parte de esta preview ni se fusionaron automáticamente; su validación e integración es una entrega posterior. Se conserva el historial y no se promueve a producción. La prueba física, la revisión visual, las 150 recetas y los cinco avisos moderados siguen pendientes.
# Piloto de tiendas y precios · 10/11/2026

En preparación sobre la última entrega `936459d`: selección persistente de una/varias/todas las seis opciones Lidl, ALDI, HiperDino, SuperDino, Express y Mercadona, con enlaces oficiales según su capacidad. La compra/pago siempre ocurre en la tienda externa. Se verificó acceso HTTP a los seis destinos y se investigaron fuentes oficiales; todavía no existe un feed de precios conectado. El comparador manual no usa este selector como filtro. TypeScript y 759 pruebas unitarias correctos; exportaciones web/iOS/Android completadas. Chromium local bloqueado por un socket denegado antes de ejecutar los tests; verificación directa y publicación pendientes de registrar. [Alcance y fuentes](PILOTO_TIENDAS_Y_PRECIOS_2026-11-10.md).


## Tiendas y listas compartibles — 2026-11-11

Se integra el borrador de tiendas `2ae8d27` sobre la entrega de accesibilidad `338ba24`, conservando ambos historiales y los anexos previos. La pareja construida incluye selección de una, varias o todas las seis tiendas del piloto con destinos oficiales, y compartir una copia revisada de la lista en texto, sin notas, precios, presupuesto o IDs. No cambia las siete claves locales ni activa cuentas, fuentes de precios o pagos.

Auditoría completa: TypeScript y 816 unitarias correctos; 298 Chromium y 92 WebKit correctos, cero fallos/intermitentes en las pasadas finales. Chromium registra 24 omisiones deliberadas de matrices duplicadas. Los 50 recorridos nuevos pasaron también por separado. Exportaciones web/iOS/Android, 420 capturas base, capturas adicionales locales e integridad de 75 referencias comprobadas. La prueba detectó y corrigió retorno de foco del botón Compartir; se mantuvo su aserción.

[Auditoría](TIENDAS_COMPARTIR_Y_AUDITORIA.md) · [Inventario vigente](ESTADO_ACTUAL_Y_PENDIENTES.md). Informes públicos en `design/stores-sharing/reports/`; imágenes y trazas locales. La consulta npm nueva del 11/11 mantiene cinco moderados, cero altos/críticos, sin parche oficial compatible ni cambios de dependencias.

Marca: lámina técnica aislada con el PNG exacto, seis tamaños y cuatro fondos; no se presenta como SVG, isotipo, icono o 3D nuevo. Puede incluirse en la preview como revisión estática separada de la app. Los derivados siguen su revisión/aprobación.

Cuentas/hogares no se fingen mediante compartir texto. Se prepara una propuesta independiente de B07 antes de activar proveedor, autenticación y datos remotos, con aprobación de arquitectura y costes conforme a AGENTS.md:18 y B07:17. Siguen pendientes las 150 recetas, la prueba física y la aceptación visual. GitHub precederá a la preview staging protegida de esta entrega.


### Publicación verificada — 11/11/2026

Fuente compilada: `c0c7a312e5ad91313a059c25c8594a12ea48a6dc`, [PR #8](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/8). Incluye ambos padres de integración `338ba24` y `2ae8d27`; no se sustituyó el trabajo previo. Staging READY: `dpl_5HaNVgJxEtpz9zX2gpWScLFnXRWU`, URL base https://jj-compra-inteligente-3y5pjf63u-cmj2hwhc6b-1051.vercel.app . Protección conservada, sin promoción a producción.

Verificación remota correcta en es/en/de/fr y 29 recursos/URLs por hash. Comprueba selección de seis tiendas, contratos de navegación externa con mock sin ir a los comercios, copia TXT exacta sin notas privadas, retorno de foco, siete documentos intactos al compartir, backup exacto, borrado confirmado aislado, idiomas persistentes y lámina de marca con PNG original/CSP. El enlace temporal se entrega fuera de GitHub y vence el 12/11/2026 a las 11:21:05 UTC. Informe público: `design/stores-sharing/reports/hosted-verification.json`; capturas y credencial locales.

B07 tiene una propuesta concreta separada en [PR #9](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/9): documento y contrato JSON de 20 operaciones; no activa servicios ni modifica la app. Antes de activar cuentas/hogares deben aprobarse proveedor/proyecto, tratamiento y región, autenticación/correo, costes y retención, conforme a AGENTS.md:18 y B07 original:17. Las 150 recetas, derivados de marca aprobados, aceptación visual y validación física siguen pendientes; cinco avisos npm moderados continúan abiertos.


## B07.1–B07.2 · Contratos y base aislada — 11/11/2026

El propietario autorizó Supabase en la UE, máximo 0 €, y continuar con la organización conectada para cambiar la cuenta después. Proyecto JJ independiente creado en Frankfurt, free, cotización mensual 0. B07.1 tiene 20 validadores de solicitud y proyección inmutable sin notas/precios/presupuesto; 147 nuevas pruebas, 963 unitarias totales y TypeScript correctos.

B07.2 tiene 14 tablas con RLS/FORCE y dos migraciones aplicadas; clientes sin DML, SELECT autenticado condicionado, lector NOLOGIN/NOBYPASS y helper privado acotado para sesiones reales de Auth. Catálogo/grants y cuatro denegaciones HTTP reales comprobados; base vacía, sin usuarios ni datos de prueba. La revisión estática independiente corrigió getters, historia/épocas, padre eliminado, namespace y coherencia de nombres.

**B07.2 permanece abierto:** la suite dinámica SQL/RLS no llegó a ejecutarse: dos confirmaciones de Supabase caducadas, no resultados de pruebas. No se elude el control ni se atribuye éxito a sus casos escritos. Hay que completar la confirmación nativa, ejecutar la transacción de fixtures y comprobar ROLLBACK. La aplicación local conserva sus siete claves, diseño, logo y dependencias; no hay login/BFF, invitaciones, importación o sincronización activados. El SMTP predeterminado no acredita registro público. Diez INFO de RLS privado sin políticas de cliente son acceso denegado deliberado; índices sin uso corresponden a base vacía, y los dos FK sin cobertura se corrigieron. Siguen cinco avisos npm moderados de herramientas.

[Entrega, auditoría y criterios pendientes](B07_BASE_SEGURA_Y_AUDITORIA.md). Evidencias en `design/b07/reports/`; pruebas transaccionales en `supabase/tests/household_security.sql`. GitHub precede a la nueva vista staging protegida. Se mantienen la auditoría por parejas, las recetas del propietario pendientes y la validación física/visual separada.


### Regresión web final de B07.1–2 — 11/11/2026

298 pruebas Chromium correctas, cero inesperadas/intermitentes, 24 omisiones duplicadas deliberadas; 120 capturas de recorridos y 300 de cobertura V2 en cuatro idiomas, con artefactos anteriores intactos. La matriz SQL no se cuenta como ejecutada. [Informe](../design/b07/reports/browser-summary.json).


### Publicación y verificación remota — 11/11/2026

Fuente compilada `3fa95b99910617121e513533b265be5a8ecee047`, [PR #10](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/10), rama `codex/b07-base-segura`. Commit con dos padres: conserva `914fa2e` y la propuesta `4e0fb2a`; árbol publicado verificado contra el índice local. GitHub recibió el código antes de publicar la vista.

Vercel staging READY `dpl_9cxY4peum9BMcEneBzwnSnPA18WJ`, origen https://jj-compra-inteligente-4ahqufx66-cmj2hwhc6b-1051.vercel.app . Protección del proyecto conservada. Compilado web SHA-256 `6f57257d52de2a76106a4d41fee185dddeb0b0a935283748403eccd905e45d74`; logo original intacto. Transporte Brotli y 23 archivos publicados; no fuentes de app, paquetes nativos, fixtures, listas del propietario ni credenciales.

Verificación remota correcta en es/en/de/fr y 29 recursos/URLs por hash, incluidas selección de tiendas, copia TXT revisada y foco, datos locales y exportación/borrado aislado, preferencias de idioma y lámina de raster con CSP. Informe público `design/b07/reports/hosted-verification.json`; imágenes y URL de acceso temporales fuera de Git. El enlace compartido vence el **12/11/2026 a las 17:28:39 UTC**.

La vista sigue siendo la aplicación local: B07.1 está construido/probado, B07.2 sigue abierto por la confirmación caducada de la matriz SQL. Esta publicación no activa cuentas, invitaciones, BFF, importación ni sincronización y no sustituye su prueba de permisos. El PR permanece borrador.


## B07.2 · Corrección de permiso Auth — ejecución confirmada, 11/11/2026

La primera ejecución confirmada de la matriz original e8cc... falló con 42501 porque el GRANT inicial no dio USAGE efectivo de Auth al lector. Se corrigió mediante migración incremental 20261111190357: puente privado de subject, propietario postgres y EXECUTE solo al lector; el gate de sesión/cuenta/membresía/hogar sigue obligatorio y el lector permanece sin Auth USAGE. No se ampliaron permisos de tablas ni se activaron cuentas.

La regresión de lectura pasó diez condiciones y los roles/ACL efectivos; se comprobó su JSON expresamente, no solo ausencia de error. Cero filas en Auth y 14 tablas JJ, cero objetos temporales. La batería completa posterior tuvo dos confirmaciones nativas caducadas; B07.2 continúa abierto. La autorización del propietario ya está dada y no se vuelve a pedir por chat. Los informes iniciales son históricos. [Corrección, evidencia y límites](B07_CORRECCION_PERMISO_AUTH.md).


### Publicación de la corrección — 11/11/2026

Código y evidencia en [PR #10](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/10), fuente `0f6d65a9d700babb2dc1e20f09cf56d10843fc0d`. Árbol remoto verificado con el índice local; el commit exacto se recuperó por el conector autenticado de GitHub cuando el transporte Git de consola pidió autenticación. No se copiaron claves ni se cambió el remoto. Los inputs de la app son idénticos a la exportación revisada.

Staging READY `dpl_2xBghJgvxxnS5qvNwBsjw9N3hHVT`, origen https://jj-compra-inteligente-aqqtwd6or-cmj2hwhc6b-1051.vercel.app . Publicación protegida y comprobada en es/en/de/fr con 29 recursos/URLs por hash, conservando flujo local, copia de lista, preferencias, backup/borrado aislado y raster oficial. Informe `design/b07/reports/policy-actor-lookup-hosted.json`; URL temporal y capturas fuera de Git. El enlace de acceso vence el 12/11/2026 a las 19:06:23 UTC.

La corrección está aplicada en Supabase y su regresión acotada de lectura pasó. La matriz completa después de corregir sigue sin resultado por confirmación nativa caducada; B07.2 permanece abierto y el PR continúa borrador. No se activan cuentas ni sincronización. La autorización del propietario ya está registrada.


## Piloto iPhone del recorrido diario · 11/11/2026

El propietario priorizó menú → revisión de ingredientes → lista → compra → presupuesto y gasto confirmado sobre la aplicación existente. Se conserva Verde Mercado Premium, el logo oficial, cuatro idiomas y siete documentos locales. Cuentas/hogares y B07.2 permanecen separados y abiertos; no se activa sincronización ni se crean datos QA preinstalados.

Pasaron 298 casos Chromium con 24 omisiones duplicadas deliberadas y ocho casos WebKit focalizados en cuatro idiomas y dos tamaños CSS, con 80 capturas y ocho informes de recorrido. La receta ajustada de dos a cuatro personas y un ingrediente excluido produjo exactamente los nombres/cantidades/unidades revisados, sin alterar el plan completo; cancelación, gasto separado, copia y recarga conservaron los datos esperados. Publicación y comprobación remota siguen pendientes; no se atribuye una prueba física a WebKit Linux. [Informe técnico](../design/iphone-pilot/reports/technical-verification.json), [Chromium](../design/iphone-pilot/reports/chromium-regression.json) y [WebKit](../design/iphone-pilot/reports/webkit-daily-journey.json). TypeScript, 963 pruebas unitarias, compatibilidad oficial de Expo y exportaciones web/iOS/Android correctos. Cuatro dependencias existentes alineadas dentro de SDK 58; audit actualizado: tres moderados de herramientas, cero altos y cero críticos. No se aplica una rebaja mayor de Expo para ocultarlos.

`eas.json` prepara `iphone-preview` (internal/Release/dispositivo) e `iphone-testflight` (store/Release/dispositivo), con commit limpio requerido. No se ejecutan build, firma, distribución ni envío; no hay cuentas enlazadas, credenciales o icono cuadrado aprobado. Linux no permite ejecutar Xcode. La vía inmediata de prueba es Safari con una preview protegida comprobada, después de guardar el código en GitHub. No se asume que Expo Go SDK 54 de la App Store pueda abrir SDK 58, ni se acepta un coste de Apple/EAS.

[Guía de aceptación diaria y límites nativos](IPHONE_PILOTO_RECORRIDO_DIARIO.md). El gasto confirmado debe distinguirse de lo marcado con precio introducido; cancelar la revisión no cambia documentos, confirmar ingredientes solo cambia la compra, confirmar un gasto solo cambia gastos y revisar/compartir una copia no cambia los siete documentos. Se requieren pruebas físicas de teclado, zonas seguras, texto grande, VoiceOver, persistencia y recepción de la copia. La prueba offline se limita a la app ya cargada, sin acreditar PWA o arranque en frío. Las 150 recetas y aceptación visual siguen pendientes.


### Publicación y comprobación del piloto diario · 11/11/2026

Fuente compilada `54fc7efe3980f4295f3e873aa7710276903c3f7a`, [PR #12](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/12), guardada en GitHub antes de publicar. Staging READY `dpl_G6ZFWo9HDUazteMj99MBTg16PaLj`, origen protegido https://jj-compra-inteligente-34ekbbs6j-cmj2hwhc6b-1051.vercel.app; no es una publicación abierta ni una promoción a producción. El cierre documental posterior conserva sin cambios la aplicación de ese commit.

Verificación remota correcta en es/en/de/fr y 29 recursos/URLs por hash, con los flujos locales y protección `all_except_custom_domains` conservados. [Informe remoto](../design/iphone-pilot/reports/hosted-verification.json) y [registro del despliegue](../design/iphone-pilot/reports/deployment.json). El enlace compartido se entrega fuera de Git y vence el **12/11/2026 a las 22:56:56 UTC**; no se publican su credencial, capturas privadas ni datos del propietario.

Esta comprobación cierra los pendientes de publicación indicados en la preparación anterior. No acredita prueba física, binario nativo ni envío a TestFlight. Permanecen pendientes la aceptación visual/física, las 150 recetas del propietario, los tres avisos moderados de herramientas y la matriz completa de B07.2; no se activan cuentas ni sincronización.


## Preparación del catálogo V83 · 12/11/2026

En `codex/v83-recetas-auditadas`, base `dbb703f62486ac4f639947da429761ed42c062d8`, se prepara la integración de los nuevos adjuntos: 150 recetas, 750 fichas es/en/de/fr/bg y XLSX del lote 141–150. Auditoría documental: 13 tamaños/hashes del manifiesto coinciden, XLSX embebido idéntico al adjunto y campos del lote concordantes con JSON; no se ejecutan macros, fórmulas ni scripts suministrados. Se conservan originales y BG, sin activar una interfaz búlgara parcial.

La disponibilidad preparada es 120 recetas V83 más siete anteriores, 127 registros, conservando IDs y compatibilidad de planes. Las posiciones 11–20 y 111–120 discrepan entre capas; 31–40 mantienen cata pendiente. La aclaración del propietario sigue sin respuesta: esas 30 permanecen fuera del catálogo activo. Carbonara mantiene huevo/yemas pasteurizados como condición y advertencia; no hay certificación sanitaria ni aprobación comercial automática de 150.

No estimar los 90 tiempos ausentes de la fuente: mostrarlos desconocidos y excluirlos con límite de tiempo. Conservar medidas fraccionarias en milésimas y calificadores de diente/hoja/rama/tamaño al adaptarlos a ud; no convertir un diente en un ajo entero ni inventar gramos. Las tres sales sin medida y acompañamientos sin cantidad se muestran sin transferencia automática; opcionales y avisos/adendas se conservan, con respaldo español rotulado cuando falte traducción. No inferir dieta o ausencia de alérgenos. No añadir precios, stock o certificaciones.

Se prepara paginación de 20 recetas/20 exclusiones y memoización, sin cambiar Verde Mercado Premium, logo, siete documentos, protecciones de escritura o backends. [Alcance, auditoría y cierre pendiente](RECETAS_V83_INTEGRACION_Y_AUDITORIA.md). Pruebas de aplicación, exportación, publicación y verificación remota V83 siguen pendientes; los informes previstos estarán en `design/v83/reports/`. La evidencia anterior del piloto iPhone acredita su fuente `54fc7efe`, no este cambio. GitHub precede a una nueva preview protegida tras comprobar el alcance habilitado. La prueba física, binario/TestFlight, biblioteca editable y B07.2 siguen separados y pendientes.


## V83 · Fuente pública y verificación inicial · 12/11/2026

La integración contiene 120 recetas nuevas y conserva las siete anteriores: 127 IDs disponibles en código. Los adjuntos completos se auditaron como 150 recetas y 750 fichas en es/en/de/fr/bg. La aclaración de las posiciones 11–20, 31–40 y 111–120 sigue pendiente; una indicación general de continuar no confirma sus catas o revisión operativa. Esas 30 no se activan ni se incluyen en las traducciones compiladas. Las condiciones de huevo/yemas pasteurizados, alérgenos, etiquetas y trazas se conservan; no hay aprobación comercial ni certificación implícita.

El repositorio canónico es público. El original de 150 permanece intacto en `referencias/recetas-v83/originales/`, excluido de Git y del despliegue. GitHub recibe solo la selección pública de 120 registros originales íntegros con cinco idiomas, 600 fichas, en `fuente-publica/JJ_V83_120_RECETAS_FUENTE_PUBLICA.zip`, SHA-256 `5b310f4111b6b1a7bd21a32560b0283518e9d8bdb4e169da2715c51d69778b62`. La comparación independiente con decimales exactos pasó para los 120 registros. La procedencia de las 30 retenidas conserva únicamente ID, posición, motivo y hash; no su contenido. `--check` reproduce desde esa fuente pública y las pruebas de CI no requieren el original local ni omiten casos por su ausencia. La auditoría completa del original de 150 y sus 13 hashes sigue disponible mediante `--source-zip RUTA --check` cuando se dispone del adjunto.

TypeScript y 981 pruebas unitarias correctos, cero fallidas u omitidas, en 27 archivos: 963 anteriores y 18 V83. Se comprobaron la firma histórica de las siete recetas, datos/traducciones por receta y línea, respaldo español, tiempos nulos, precisión de medidas y escalado a 1/2/4/12 personas. La revisión independiente corrigió la validación de arrays con huecos en los ingredientes sin medida. Exportaciones web/iOS/Android correctas desde `dist-v83-final`; no constituyen un binario iOS firmado. No se añadieron dependencias ni se cambiaron versiones. El audit actualizado mantiene tres avisos moderados de herramientas Expo/fingerprint/minimatch, cero altos y cero críticos; no acredita ausencia absoluta de vulnerabilidades.

La interfaz conserva es/en/de/fr, Verde Mercado Premium, el logotipo y los siete documentos con sus protecciones. Catálogo y sustituciones se amplían de 20 en 20; las exclusiones de ingredientes, de 40 en 40. De las 120 seleccionadas, 80 no tienen tiempo de preparación/cocción y se muestran desconocidas; las tres sales sin medida no pasan automáticamente a la compra. BG queda conservado en las fuentes, sin activar una interfaz incompleta.

Las matrices completas de Chromium y WebKit V83 siguen en ejecución; publicación y verificación remota continúan pendientes. Los informes de esta versión se reunirán en `design/v83/reports/`. La evidencia anterior de `54fc7efe` no sustituye esos resultados. GitHub debe recibir el código comprobado antes de una nueva preview protegida. Prueba física, aceptación visual, firma/TestFlight, colección editable y B07.2 permanecen pendientes y separados. [Documento vigente de integración](RECETAS_V83_INTEGRACION_Y_AUDITORIA.md).


## V83 · Regresión de navegador comprobada · 12/11/2026

La versión final de V83 pasó 298 casos Chromium, con 24 omisiones deliberadas de capturas duplicadas y artefactos anteriores intactos. Se conservaron 120 capturas de recorridos y 300 del inventario V2, que comprende 16 vistas y nueve ejemplos de estado. La matriz WebKit pasó 16/16 casos, cero omitidos y cero intermitentes: ocho del recorrido diario y ocho de recetas nuevas, en es/en/de/fr y tamaños CSS 375 × 667 y 430 × 932; 120 capturas lógicas, 80 diarias y 40 de V83.

Los recorridos comprobaron catálogo y sustitución paginados, última receta accesible, tiempo desconocido explícito, unidades con significado conservado, avisos completos e ingredientes al gusto fuera de la transferencia. La revisión/cancelación, coincidencia exacta entre cantidades revisadas y guardadas, presupuesto y producto manual conservados, documentos ajenos a cada escritura intactos y persistencia de un nuevo ID tras recargar dieron los resultados esperados. Se inspeccionaron dos capturas de detalle, alemán a 375 y francés a 430, sin problemas visibles nuevos en ellas; no equivale a aceptación visual completa ni a un dispositivo físico.

Se mantienen correctos TypeScript, 981 unitarias en 27 archivos, reproducción de la selección pública y exportaciones web/iOS/Android. [Verificación técnica](../design/v83/reports/technical-verification.json), [revisión independiente](../design/v83/reports/independent-review.md), [comparación de fuente](../design/v83/reports/independent-public-selection.json) y [recorridos WebKit](../design/v83/reports/webkit-journeys.json); la evidencia Chromium se incorpora en la misma carpeta. GitHub y la nueva preview V83 quedan pendientes de publicación/verificación, en ese orden, conservando la protección del proyecto. No se reutiliza una preview anterior como prueba de este cambio.

Las 30 recetas retenidas siguen fuera del repositorio público y del cliente hasta aclaración expresa. El original completo permanece local e ignorado por Git; la selección pública reproducible contiene solo las 120 elegidas y sus cinco idiomas. El audit conserva tres avisos moderados de herramientas, cero altos y cero críticos, sin nuevas dependencias. Prueba física, aceptación visual, firma/instalación/TestFlight, colección editable y B07.2 siguen pendientes y separados.

[Informe Chromium V83 disponible](../design/v83/reports/chromium-regression.json).


## V83 · Publicación pública detenida por revisión automática · 12/11/2026

La revisión automática rechazó crear el árbol de la entrega en GitHub: el repositorio es público y falta autorización expresa para exponer las 120 recetas seleccionadas, sus cinco traducciones y los manifiestos derivados de IDs/estados/hashes. No se creó commit, rama remota, PR ni preview V83; no se reintentó por otra vía. Los tres blobs y el árbol intermedio preparados antes del rechazo no constituyen una entrega referenciada. El código local, las 981 unitarias, 298 Chromium y 16 WebKit correctas, las exportaciones y los informes se conservan. Los contenidos de las 30 retenidas y el original completo siguen fuera del índice de Git. La preview exige GitHub primero y queda detenida por ese requisito. [Detalle de acción y autorización pendiente](V83_PUBLICACION_PENDIENTE_DE_AUTORIZACION.md).


## V83 · Autorización expresa de publicación recibida · 12/11/2026

El propietario respondió «Si publica las 120 ( porque no 150 ?)» a la pregunta de publicar el catálogo seleccionado, sus cinco traducciones y manifiestos de IDs, estados y hashes en el repositorio público. Con esta autorización específica se reanuda la publicación previamente rechazada, por el mismo conector y conservando GitHub antes de Vercel. No se modifica la visibilidad ni se eliminan registros anteriores. Se aclaró que las 150 fichas están recibidas: 11–20 y 111–120 tienen estados contradictorios, y 31–40 mantiene cata pendiente. La autorización para publicar 120 no resuelve esos estados ni activa las 30.


## V83 · Publicación autorizada y verificada · 12/11/2026

El propietario autorizó expresamente publicar las 120 recetas seleccionadas, sus cinco traducciones y los manifiestos de IDs/estados/hashes en el repositorio público. Se completó la acción antes detenida mediante el mismo conector, sin cambiar la visibilidad ni eliminar el historial. Código y fuente seleccionada en [PR #15](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/15), rama `codex/v83-recetas-auditadas`, fuente compilada `0ea49b597f45b401747e20d7d880c07f670b3073`; GitHub recibió el código antes de Vercel. El original completo de 150 y los contenidos de las 30 retenidas permanecen locales, ignorados por Git y fuera del cliente.

Staging READY `dpl_Ba9JkTFd9o1pNG6TknGriMgMxVGs`, origen protegido https://jj-compra-inteligente-np116q25a-cmj2hwhc6b-1051.vercel.app. Protección `all_except_custom_domains` conservada. La verificación remota pasó en es/en/de/fr, sin errores, con 29 recursos/URLs por hash; en cada idioma comprobó explícitamente 127 recetas y `JJ-E03-001`, además de los recorridos locales. [Informe remoto](../design/v83/reports/hosted-verification.json), [despliegue](../design/v83/reports/deployment.json) y [revisión independiente de publicación](../design/v83/reports/publication-check.md). El enlace temporal se entrega por la conversación y vence el **13/11/2026 a las 15:56:07 UTC**; no se guarda su credencial, capturas ni estado del navegador en Git.

El cierre añade verificación e informes/documentación y conserva los inputs de la aplicación compilada del commit de origen. Se mantienen 981 unitarias, 298 Chromium con 24 omisiones deliberadas y 16 WebKit correctos; el audit conserva tres avisos moderados de herramientas, cero altos o críticos. No se activan las 30 recetas: 11–20 y 111–120 tienen estados contradictorios, y 31–40 sigue pendiente de cata; sus traducciones sí están recibidas. La autorización para publicar 120 no resuelve esos estados. Continúan pendientes Safari/iPhone físico, aceptación visual, firma/instalación/TestFlight, colección editable y B07.2.


## Seguridad y calidad · 13/11/2026

Entrega sobre la app existente y base `5795f299e35186f372c325299d8a6828993df720`, rama `codex/cierre-seguridad-y-calidad`. Se conserva el historial, Verde Mercado Premium, logo original, siete documentos con sus protecciones, IDs y catálogo de 120 V83 más siete anteriores. Las 30 retenidas siguen fuera del cliente y del contenido público. No se declara completado el conjunto B00–B09.

Se resuelve el aviso `GHSA-g3hv-75wg-m249` que producía los tres avisos moderados de herramientas: override exacto de `@expo/fingerprint@0.21.10` a `minimatch@11.0.8`, junto con Expo 58.0.25 dentro del mismo SDK 58. Sin dependencias nuevas de la app ni cambios mayores directos. Instalación sin scripts; audit actualizado con cero vulnerabilidades y comprobación oficial Expo correcta. El uso real de minimatch por Expo pasó 31.824 comparaciones sin diferencias; fixture aislada con 17 fuentes y huella idéntica antes/después del override bajo Expo 58.0.24. No se extrapola esa huella al parche Expo ni a usos arbitrarios de minimatch.

B08 incorpora contraste y áreas reproducibles, estados pulsados, calibración, foco y rendimiento anónimo. Se corrigen el color activo del Switch web, el contraste pulsado de 2,8983:1 por opacidad y las áreas breves afectadas. Matriz completa del compilado `349e6e…`: 298 Chromium correctas y 24 omisiones deliberadas, 16 WebKit correctas, 296 escenas de calidad en cuatro idiomas y dos tamaños, sin fallos medidos de contraste o mínimo AA de 24 px. Las dos observaciones de 41,45×44 px del filtro inglés motivaron el último ajuste a 44 px y su comprobación focalizada separada. Ocho casos de pulsación comprueban 40 estados; pasan cinco calibraciones y un caso con Tab real. Hay 1.272 registros para revisión humana de pintura: no son fallos ni una certificación WCAG.

Se completan 24 ejecuciones anónimas del recorrido diario, cuatro idiomas ×dos tamaños ×tres repeticiones, sin datos del propietario, nuevo servicio de analítica ni nuevas claves de almacenamiento. Tiempos de automatización en entorno compartido, no iPhone físico ni resultados de piloto con personas.

La reproducción limpia con dos workers pasa 981/981 unitarias en 27 archivos usando solo la selección pública V83. Se conserva el intento anterior con un timeout bajo carga concurrente; no se alteran aserciones ni umbrales. Workflow preparado con acciones fijadas por SHA, permisos de lectura y sin secretos/despliegues. Exportaciones finales, comprobación inglesa focalizada, ejecución remota del workflow, GitHub y nueva preview se registrarán por resultado efectivo; todavía no se declaran publicados. GitHub debe preceder a staging protegida y a su verificación.

B07 sigue abierto: una solicitud MCP de la matriz original el 12/11 a las 20:33:31,649 UTC no produjo resultado antes de interrumpir la espera a las 21:02 UTC. Estado `no_result_native_control_unresolved`, cero aserciones o ROLLBACK atribuidos. Revisión posterior solo de lectura: 16 tablas examinadas vacías, sin objetos temporales, 14 RLS/FORCE y lector NOLOGIN/NOBYPASS sin esquema Auth conservados; diez INFO privados deliberados, cero WARN/ERROR. Sin reintentos por otro canal, usuarios ni correos. La autorización existente no requiere otro «sí» por chat; sigue sin resolverse el control del proveedor.

Tras esa matriz siguen pendientes de construcción/validación BFF/cuentas, RPC, invitaciones, migración y sincronización, con SMTP y secretos de servidor adecuados. También quedan prueba física, accesibilidad nativa, firma/distribución Apple, derivados de marca aprobados, estados de las 30 recetas y fuentes comerciales autorizadas. Una biblioteca personal editable o restauración automática de backups son ampliaciones separadas, no requisitos obligatorios omitidos del encargo original revisado. [Informe vigente de alcance, evidencia y límites](CIERRE_SEGURIDAD_Y_CALIDAD_2026-11-13.md); informes saneados en `design/closeout/reports/`.


### Seguridad y calidad · verificación final local, 13/11/2026

Exportación final `dist-closeout` correcta para web/iOS/Android; JavaScript web SHA-256 `f094b7f4d002c4dacc83350d7b20f1c9858c2a60b35fe22a132cfe07d7995f3b`. El filtro inglés corregido pasó **2/2 casos, 74 escenas a 375×754 y 430×932**, sin fallos medidos ni observaciones bajo 44 px. Se conserva un intento previo que no llegó a iniciar Chromium por el sandbox del entorno; no se cuenta como ejecución de la aplicación. La fuente de trabajo pasa 981 unitarias; la reproducción limpia con dos workers pasa 981/981 en 27 archivos y export web. La matriz completa/benchmark permanecen identificados con su fuente anterior `349e6e…`; la última diferencia de app es solo el ancho mínimo del filtro. Continúan pendientes GitHub, ejecución CI remota, nueva preview protegida y verificación del contenido publicado. [Informe actualizado](CIERRE_SEGURIDAD_Y_CALIDAD_2026-11-13.md).


## Cierre publicado de seguridad y calidad · 13/11/2026

- [PR #19](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/19), fuente `096330d2b3a3123dc759a1ef0a6123aa67a0d249` y árbol `29c3a5f5b8ede861f99af80d4a8206f1eb5d4d6a`. [CI remota](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/actions/runs/43439536526) correcta para ese commit.
- Export final web `f094b7f4d002c4dacc83350d7b20f1c9858c2a60b35fe22a132cfe07d7995f3b`; ajuste final inglés comprobado en dos casos/74 escenas, sin fallos medidos ni recomendaciones de 44 px pendientes. La matriz completa previa conserva su hash y su alcance.
- Preview `dpl_8sVfcijzQ2GK7TUW4hkp2ap2euG3`, `READY`, `staging`, protección conservada. Verificación HTTPS correcta en cuatro idiomas y 29 recursos/URLs por hash; catálogo de 127 recetas. [Informes](../design/closeout/reports/deployment.json).
- Enlace temporal solo en conversación, caduca 14/11/2026 13:08:31 UTC. Cierre documental separado, sin cambios de app, lockfile, almacenamiento, logo ni datos del propietario.
- B07 sigue sin resultado del control nativo; no se cuentan aserciones. Prueba física y 30 recetas retenidas siguen pendientes. No se afirma cierre de B00–B09 ni seguridad absoluta.
- Nueva instrucción: verificar las aportaciones recientes de tiendas en GitHub y continuar en una entrega separada, preservando lo existente. No se activa una fuente comercial por su mera presencia en un repositorio.


## Publicación final del ajuste visual · 13/11/2026

- Origen final `17d5fbc8adf9f8cbd07f7bd930a19a086931a841`, [PR #19](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/19), [CI correcta](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/actions/runs/43451697596). Ajuste web del pulgar centrado, con prueba negativa previa y positiva sobre compilado; 8/8 calidad y 9/9 pulsación/foco. Los informes anteriores mantienen sus hashes y alcance.
- Preview `dpl_ETU2D6tyLxV89TXVQHB2BNwXQUvz`, READY/staging/protección conservada; cuatro idiomas y 29 recursos/URLs comprobados por hash. Catálogo 127, logo exacto y siete documentos locales preservados.
- Acceso temporal hasta 14/11/2026 a las 14:23:22 UTC, solo en conversación. [Despliegue final](../design/closeout/reports/deployment.json). Cierre documental sin cambios de app/dependencias. B07 y prueba física siguen abiertos.


## B06.1 · Auditoría real de fuentes, entrega documental · 13/11/2026

El plan aprobado del PR #16 pide expresamente «Guardar diagnóstico reproducible y conclusiones en PR documental». Este registro contiene solo documentación y conteos; no cambia aplicación, dependencias, BD ni producción y no crea preview B06. [Informe reproducible](auditorias/b06-1-2026-11-13/B06_1_AUDITORIA_FUENTES_2026-11-13.md) · [revisión del repositorio](auditorias/b06-1-2026-11-13/REVISION_REPOSITORIO_TIENDAS_2026-11-13.md).

- Leídos PR #16 (`95686b3`) y PR #11 (`2562d98`), issues #13/#14/#17/#18 y contrato. Las seis tiendas ya están en la app; la nueva necesidad son fuentes de precios dentro de JJ. No se fusiona el código no probado del PR #11.
- tuTándem: HTTP 200, esquema correcto, 1.471 filas/28 productos/cinco cadenas; observación más reciente 03/11/2026, diez días. Medianas nacionales sin GTIN/tienda/localización. CC BY 4.0 declarada, con atribución y revisión de procedencia. CORS observado no permite fallback directo desde Vercel.
- Open Prices: API/documentación/export 200; 27 observaciones históricas en siete lugares Tenerife, 0 del 07–13/11. Export completo de 7.881 lugares coincide. ODbL exige atribución y condiciones de base derivada; no mezclar automáticamente con datos propietarios ni derechos de imágenes.
- Ambas fuentes `needs_review`, `enabled=false` para PVP local actual. No hay cesta local completa ni ranking cercano acreditados. B06.2 queda pendiente de revisión de fuente/licencia/alcance; posibles indicadores históricos separados, sin llamarlos PVP Tenerife vigente. Borradores comerciales sin enviar.
- Evidencia pública saneada: URL/HTTP/UTC/hash/contadores; sin cuerpos completos, filas de precios, imágenes, contribuidores ni localizaciones detalladas. Evidencia original privada conservada.


## Bloque 01 maestro · consolidación iniciada · 13/11/2026

El propietario autorizó comenzar el primer bloque posterior a la auditoría, conservando el producto existente. Base revisada: `abb3bca53953e4523af61118e375df90d1a8d416`; `main` permanece en `d22d66eff03c5d107f5170ee38cd2bc3167865e2`. Se crearon referencias local/remota `codex/respaldo-base-2026-11-13` y `codex/integracion-maestra-2026-11-13`, ambas sobre ABB, sin merges ni cambios de código de aplicación.

- Copia privada local del ZIP150 y restauración comprobadas: 937.580 bytes, SHA-256 `151e4fed4021e8e15b2a7b51a74dd3dfa342be8f1294fa33d8745c597ec00034`, 13/13 entradas del manifiesto y 14 archivos restaurados, 150 IDs/750 fichas. El original se conserva. **Respaldo externo independiente pendiente**, no declarado completo; el usuario tiene una pregunta de destino y un enlace privado de descarga. Ver [estado público saneado](MAESTRO/RESPALDO_ESTADO_PUBLICO.json). No subir el ZIP privado ni su restauración al repositorio público o Vercel.
- Documentos originales del nuevo plan conservados byte a byte en [fuentes del maestro](MAESTRO/fuentes/JJ_PLAN_MAESTRO_CODEX_2026-11-13.md), con manifiesto de recepción. El mensaje de auditoría se conserva como instrucción histórica de Bloque00; no anula la autorización posterior de Bloque01.
- Incorporados selectivamente los tres documentos de producto del PR #16 desde `95686b3ac4541f7179ee7cfd858be97628d4be99`: plan, contrato y cuatro borradores. Blobs idénticos `5b1529d2a76ff4fe18b8fd9d23f378c967b883d5`, `b8c12c8115f079611ba3e30c186006d3d494c888`, `5dbacc3526acb3dee05f1d9ed2abc68140cb5f23`. No se fusiona su rama antigua ni el código del PR #11; borradores sin enviar y fuentes PVP desactivadas.
- Inventario único, política de integración y distinción entre documentación vigente e historia en preparación. El historial se conserva.
- Comprobaciones nuevas ejecutándose en copia limpia aislada de ABB sin ZIP privado, credenciales o estado del navegador. Resultados y fuente final todavía pendientes; los informes anteriores conservan su SHA y no se reutilizan como una ejecución nueva.
- Bloque01 sigue **EN_CURSO**; no se abre otro bloque, no se modifica aplicación mientras el requisito de respaldo permanezca abierto y no se promueve producción.


### Baseline limpio comprobado antes del primer commit documental · Bloque01

Sobre ABB se instaló desde el lockfile sin scripts, en copia aislada sin original privado 150 ni datos locales. Importador público, tipos, 981/981 unitarias (0 fallidas/omitidas), auditoría npm 0, compatibilidad Expo y exports web/iOS/Android correctos. El bundle web coincide exactamente con C3f publicado; los HBC nativos conservan sus hashes propios de entorno/ruta. [Reporte saneado](../design/master-integration/reports/baseline-existing-app.json).

El primer commit de integración solo consolida documentación y los documentos exactos de PR16. La matriz de navegador se ejecutará sobre ese árbol identificado, verificando que todos los inputs de aplicación coinciden con el export. El respaldo externo sigue pendiente; no se declara Bloque01 cerrado ni se modifica código de aplicación.


### Integración documental publicada y CI · Bloque01

Publicado origen `78480fd40b4a116d53ebb016f31085785f42a6e6` en PR #21 (borrador hacia main), con 15 archivos documentales nuevos/modificados respecto a ABB, sin cambios de aplicación/dependencias/assets/tests/scripts. La CI 43514500031 terminó correctamente. El diff hacia main contiene el trabajo previo no fusionado; no se atribuye todo a esta entrega.

Revisión selectiva de PR #5: se conservaron solo dos documentos ausentes con blobs exactos `33c12c20dd98cb69998cf56ac99012df01d6c1ad` y `1adbe9f1d78c19d3934766fc975a49ec4318bfbe`. [Procedencia y límites](historico/PR05_2026-11-10/README.md). No se aplican PRODUCTO/PLAN/DECISIONES antiguos. Candidatos locales y mayoristas pendientes de auditoría, no feeds habilitados.

La regresión completa local empezó sobre 78480fd tras superponer solo sus documentos y comprobar 159/159 huellas de inputs idénticas al baseline; bundle web C3f. No se declara terminada antes de su resultado. Respaldo independiente sigue pendiente; bloque EN_CURSO, código conservado.


## Cierre de subtareas verificables de Bloque 01 · 14/11/2026

- Fuente app comprobada/desplegada `78480fd40b4a116d53ebb016f31085785f42a6e6`, PR #21. CI 43514500031 correcta. Baseline limpio ABB 981/981, tipos/importador público/npm 0/Expo/export 3 correctos. Chromium 298 correctos + 24 omisiones deliberadas y WebKit 16/16, cero fallos/intermitencias, sobre 78480fd y bundle C3f. 159/159 huellas coincidentes; no se cambió código de aplicación, dependencias, recursos, scripts o pruebas. [Ficha de versión](../design/master-integration/reports/integration-verification.json).
- Candidata `dpl_G3PZ39MHNk7a2ipCuLZBTRymtuWg`, READY/staging, protección conservada. HTTPS revalidado 14/11: es/en/de/fr, 127 recetas y 29 recursos/URLs por hash; siete documentos conservados en los recorridos. Acceso temporal solo en conversación hasta 14/11/2026 21:10:36 UTC. No se publica el token en Git.
- Comparación de lectura 375/430: producción abre Inicio antiguo; staging abre Bienvenida con logo oficial. Son estados distintos, no un antes/después de la misma pantalla. No se promovió producción ni se fusionó main; ambos mantienen sus referencias anteriores. Capturas privadas, resumen/hashes públicos.
- Documentación exacta de PR #5 y PR #16 conservada selectivamente, sin aplicar árboles antiguos ni activar fuentes. Textos anteriores de README/ESTADO/DIRECCION conservados bajo ARCHIVO_HISTORICO; PLAN y DECISIONES se amplían sin borrar antecedentes.
- **Bloque 01 EN_CURSO: preparación/restauración local de ZIP 150 comprobadas; respaldo privado externo independiente SIN CONFIRMAR.** No atribuir descarga al propietario por un «Sigue». Esa es la única acción pendiente para cerrar la puerta de conservación antes de modificar código. No se abre el Bloque 02. La aprobación visual, el iPhone físico, las 30 recetas y B07 conservan sus criterios separados.
- El siguiente commit es cierre documental: los resultados de navegador pertenecen a 78480fd y no se registran como otra ejecución en el commit de informes. Los datos locales, ZIP privado y capturas/trazas permanecen fuera del repositorio público y de la preview.


## Bloque 02 maestro · QA del recorrido exacto · 14/11/2026

El propietario confirmó una copia «en la carpeta del proyecto» y ordenó continuar. Se registra su declaración sin atribuir inspección externa ni cerrar 01.1. Se adelanta QA del recorrido con la aplicación intacta: no se implementan funciones ni se altera el almacenamiento. Base `1942a714c322a032185645df142ad1d3eac32646`; rama separada `codex/bloque02-receta-primero-2026-11-14`.

La app ya soportaba receta primero; los pilotos previos creaban lista/plan antes. Se añaden tres casos de aceptación en cuatro idiomas y tres proyectos (escritorio Chromium, WebKit375/430), más guía Safari; se conservan las guías antiguas con aviso. Local: **36 correctos/0 fallidos/0 omitidos/0 intermitentes**, 180 capturas lógicas privadas; cancelaciones, error de cuota/reintento, duplicados explícitos, gasto único e historial, lista guardada vacía y siete documentos tras cerrar/reabrir página. TypeScript, 981 unitarias, importador público y npm0 correctos. Los 159 inputs anteriores siguen idénticos; ningún P0 de app demostrado que requiera parche.

[Informe con fuente, comandos y límites](MAESTRO/BLOQUE02_ENTREGA_Y_AUDITORIA.md) · [evidencia local saneada](../design/daily-flow/reports/local-acceptance.json). Publicación/CI/HTTPS de esta entrega pendientes; los resultados de Bloque01 no se atribuyen al SHA nuevo. Prueba física y aceptación visual pendientes; no se abre Bloque03 ni se fusiona main/promueve producción.


### Publicación y comprobación real de Bloque 02 · 14/11/2026

[PR #22](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/22), fuente `61793e4833c702a6294eedde1f778cd80dfc074f`, árbol `9d1065b6e6cdbb66581b4f53dd7f227a5294eace`. CI 43591993356 correcta. Candidata `dpl_DizPGJTNWdRhNnRQxXtToDKwdxEZ` READY/staging protegida: **36/36 casos remotos** y 180 capturas lógicas, cero fallos/omisiones/intermitencias, además de 36/36 locales. HTTPS: cuatro idiomas, 127 recetas y 29 recursos/URLs por hash. Prueba, configuración y los 159 inputs anteriores coinciden; no se cambió aplicación ni se añadieron funciones. [Informe](MAESTRO/BLOQUE02_ENTREGA_Y_AUDITORIA.md) · [recorrido remoto](../design/daily-flow/reports/hosted-acceptance.json).

Acceso temporal por conversación hasta **15/11/2026 10:52:36 UTC**, fuera de Git. Los 23 archivos públicos coinciden con la candidata anterior y se reutilizaron por hash. Producción sigue en `dpl_8V7A8qAdyCukCV7ug5pYYUqo4mF3`; main D22 e integración en 1942 se conservan, sin merges. El cierre siguiente añade solo documentos/informes y no representa otra ejecución de navegador. Estado: QA técnica comprobada, **REQUIERE_PRUEBA_PROPIETARIO** en Safari físico; 01.1 sigue sin inspección independiente externa. Siguiente acción única: realizar la guía de iPhone y registrar resultado; no se abre Bloque 03.


## Bloque 03maestro · registro privado y entrega pública restringida ·14/11/2026

Tras la revisión favorable general de la preview y la orden de continuar, se prepara registro privado 150/750 con controles y quince lotes. App120 V83 + 7 anteriores = 127sin cambios. Herramienta de auditoría sin sobrescribir originales, destino privado 0700/0600 fuera del repo y check solo lectura; nuevo test de planes mixtos/IDs. TypeScript y 987/987 unitarias correctos; la frontera pública restringida y 19/19 pruebas Python correctas.

La revisión automática rechazó publicar la nueva propuesta/estados de retenidas fuera de autorización expresa para 120. Trabajo conservado íntegro en privado. La entrega pública se limita a código/pruebas/documentación y datos derivados del ZIP público autorizado:120 registros y30 identidades con sus cuatro campos ya públicos, sin nuevas columnas editoriales. No se reenviará por otra vía el material rechazado. Los 159 inputs anteriores permanecen intactos.

[Informe y límites](MAESTRO/BLOQUE03_CATALOGO_Y_CONCILIACION.md) · [índice autorizado](../referencias/recetas-v83/catalogo-maestro/INDICE_PUBLICO_150.json). Publicación restringida/CI/staging/regresión pendientes. B03EN_CURSO, sin nuevas recetas activas ni servicios; revisión privada de las excepciones como siguiente acción. No se abre 04; B02 físico y 01.1 se conservan pendientes por separado.


### Publicación restringida y auditoría completa B02/B03 ·14/11/2026

[PR #23](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/23), fuente `e544ec2f9fd332e6ad9ac74b60b2b2885f616419`, árbol `67fde43ccd1c65a9f81d3c80e16a6ede0158b2dc`. CI 43611606343 correcta. 19 Python y 987 unitarias correctas. Regresión NUEVA en copia exacta: Chromium 298 correctos/24 omisiones deliberadas, WebKit 16/16 y receta primero 36/36; cero fallos/intermitencias. Capturas privadas separadas: 120 + 300, 120 y 180. 159 huellas y 1.422 archivos canónicos de la copia intactos; originales privados del checkout comprobados aparte.

Staging `dpl_JC4TDzdKay7LUzkP18oRp5DpgayR` READY/protegida, fuente e544, cuatro idiomas, 127 recetas y 29 recursos/URLs por hash. Los 23 archivos compilados coinciden con la candidata previa. Acceso temporal por conversación hasta **15/11/2026 15:04:16 UTC**, sin token en Git. Producción sigue en `dpl_8V7A8qAdyCukCV7ug5pYYUqo4mF3`; no merge/promoción.

La propuesta/estados retenidos rechazados permanecen privados; datos públicos derivados solo del ZIP público autorizado, reservadas con sus cuatro campos anteriores exactamente iguales. No se reenvía el material rechazado por otra vía. [Informe y límites](MAESTRO/BLOQUE03_CATALOGO_Y_CONCILIACION.md) · [verificación global](../design/catalog-master/reports/verification.json). Registro/herramienta comprobados técnicamente; Bloque 03EN_CURSO por excepciones/permisos pendientes, prueba física B02 e independencia 01.1 separadas. El cierre documental posterior no cambia la fuente probada. Siguiente acción: revisión privada de excepciones; no se abre 04.


## Bloque 04.1 maestro · inventario y control de recepción · 14/11/2026

Nueva orden del propietario de continuar sobre la app existente. Base b590ed0d, rama `codex/bloque04-control-fotos-2026-11-14`. Inventario: 72 imágenes de marca/maquetas/QA, 16 paquetes, historial de 44 commits/33 refs, 20 ramas y 19 árboles remotos de partida; cero originales de fotografías de receta localizados. XLSX interno: cero imágenes o relaciones de imagen, sin ejecutar fórmulas. No se recortan composiciones ni se generan sustitutos.

Manifiesto de las 127 activas con NO_LOCALIZADA; inventario maestro de 150 privado. Validador de solo lectura, IDs exactos, hash/tamaño/dimensiones/formatos, límites, CRC/decodificación, rutas y referencias de alt/procedencia/licencia/revisión. Nunca aprueba ni publica; require-ready rechaza la plantilla incompleta. 32 pruebas de fotos y 51 Python combinadas, 987 unitarias y tipos correctos. Pillow 12.3 descartado por 58 avisos; 13.0.0 aislado con 82 hashes y guarda previa al decoder, sin cambios de dependencias de la app. Revisión independiente correcta.

[Informe](MAESTRO/BLOQUE04_FOTOGRAFIAS_Y_RECEPCION.md) · [manifiesto activo](../referencias/recetas-v83/fotografias-publicas/MANIFIESTO_FOTOS_ACTIVAS_127.json). CI/publicación/preview de esta entrega pendientes. Inventario/control preparados; B04 bloqueado para vinculación hasta localizar originales. Pregunta de ruta/enlace enviada, sin respuesta asumida. No se alteran recetas, UI, almacenamiento ni servicios; no se abre B05 ni se fusiona/promueve producción. La próxima auditoría completa de pareja será B04/B05; la matriz exhaustiva anterior conserva su SHA e544 y sus 159 entradas de app siguen idénticas.


### Publicación de B04.1 y verificación HTTPS · 14/11/2026

[PR #24](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/24), fuente `65d152f2183eb14f7e184f53207feae7b4f54f88`, árbol `ea61daf1c43ba1388ef00db7594dde69aa593640`. CI 43640045443 correcta, incluidos venv fijado, 51 pruebas Python, tipos, 987 unitarias y export web. Staging `dpl_5dNbUnf7t1y8bGiYJoLnGe63irwu` READY y protegida: cuatro idiomas, 127 recetas y 29 recursos/URLs por hash. Los 23 archivos compilados son idénticos a la candidata previa. La fuente e544 conserva sus matrices anteriores; 159 huellas de app siguen iguales y no se atribuye otra ejecución. Próxima auditoría de pareja: B04/B05.

Acceso temporal por conversación hasta **15/11/2026 19:58:45 UTC**, sin token en Git. La app, las imágenes, los datos locales y los servicios no cambian; los originales y el inventario maestro privados no se suben. Manifiesto de 127 activas sin originales localizados: cero fotos aprobadas o publicadas. Producción conservada en `dpl_8V7A8qAdyCukCV7ug5pYYUqo4mF3`, sin merge/promoción. El cierre posterior solo añade documentación y evidencia.

[Informe](MAESTRO/BLOQUE04_FOTOGRAFIAS_Y_RECEPCION.md) · [verificación](../design/recipe-photos/reports/verification.json). B04.1 comprobado técnicamente; B04 sigue bloqueado para vincular fotografías hasta localizar los originales. Pregunta de carpeta/enlace pendiente, sin interpretar «sigue» como entrega. Siguiente acción única: localizar el origen y revisar un lote de 5–10. No se abre B05; los pendientes de B03, B02 físico y 01.1 se conservan separados.


## Bloque 04.2 maestro · disponibilidad visible de fotografía · 15/11/2026

Continuación dentro de B04 sobre cdd8a1e, rama `codex/bloque04-2-foto-pendiente-2026-11-14`. Se mostraron dos alternativas temporales antes de implementar: etiqueta compacta y nota de texto. Se usa la compacta como supuesto comunicado, no como aceptación del propietario. El detalle indica «Foto pendiente» en es/en/de/fr mediante los componentes y tokens actuales. No muestra imágenes ni reserva un bloque de foto vacío.

Registro público mínimo explícito de 127 IDs, separado de recetas, recepción y almacenamiento; solo devuelve estado o desconocido, sin URI, rutas, alt, licencia o aprobación. El manifiesto no entra en el cliente. Recepciones completas futuras permanecen privadas; solo un estado público revisado se proyecta por separado. Catálogo, cantidades, pasos, logo, dependencias y siete documentos conservados.

991/991 unitarias, TypeScript y export web correctos. Matriz focalizada 20/20 y recorrido diario 36/36, cuatro idiomas, cero fallos/omisiones/intermitencias/reintentos; 40 capturas lógicas de fichas y ausencia de nuevas imágenes/solicitudes. Resultados del 14/11 preservados; 97 inputs exactos verificados el 15/11 tras recuperar entorno. El bundle nuevo no es C3f; no se atribuye la matriz exhaustiva e544 a esta entrega. CI/staging pendientes de resultado. [Entrega y límites](MAESTRO/BLOQUE04_2_ESTADO_FOTOGRAFIA.md).

B04 sigue pendiente de originales V38–V83 para vinculación real; cero fotos aprobadas/publicadas. No se abre B05 ni se promueve producción. B02 físico, B03 privado e independencia externa de 01.1 mantienen sus pendientes separados. Próxima auditoría completa de pareja: B04/B05.


### B04.2 publicada y verificada · 15/11/2026

[PR #25](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/25), fuente `24f4b37d2215a24cd283d5c6ef94625a0c2ae18f`, árbol `ae1ac66b034964d10f6143e164cabae5679f49ce`. CI 43703498852 y 43703463609 correctas: 991 unitarias, 51 Python, tipos, audit, Expo y export. Los 97 hashes de la candidata coinciden con el commit publicado; la evidencia local mantiene su SHA nulo sin alterarlo.

Preview `dpl_Bub9pL1exYBArvvP2zZppoKJZ2RS` READY/staging y protegida, fuente 24f4b37d: cuatro idiomas, 127 recetas y 19 recursos/URLs por hash. Matriz nueva en staging WebKit 375/430: 8/8 correctos, sin reintentos, 16 fichas y siete documentos conservados. Acceso temporal por conversación hasta **16/11/2026 10:22:16 UTC**, sin token en Git. No hay fotos, derivados o recepción privada en el paquete; bundle nuevo 7ed8b561, logo oficial idéntico.

B04.2 PROBADO_AUTOMATICAMENTE y publicado; aceptación del propietario y dispositivo físico no supuestas. B04 completo sigue esperando originales V38–V83 para vinculación; cero fotos aprobadas/publicadas. [Entrega](MAESTRO/BLOQUE04_2_ESTADO_FOTOGRAFIA.md) · [verificación](../design/recipe-photos/status/reports/verification.json). El cierre documental posterior no modifica el código probado; no merge/promoción ni apertura automática de B05.


## Bloque 05.1 maestro · dos entradas de compra · 15/11/2026

El propietario autorizó B05 tras la pregunta de cambio de bloque. Base conservada `6301575974c056bd2ca8d0c2055631cd71654e85`; rama `codex/bloque05-recetas-presupuesto-2026-11-15`. Se revisó PR #11 en `2562d98a46b9e5179b77d6590ec3b582ffd0d63d` y se recuperó su intención sobre la base actual, sin merge ni incorporación de su API/feed/comparador de precios pendientes. Dos alternativas temporales de Inicio se mostraron antes de implementar; la compacta es propuesta de trabajo, no aprobación estética atribuida.

Ruta recetas: catálogo/menú → revisión de ingredientes → tiendas temporales → confirmación real → lista/resumen. Ruta presupuesto: objetivo, cinco comidas y 1–12 personas → tiendas inmediatamente → propuesta → revisión → confirmación. Se permite ninguna, una, varias o todas las seis tiendas. El objetivo es distinto de gasto, coste de ingredientes o desembolso de envases; sin precios actuales verificados se muestra coste pendiente, sin prometer encaje económico o ahorro.

Los borradores permanecen en memoria; el menú guardado y los favoritos no cambian por planificar. El presupuesto se incorpora solo a una lista nueva, junto con sus ingredientes en una operación protegida; una lista existente conserva su límite. Volver al editar objetivo o desde Perfil/Idioma conserva el borrador; el borrado de privacidad lo limpia. Las pestañas generales abandonan el recorrido y los destinos sin contexto vuelven a Inicio. Recetas, IDs, cantidades, pasos, siete documentos y protecciones conservados; 54 claves nuevas por idioma es/en/de/fr.

Preparación acreditada: tipos correctos, 1.081 unitarias —90 de validación nueva—, 51 Python, npm con cero avisos conocidos, compatibilidad Expo y export web correctos. Revisión independiente estática de los cambios correcta; 100 hashes de entradas de aplicación conservan la candidata. Los 48 casos nuevos, la regresión completa y las exportaciones de la auditoría B04/B05 están pendientes de resultado. CI, publicación GitHub y staging de esta entrega todavía no se declaran realizadas. [Alcance, código y puerta de entrega](MAESTRO/BLOQUE05_DOS_ENTRADAS_Y_PRESUPUESTO.md).

Estado B05.1 EN_CURSO; aceptación del propietario, dispositivo físico, categorías pendientes de auditoría y número variable de comidas no supuestos. Precios/cesta dependen de B07/B08. B04 sigue esperando originales V38–V83, con cero fotos publicadas; B03 privado, B02 físico y respaldo 01.1 conservan sus límites. No se abre B06, se fusiona main o se promueve producción. Siguiente acción: resolver matrices, registrar auditoría B04/B05 y publicar/verificar el mismo origen comprobado.


### B05.1 y auditoría técnica B04/B05 · cierre comprobado · 16/11/2026

[PR #26](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/26). Fuente funcional e1c3cfbb87d2f71cc16b91f83d8e3b3c11311e38 y fuente final 5f208d882b0ce6e418267464c0a76346bf15b01c; sus árboles y 100 hashes están registrados. Sobre e1c3: 298 Chromium/24 omisiones deliberadas, 48 recorridos nuevos, 20 fotos y ocho controles de calidad/296 escenas correctos. Sobre el ajuste final: 12 casos/20 escenas de Inicio; único cambio runtime en la variante sin icono de los dos accesos, otros 99 inputs idénticos. El primer intento del test visual y su corrección de espera se conservan; la matriz general no se reatribuye.

1.081 unitarias, 51 Python, tipos, compatibilidad Expo y exports web/iOS/Android correctos; consulta npm sin avisos conocidos. CI de ambas fuentes correcta. Export web-only c63325e3 se verifica y despliega; el web diferente de --platform all se registra aparte y no se sustituye. No hay binario firmado ni prueba física.

Staging dpl_7KXWuSpNMkaD3J2RhpP5XvcRtTjs READY/protegida, fuente 5f208d8. HTTPS: cuatro idiomas, 127 recetas y 19 recursos/URLs. Nuevos controles en la preview: 16 recorridos y ocho casos de Inicio WebKit 375/430 correctos, sin fallos/reintentos. Enlace privado renovado solo tras caducar el anterior, hasta **17/11/2026 20:36:40 UTC**; token fuera del repo.

[Entrega](MAESTRO/BLOQUE05_DOS_ENTRADAS_Y_PRESUPUESTO.md) · [verificación](../design/purchase-journey/reports/verification.json). B05.1 PROBADO_AUTOMATICAMENTE y listo para revisión del propietario; aceptación física/visual no supuesta. Coste pendiente, cinco comidas y 1–12 personas; no feeds o ranking de PVP. B04 originales, B03 excepciones y 01.1 independencia mantienen sus pendientes. No se abre B06, fusiona main o promueve producción. Cierre documental sin cambios de aplicación; siguiente paso: revisión en iPhone de las dos entradas.


## 16/11/2026 · B05.2, preparación del motor de comidas variables

Continuación del Bloque 05 maestro, sin empezar el producto de cero ni abrir B06. [PR #27](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/27), fuente `280a6e63ce3c56015a7f8b92cff8136bbece2a32`, prepara candidatos N efímeros con filtros conservados y forma incompatible con `menus.v1`. La interfaz y el menú guardado continúan en cinco platos; N no tiene aún un rango de producto aprobado. Corrige arrays incompletos/heredados en el validador anterior sin cambiar menús válidos.

Estado: **MOTOR PREPARADO, PROBADO_AUTOMATICAMENTE Y STAGING VERIFICADA**. 1.549 unitarias (468 nuevas, incluidas 381 combinaciones N/personas), 51 Python, tipos, catálogo público, npm sin avisos conocidos y Expo correctos. Local: 60 recorridos/Inicio y 24 regresiones de menús correctos. Export web/iOS/Android correctos, sin acreditar distribución o ejecución nativa. CI push 43962984173/PR 43963055777 correctas.

Nueva staging protegida `dpl_F1YBWLx6NgkjCTkScKRkqmcTF1Ty`: cuatro idiomas/127 recetas/19 recursos por HTTPS, 16 recorridos + ocho controles de Inicio publicados correctos. Enlace privado hasta 17/11/2026 21:46:49 UTC; sin token en Git. 101 entradas vinculadas por hash y 49 archivos protegidos intactos. Main y alias de producción conservados. [Informe](MAESTRO/BLOQUE05_2_MOTOR_COMIDAS_VARIABLES.md) · [evidencia](../design/meal-plan-draft/reports/verification.json).

Se conservan los primeros intentos: dos tiempos límite al agrupar toda la matriz, resueltos al parametrizar sin quitar aserciones; cuatro errores Python con el decodificador general incorrecto, resueltos al usar el entorno aislado aprobado. No se atribuyen estos resultados a la fuente B05.1 ni se proclama seguridad absoluta.

Siguiente acción: probar ambas entradas actuales en iPhone y concretar la activación de N antes de alterar presentación o persistencia. Aceptación humana, categorías no auditadas, fotos originales B04, excepciones B03, B02 físico e independencia externa 01.1 pendientes. Sin dependencias, migraciones, backend, IA, pagos, merge o promoción añadidos. El cierre documental conserva el código probado.


## 19/11/2026 · Recepción V3 segura y propuesta de base común

El propietario autorizó incorporar las 150 recetas y retirar las ramas superadas. La rama `codex/recepcion-v3-segura-2026-11-18` reúne la app probada `04c3d0db5eab7e60667aa023806f8284ea4b0c06` y las fuentes de recepción `6c6cde44ae06ef48adf8040ec8b5446003bd87ba`, que tienen main `e21d7213822bdb02080cff8943abbc28e666adf4` como ancestro. La fusión local no presenta conflictos. La herramienta no activa pantallas, recetas ni fotos en la app.

Un motor offline central sustituye cuatro validadores divergentes. Corrige la lectura JPEG y refuerza los controles de NUL, rutas, enlaces simbólicos, FIFO, expansión y entradas ZIP, contenido inválido y publicación incompleta de staging. Procesa las imágenes una a una y admite fotos sueltas verificadas contra el paquete de datos de su perfil. La auditoría parcial informa de 150 recetas, 750 fichas, 12 fotos verificadas y 138 faltantes, con código 2. Con esta entrega incompleta, preparar staging termina con código 1 y no crea el destino. La aprobación de las 150 sigue vigente; queda completar y comprobar técnicamente la recepción e integración.

Verificación local: 1.549 unitarias, 110 Python —59 nuevas—, tipos, importador, npm sin avisos conocidos y compatibilidad Expo correctos. Se aplicó el parche Expo 58.0.26, dentro del SDK 58 y sin ejecutar scripts de instalación: 99 de los 101 inputs de app permanecen idénticos; cambian únicamente `package.json` y su lockfile. El JavaScript del export web independiente conserva el SHA-256 `e94ac54f48b69527c065c362712b5cb03824356565a2046711260508c4a6f592` y sus 5.196.171 bytes. Se generaron exports web/iOS/Android; el web del export conjunto difiere y queda identificado por separado. Pasan los 60 casos locales de recorridos e Inicio y los 24 de menús, sin omisiones, fallos ni intermitencias. La publicación del commit, CI y staging nuevos están pendientes de registrar. Estos resultados no acreditan aceptación humana ni ejecución nativa.

Se verificó y restauró un bundle de 111.641.061 bytes, SHA-256 `7e551562beadb6fe75f44e33f20c5bb7fbf39cce3f9dcc155544bf4671d550a3`, con los 26 extremos de rama y `git fsck` correctos. La etiqueta GitHub `respaldo/ramas-2026-11-18` apunta al commit `76cc65eb80a92a73053cb4159d08062ca73e3900`, cuyos 24 padres distintos conservan los 26 extremos de la captura. Se propone retirar 20 ramas superadas y una duplicada tras aceptar la consolidación; ninguna ha sido eliminada. Se mantienen main, la recepción V3 y tres ramas con trabajo único. La fusión en main requiere autorización explícita según la política vigente.

[Alcance y pruebas](MAESTRO/CONSOLIDACION_V3_Y_RECEPCION_SEGURA_2026-11-18.md) · [Evidencia local](../design/v3-intake/reports/local-preparation.json). La app conserva 127 recetas, cinco comidas visibles, interfaz en cuatro idiomas y sus siete documentos locales. Las 138 fotos pendientes, la interfaz completa en BG, la activación de N y la verificación de precios, SKU y trazas mantienen entregas separadas. Esta entrega no añade bases de datos, autenticación, servicios, facturación ni cambios en producción.

## 19/11/2026 · Cierre publicado de recepción V3 y consolidación

Fuente `d0c71a7c2dabac1e5bd2f25e8ad5a70fd829d9dd`, árbol `72a62611f1099fe05e1183a5927368d1b0794b79`, PR #29 contra main. CI push 44503332195/PR 44503457652 correctas. Staging `dpl_9GyW8ij3xX4dgZtw7Q3F1jwH2v1K`, READY/protegida: cuatro idiomas/127 recetas/19 recursos HTTPS, 16 recorridos y ocho controles de Inicio WebKit 375/430 correctos. Los 101 hashes de inputs finales coinciden con la fuente. El cierre documental conserva el código comprobado. Acceso temporal hasta 20/11/2026 10:13:38 UTC, sin token en Git. Main y producción conservados. Respaldo de 26 extremos verificado; 21 retiradas preparadas, cero ramas eliminadas. Siguiente paso: revisión y autorización explícita para fusionar el PR; la limpieza ya autorizada queda tras su aceptación y cotejo remoto. Las 138 fotos y la activación de las 150 siguen pendientes; no se abre otro bloque. [Informe](MAESTRO/CONSOLIDACION_V3_Y_RECEPCION_SEGURA_2026-11-18.md) · [evidencia final](../design/v3-intake/reports/verification.json).

## 19/11/2026 · Integración autorizada en main y limpieza ejecutada

El propietario autorizó expresamente fusionar el PR #29. GitHub confirmó el merge `65d95466ed767346d2be99c3d8d6556be326684a` el 19/11/2026 a las 12:24:36 UTC, con árbol `54c403d41ec1cfb2cbbb9cd526ac173268fc1d89` idéntico al de la candidata `761275f`. CI de main 44523616187 correcta. Se ejecutó la limpieza previamente autorizada: 21 ramas superadas o duplicadas retiradas con transacción atómica y SHA esperado por referencia; lectura posterior correcta. Quedan seis ramas: main, recepción de fotos V3, candidata V3 y tres con trabajo único. La etiqueta de respaldo `respaldo/ramas-2026-11-18` y las 26 puntas originales se conservan. Sin borrar archivos de la app ni fuentes. Este cierre documental registra la misma operación sin cambiar el código integrado. Producción y protección sin cambios; la preview existente conserva su fuente y pruebas anteriores, sin nuevo despliegue. App 127 recetas; fuente 150/750, 12 fotos verificadas y 138 pendientes. Próximo paso: completar la recepción y comprobar su integración técnica; no se abre otro bloque automáticamente. [Evidencia de integración](../design/v3-intake/reports/main-integration.json).

## 20/11/2026 · Recepción completa e inicio de integración de 150 recetas y fotos

El propietario pidió iniciar la integración conservando todo el trabajo y cuidando la seguridad. La nueva fuente main `69582c2010222769db8cf646b745aea544684e42`, publicada después de la recepción parcial, contiene 150 JPEG y el ZIP del perfil app10mb. Verificación del 20/11: COMPLETE_VERIFIED, salida 0, 150 recetas, 750 fichas en cinco idiomas y 150 fotos, cero faltantes; hashes, blob Git, contenedor y decodificación completa con Pillow 13 fijado correctos. Los 96.304.512 bytes de JPEG y los doce PNG anteriores se conservan. La rama `codex/integrar-recetas-fotos150-2026-11-20` prepara 150 verificadas más siete anteriores, 157 IDs únicos previstos, sin duplicar las 120 existentes; 300 derivados locales previstos, miniaturas de 192 px y detalles de 960 px, con carga progresiva y estados localizados. Estado EN_CURSO: resultados finales de proyección, conservación, imágenes, pruebas, exportaciones, CI, auditoría conjunta y preview propia pendientes. La UI sigue en cuatro idiomas y BG en la fuente; contratos guardados, logo, Manrope y límites comerciales se conservan. La autorización de catálogo/fotos y preview comprobada sigue vigente. La aceptación del nuevo PR se presenta al terminar; no es otra autorización del PR #29 ni apertura automática de otro bloque. [Alcance y criterios](MAESTRO/INTEGRACION_150_RECETAS_Y_FOTOS_2026-11-20.md).

## 21/11/2026 · Integración de 150 recetas y fotos comprobada y publicada en staging

Fuente `80ab9e14185e3f50758339bd787c3f9b50113bc9`, [PR #30](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/30), CI push [44893148932](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/actions/runs/44893148932) / pull_request [44893221491](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/actions/runs/44893221491) correcta. Staging `dpl_4infJZdipQwLz3fGcdx7NFD2esfc`, READY y protegida: cuatro idiomas, 157 recetas y 319 recursos por HTTPS; 24 casos de fotografías, 16 recorridos y ocho controles de Inicio publicados correctos, sin fallos, omisiones o intermitencias. Tipos, 1.672 unitarias y 135 Python correctos; reproducción de catálogo y 300 derivados correcta. Local: 64 casos de fotografías —1.200 comprobaciones de miniatura/detalle—, 60 de recorrido/Inicio y 24 de menús anteriores correctos. Los dos intentos iniciales corrigieron exclusivamente un oráculo de traducción y una espera de guardado; se conservan sus evidencias, sin cambios de aplicación ni retirada de controles. 407 inputs vinculados a la fuente, 29 archivos protegidos y 286 referencias originales conservados; siete recetas anteriores y 120 proyecciones previas idénticas. Los originales permanecen intactos; 300 derivados JPEG suman 21.204.828 bytes. Acceso temporal por conversación hasta **22/11/2026 10:29:01 UTC**, sin token en Git ni informes públicos. La candidata ofrece 157 IDs únicos, 150 V3 y siete anteriores; originales, contratos guardados, logo y Manrope conservados. UI es/en/de/fr, BG en fuente y EUR sin cambios. Los exports de tres plataformas son correctos; la prueba usa el web independiente 9a0c y no el web distinto del export conjunto. La auditoría conjunta de catálogo y fotografías está registrada; los fallos iniciales de oráculos y sincronización se mantienen como intentos anteriores. Main y producción no se alteran. Pendientes: aceptación visual del propietario, prueba física/nativa detallada y autorización explícita para fusionar este PR concreto en main. No se vuelve a pedir permiso para las 150 recetas, sus fotos o esta preview comprobada, ni se abre automáticamente otro bloque. [Informe](MAESTRO/INTEGRACION_150_RECETAS_Y_FOTOS_2026-11-20.md) · [verificación](../design/recipe-integration150/reports/verification.json).


## 21/11/2026 · PR #30 fusionado y auditoría de pendientes 00–14

El propietario autorizó «Si fusiona y verifica lo que queda para que tu trabajo sea completo». PR #30 fusionado a las 20:41:20 UTC en `1504afd8538a3e38a546d41048b45be6d6cac3bf`, padres `69582c2` y `2624401`; árbol `f67af55e36cdb482f5734db69d5346bbf37405f8`, idéntico al de la candidata. [CI de main](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/actions/runs/44947600998) correcta. Los 407 inputs probados, 29 archivos protegidos y originales se vuelven a contrastar. Staging sigue READY, fuente 80ab9e1, protección y producción conservadas; sin nuevo despliegue por este cierre documental.

La integración técnica queda cerrada: 150 recetas V3/750 fichas y 150 fotos, más siete recetas anteriores =157 IDs; 300 derivados conservando originales y 120 proyecciones previas. [Auditoría por bloques y entregas propuestas](MAESTRO/AUDITORIA_PENDIENTES_TRAS_PR30_2026-11-21.md) · [registro de main](../design/recipe-integration150/reports/main-integration.json). No se declara terminada toda la app. Pendientes: categorías/preferencias dietéticas V3 respaldadas, N visible/persistente, CP/radios/centros, tubería de precios autorizada y cesta, BG UI, IA, hogares, dispositivo y piloto. Próxima pareja propuesta: B05.3/B05.4 y auditoría conjunta; no se implementa durante esta revisión. Fuentes oficiales, aceptación visual/física y respaldo privado independiente conservan sus dependencias. Se corrigen los estados operativos antiguos preservando historiales y evidencias por SHA. Sin eliminación, producción, servicios, pagos ni cambios de app.

Escaneo de esta auditoría: Gitleaks oficial 8.30.1, snapshot de 2.009 archivos seguidos de main1504afd. Salida original 1 por 17 alertas generic-api-key, todas clasificadas como identificadores locales de persistencia; cero secretos confirmados y cero alertas sin resolver. Sin excepciones nuevas, valores publicados, cambios de app o dependencias. No cubre historial, privados ignorados ni interiores de comprimidos. [Evidencia y límites](../design/recipe-integration150/reports/main-integration.json).


## 21/11/2026 · B05.3: filtros seguros y expediente editorial de150

El propietario pidió elegir y empezar el siguiente trabajo. Se continúa B05 sobre base daa3f09, rama codex/b05-3-revision-culinaria-2026-11-21, sin reconstruir. La auditoría confirma categorías históricas insuficientes (50principal, incluidos postres;100sin categoría) y ausencia de aprobación dietética estructurada V3. No se infieren nuevas etiquetas. Se corrige la herencia de clasificación por ID: la revisión estática de las siete anteriores fija ingredientes medidos/no medidos, notas, pasos y avisos; cambios invalidan la decisión. No cambia el catálogo, cantidades, UI, traducciones, fotos, dependencias ni siete claves.

Se entrega a ChatGPT/producto plantilla150 y15lotes10 con contexto íntegro y huellas;300decisiones pending/null. Generador/validador estricto sin autoactivación y reproducción añadida a CI. Local: tipos correctos,1.708unitarias/155Python/24navegador correctos; exportes web/iOS/Android correctos y npm0avisos conocidos/Expo compatible. Los dos arranques iniciales de navegador (selección vacía y bienvenida no preparada) quedan conservados; solo se corrigió configuración, sin retirar aserciones. Publicación, CI y staging propias todavía pendientes en este checkpoint. B05.3 editorial sigue abierto; N visible/persistente se mantiene en B05.4, con consulta de rango pendiente y auditoría tras la pareja. [Informe y límites](MAESTRO/BLOQUE05_3_SEGURIDAD_Y_REVISION_CULINARIA.md).


## 24/11/2026 · B05.3 recuperado, publicado y comprobado en staging

Retomada la entrega del 21/11 por orden de continuar:29 archivos,408 entradas,2.034 archivos de snapshot y cuatro artefactos idénticos por hash, sin pérdida ni cambios remotos concurrentes. Fuente `e3a50e4103cd5003977426583856838391565dac`, [PR #31](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/31). CI push 45414553229 y PR 45414689681 correctas; consulta de dependencias del 24/11 con0 avisos conocidos y Expo compatible. Staging `dpl_FdKAbUQtqPP6mhaKRk4jADGbLyDe`, READY/protegida: cuatro idiomas y319 recursos porHTTPS;16 recorridos y8 controles de Inicio WebKit375/430 correctos, sin fallos/omisiones/intermitencias. Las1.708 unitarias/155 Python/24 casos de navegador locales conservan fecha21/11 y procedencia, no se declaran recién ejecutadas por esta recuperación.

La corrección y el paquete de 15 lotes/150 IDs están entregados;300 decisiones dietéticas/categorías siguen pendientes de ChatGPT/producto. No hay nuevas clasificaciones V3 activadas, cambio visual o migración. Escaneo preservado y ligado al commit:17 falsos positivos de persistencia,0 secretos confirmados o sin clasificar, salida original1; no cubre historial/ignorados/comprimidos. Acceso temporal por conversación hasta 25/11/2026 13:33:47 UTC, sin credencial en Git. Main, producción y protección conservados; cierre posterior documental con 408 entradas intactos. B05.4 mantiene rango, presentación y persistencia por concretar y auditoría al completar la pareja; no se abre B06. [Informe](MAESTRO/BLOQUE05_3_SEGURIDAD_Y_REVISION_CULINARIA.md) · [evidencia](../design/culinary-review/reports/verification.json).


## 25/11/2026 · B05.4 y auditoría de pareja · comprobación local

B05.4: construcción local terminada, publicación pendiente. N=1–14 (propuesta inicial de preview) y personas=1–12 en Menús y presupuesto, sin truncar ni migrar el V1 anterior. V2 discriminado comparte la misma clave y siete documentos; N5 inicial conserva el guardado directo anterior, variables/reemplazos requieren confirmar. Tipos,1853 unitarias,155 Python,36 nuevos casos y24 regresiones finales correctos. Auditoría independiente30 negativos y conservación2035 archivos sin ausentes; la pareja B05.3/B05.4 queda documentada antes de publicar. No se activan las300 decisiones editoriales pendientes ni B06. [Informe](MAESTRO/BLOQUE05_4_MENUS_VARIABLES.md).


## 25/11/2026 · Cierre B05.4 y auditoría conjunta comprobados

Fuente `97d3168` / PR #32 apilada sobre PR #31, CI push 45718435874 y PR 45718485285 correctas. Staging dpl_ETiXZZPa4wayg47aKF3XajzpVS7V protegida y READY: HTTPS de cuatro idiomas y 319 recursos y 24 casos nuevos WebKit 375/430 correctos. Misma fuente 411 inputs y web `003344…`; 1.853 unitarias, 155 Python y 36 + 24 casos locales. Escaneo: 2.045 archivos: 17 falsos positivos de almacenamiento, cero secretos confirmados y cero sin clasificar, salida 1 conservada; sin historial/ignorados/interiores comprimidos. Recuperación independiente sin pérdida. Acceso temporal solo por conversación hasta 26/11/2026 22:27:14 UTC. Cierre documental mantiene el código; main, producción y protección conservados, sin fusionar PR #31 ni PR #32. Rango 1–14 propuesta de preview; 300 decisiones editoriales, aceptación visual/física, distribución nativa y precios siguen abiertos. No activar B06 automáticamente. [Informe](MAESTRO/BLOQUE05_4_MENUS_VARIABLES.md) · [auditoría de pareja](MAESTRO/AUDITORIA_PAREJA_B05_3_B05_4_2026-11-25.md) · [evidencia](../design/variable-meals/reports/verification.json).


## 26/11/2026 · B06.1, registro geográfico parcial y comprobaciones locales

B06.1 geográfico: registro parcial y consulta integrada de seis fichas oficiales, cuatro formatos, cinco puntos publicados y CP38436 pendiente sin coordenadas activas. ALDI/Mercadona sin fichas comprobadas en este lote, sin inferir que no tengan tiendas. Tipos, 1.975 unitarias, 24 nuevos casos y 16 regresiones pasan; exportes correctos. Se conservan siete documentos, menús V1/V2 y 157 recetas/fotos. Fuente, fecha, canal y precios NO_VERIFICADA visibles en cuatro UI. GitHub/CI/staging/escaneo pendientes en este checkpoint. [Informe](MAESTRO/BLOQUE06_1_REGISTRO_ESTABLECIMIENTOS.md).


## 26/11/2026 · B06.1, lote parcial publicado y comprobado

Fuente `d5df082`, PR #33 apilada sobre #32; CI push 45788870538 y PR 45789026496 correctas. Staging `dpl_DUhvSabd6ecAaNPL6FNyDRjr7d6z`, READY/protegida: cuatro idiomas/319 recursos HTTPS y 16 casos nuevos WebKit correctos. Mismos 415 inputs y web `bce96b…`, 1.975 unitarias y 24 + 16 casos locales. Escaneo del commit: 2.058 archivos, 17 falsos positivos de almacenamiento, cero secretos confirmados/sin clasificar, salida original1 conservada; sin historial, ignorados o interiores de comprimidos. Recuperación por hashes y upload por SHA antes de crear una sola staging. Acceso temporal fuera de Git hasta 27/11/2026 09:16:05 UTC. Main, producción, protección y código probado conservados; cierre solo documental, sin fusionar PR #31/#32/#33. Cobertura parcial, CP38436, fuentes adicionales, 300 decisiones editoriales y aceptación física/visual siguen pendientes. B06.2 y auditoría de pareja después del cierre, sin activación automática. [Informe](MAESTRO/BLOQUE06_1_REGISTRO_ESTABLECIMIENTOS.md) · [evidencia](../design/store-locations/reports/verification.json).


## 26/11/2026 · B06.2 construido, auditoría de pareja y publicación en curso

Integración aditiva sobre B06.1: 209 referencias aproximadas, CP/localidad explícita, radios5/10/20 y enteros1–100, GPS voluntario de primer plano y sesión en memoria. Sin nueva persistencia o precios. Unitarias2.358 y Python178 correctas; exportaciones web/iOS/Android preparadas, sin firma nativa. La fuente V3/fotos y siete documentos conservan sus contratos. La pareja B06.1/B06.2 sigue en cierre de navegador, seguridad, CI y staging; no se marca publicada ni comienza B07. [Detalle](MAESTRO/BLOQUE06_2_CP_Y_DISTANCIAS.md) · [auditoría](MAESTRO/AUDITORIA_B06_1_B06_2.md).


## 26/11/2026 · B06.2 publicado y auditoría técnica B06.1/B06.2 cerrada

Fuente `37a5979`, PR #34 sobre #33; CI 45910494891/45910501746 correctas. 2.358 unitarias, 178 Python, 122 casos locales y 32 WebKit remotos correctos; cuatro idiomas/319 recursos HTTPS, mismos 428 inputs. SDK 58.1.0/Location 58.0.23, override fingerprint 0.22.0/minimatch 11.0.8; audit 0 y compatibilidad online correcta. Gitleaks 2.092 archivos: 17 falsos positivos anteriores, 0 confirmados/sin clasificar; conserva salida 1 y deltas 0, sin excepciones. Staging protegida dpl_AV1SFUdvc8Qz6rzFQzeW7G48rC1q, 313 archivos web, acceso fuera de Git hasta 27/11/2026 22:49:28 UTC. Directorio parcial: 209 referencias/6 fichas/5 puntos + 1 pendiente; sin precios/rutas/stock. Conserva fuentes/fotos/7 documentos, main, producción, historia y PR anteriores. Aceptación física/visual, release nativo, cobertura y 300 decisiones editoriales pendientes. No empieza B07. [Informe](MAESTRO/BLOQUE06_2_CP_Y_DISTANCIAS.md) · [evidencia](../design/store-geography/reports/verification.json).


## 27/11/2026 · B08.1, motor aislado de cesta comprobado localmente

Tras B06.2 se prepara el cálculo puro permitido por el plan maestro, conservando B07 bloqueado para PVP actual sin derechos/datos. Una presentación por producto, envases enteros, desembolso/consumo/sobrante separados y cobertura con importes desconocidos en null. Sin ranking, mezclas de envase, UI, red, backend o persistencia. 2.484 unitarias (126 nuevas) y TypeScript correctos; npm audit 0 y Expo compatible, sin cambios de dependencias. JS, HTML y 308 recursos coinciden byte a byte con B06.2; 428 inputs anteriores conservados, sin nuevas pruebas físicas/nativas. GitHub/CI/staging pendientes en este checkpoint; B08.2 no iniciado. [Informe](MAESTRO/BLOQUE08_1_MOTOR_CESTA.md).


## 27/11/2026 · B08.1 preparado y publicación de control comprobada

Fuente `ee03a4b`, PR #35 sobre #34; CI push 45965905190/PR 45965969192 correcta. 2.484 unitarias con 126 nuevas; tipos y revisión independiente correctos. Web idéntico a B06.2: JS/HTML/308 recursos y 428 inputs antiguos conservados; 431 incluyendo módulos nuevos no conectados a UI. Staging dpl_Eb9TR4aV6Jki5hxiUf2cZYjrdpPb READY/protegida: cuatro idiomas/319 recursos HTTPS correctos. No nuevas matrices de UI/nativo ni aprobación física inferida. Npm audit 0; Gitleaks 2.103 archivos, 17 falsos positivos anteriores, 0 confirmados/sin clasificar, salida 1 conservada y sin excepciones. Acceso fuera de Git hasta 28/11/2026 07:32:27 UTC. No se conectan feeds/precios/UI/storage/backend ni se fusionan main/PR anteriores; una presentación por línea, sin optimización mixta o ranking. B07, integración futura y aceptación humana pendientes; auditoría completa al terminar la pareja B08.1/B08.2; B08.2 no empieza automáticamente. [Informe](MAESTRO/BLOQUE08_1_MOTOR_CESTA.md) · [evidencia](../design/basket-engine/reports/verification.json).


### 27/11/2026 · B08.2 · comprobación local y auditoría de pareja

B08.2 integra el motor B08.1 en una revisión manual efímera dentro de Mis precios; 2.574 unitarias, 178 Python y 52 casos locales correctos. Exports web/iOS/Android y conservación de siete documentos/308 recursos comprobados. Publicación GitHub/CI y staging pendiente de cierre; auditoría de pareja local completada, cierre HTTPS después. No se inicia otro bloque.


### 27/11/2026 · B08.2 · publicación comprobada y auditoría conjunta

Cierre de pareja B08.1/B08.2: **B08.2 publicado y auditado · 27/11/2026:** cesta manual disponible en Ahorro → Mis precios → Revisar cesta manual. Envases enteros, consumo/sobrante, cobertura y costes desconocidos; precios siempre no verificados. [PR #36](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/36), fuente `0af2637`, CI correcta. 2.574 unitarias, 178 Python y 52 casos locales; staging protegida: cuatro idiomas/319 recursos HTTPS y ocho casos nuevos WebKit correctos. Conserva siete documentos, 428 inputs anteriores y 308 recursos. Acceso temporal por conversación hasta **2026-11-28 13:59:52 UTC**. B07, ranking/reparto y aceptación estética/física siguen pendientes. No se fusiona main.


### 27/11/2026 · B08.3 · comprobación local

**B08.3 comprobado localmente · 27/11/2026:** comparación temporal de dos cestas manuales, con confirmaciones cruzadas nuevas y gastos/mínimos visibles. Solo muestra diferencia entre dos cestas completas y calificadas; no favorece una parcial. 2.653 unitarias / 49 archivos, tipos, exports web/iOS/Android y 72 casos locales (36 nuevos + 36 regresiones B08.2) correctos. Conserva siete documentos, 431 inputs previos y 308 recursos. Fuente publicada en PR #37 con CI de push/PR correcta; staging pendiente de cierre; precios oficiales, reparto, aceptación estética/física y auditoría de pareja posterior a B08.4 siguen pendientes. No se inicia B08.4 automáticamente.


### 01/12/2026 · B08.3 · recuperación y publicación comprobada

**B08.3 publicado y comprobado · 01/12/2026:** permite comparar dos cestas manuales de establecimientos declarados distintos, con nueva revisión de equivalencia y gastos/mínimos visibles. La diferencia solo aparece si ambas están completas y calificadas. [PR #37](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/37), borrador sobre #36: aplicación `d8c7b59`, receta de publicación y seguridad `ff0b121`, ambas CI correctas. El 27/11 pasaron 2.653 unitarias y 72 casos locales; el 01/12, 2.711 unitarias (58 nuevas del ensamblador), tipos y CI con 178 Python. Staging protegida comprobada el 01/12 en cuatro idiomas, 319 recursos HTTPS y ocho casos WebKit. Se corrige cross-spawn 7.0.6 → 7.1.2 solo en el lockfile; 437 de 438 inputs originales y los 313 archivos públicos conservan sus bytes. Siete documentos, 157 recetas y fotos V3 preservados. Acceso temporal por conversación hasta **2026-12-02 14:35:42 UTC**. Main y producción conservados; precios oficiales, compra repartida y aceptación estética/física siguen pendientes. B08.4 no iniciado; auditoría de pareja después de B08.4. [Informe](MAESTRO/BLOQUE08_3_COMPARACION_MANUAL.md).


### 01/12/2026 · Prioridad de fidelidad visual · comprobación en curso

La observación del propietario sobre la distancia respecto a la maqueta detiene el avance funcional automático. Se corrigen Inicio y Mi compra sobre `4995d07`: orden canónico, controles secundarios después del contenido principal, lista visible antes de gestión y presupuesto detallado. Sin nueva arquitectura, servicios o datos iniciales. Tipos, export web y 2.711 unitarias/50 archivos correctos; matriz final de cuatro idiomas, CI y staging pendientes en este checkpoint. Se conserva el resto del trabajo y B08.4 no se inicia. [Informe](MAESTRO/CORRECCION_VISUAL_INICIO_COMPRA_2026-12-01.md).


### 01/12/2026 · Corrección visual · comprobación local cerrada

24 casos finales correctos: orden canónico de Inicio y productos primero en Mi compra; cuatro idiomas, Chromium y WebKit 375/430. Descripciones accesibles, objetivos de 44 puntos y siete documentos comprobados. Tipos, export web y 2.711 unitarias correctos; dependencias sin avisos conocidos y delta sin secretos detectados. Los intentos anteriores que coincidieron con una reconstrucción conservan su fallo y evidencia; la pasada final usa exportación fija. CI y staging de esta fuente siguen pendientes; no equivale a aprobación estética ni prueba física. [Informe](MAESTRO/CORRECCION_VISUAL_INICIO_COMPRA_2026-12-01.md).


### 01/12/2026 · Corrección visual · parche de herramientas

CI inicial 5704e01 falló en auditoría npm por avisos de Terser y ws; tipos y unitarias pasaron. Lockfile actualizado con parches compatibles, sin cambiar package.json ni app. Instalación sin scripts y npm sin avisos conocidos; export fresco con los 311 archivos idénticos a la versión que pasó los 24 casos finales. No se publica hasta comprobar CI del parche y HTTPS. [Detalle y límites](MAESTRO/CORRECCION_VISUAL_INICIO_COMPRA_2026-12-01.md).


### 01/12/2026 · Corrección visual · publicación comprobada

Fuente `67a816b` y ambas CI correctas; PR #38 sobre #37, sin fusionar. Staging READY: 24 casos finales en cuatro idiomas, 319 recursos HTTPS y cinco auxiliares 404. Los 438 inputs de la fuente permanecen intactos; 434 de 438 respecto a B08.3. Siete documentos, marca y recetas conservados. Parche compatible de Terser/ws sin avisos npm conocidos. El puente privado Node/TLS/CA valida bytes remotos; no ensaya TLS/Brotli nativos del navegador. Se conservan el intento directo por CA y la pasada 23/24 por loader superior a cinco segundos; final 24/24 con timeout HTTP de 25 segundos. Acceso hasta 02/12/2026 21:18:18 UTC, sin token en Git. Main/producción conservados; aceptación estética de las restantes vistas y pruebas físicas pendientes. No se inicia B08.4. [Informe y evidencia](MAESTRO/CORRECCION_VISUAL_INICIO_COMPRA_2026-12-01.md).


### 02/12/2026 · Menús/Ahorro y auditoría de la pareja visual

Sobre 6a79b73 se corrigen las vistas 04/05 existentes: plan y todos sus platos antes de configuradores; Ahorro compacto con datos honestos. Dos TSX modificados, 436/438 inputs conservados; 432/438 en la pareja completa. Sin servicios, nuevas escrituras ni dependencias. Se preservan las 16 referencias, datos, fotos, logo y Manrope. Compilación y tipos pasan; la matriz de navegador, CI y staging siguen en verificación. No se inicia B08.4. [Informe y alcance de auditoría](MAESTRO/CORRECCION_VISUAL_MENUS_AHORRO_2026-12-02.md).


### 02/12/2026 · Menús/Ahorro · matriz local comprobada

60 casos visuales de las cuatro pantallas y 60 recorridos de compra pasan en cuatro idiomas/Chromium/WebKit375/430; tipos y export estable pasan. Se conservan 308 recursos. La primera espera del nuevo test de guardado leía antes del commit durable: se corrigió el oráculo, sin modificar la app, y se conserva el intento. Privacidad, CI y staging pendientes. Sin nuevas funciones, servicios o escrituras; B08.4 no iniciado. [Evidencia](../design/visual-secondary/reports/local-preparation.json).


### 02/12/2026 · Menús/Ahorro · publicación y auditoría de pareja cerradas

Fuente `7024391`, PR #39 sobre #38 y ambas CI correctas. 160 casos locales y 60 publicados pasan en cuatro idiomas, Chromium y WebKit375/430; 319 recursos HTTPS y cinco auxiliares 404. 438 inputs de fuente intactos; 436/438 iguales a la entrega anterior y 432/438 en la pareja. Se preservan datos, fotos, originales, marca, siete documentos y fences históricos. Escaneo completo: 17 avisos conocidos por nombres locales, cero hallazgos sin resolver; delta sin avisos. Auditoría independiente sin bloqueantes de producto. Verificación Node/TLS explícita; nativo, resto de vistas y aceptación estética pendientes. Alias personal actualizado automáticamente por la plataforma; dominio principal continúa en producción histórica, sin promoción o asignación manual solicitada. Acceso hasta 03/12/2026 09:02:30 UTC solo en conversación. B08.4 no iniciado. [Informe final](MAESTRO/CORRECCION_VISUAL_MENUS_AHORRO_2026-12-02.md).


### 02/12/2026 · Receta y Perfil · comprobación en curso

Entrega acotada sobre 6eafc44: raciones e ingredientes antes de foto completa; cinco accesos principales de Perfil y preferencias conservadas. Sin cambios de datos, callbacks, servicios o dependencias. Se muestran notas legacy ya existentes/traducidas antes excluidas por ID. RecipePhoto y FlowPage intactos. Export/tipos pasan, 308 recursos preservados; matriz 96 y regresiones en ejecución. CI y staging pendientes; B08.4 no iniciado. [Informe](MAESTRO/CORRECCION_VISUAL_RECETA_PERFIL_2026-12-02.md).


### 02/12/2026 · Receta/Perfil · validación local consolidada

196 casos locales lógicos: matriz visual 96 (60 regresiones sin cambios + 36 nuevas repetidas), recorrido 60 y privacidad 40. La primera corrida 95/96 conserva el fallo del detector: espacio colapsado de WebKit, sin glifos recortados. Se corrige solo el test con el mismo límite de 1 px, sin cambiar la UI. Los 438 inputs y 308 recursos siguen iguales al build; tipos correctos. CI y staging finales pendientes. [Trazabilidad](../design/visual-recipe-profile/reports/local-preparation.json).


## 02/12/2026 · Continuación PR #40 conforme a REV3

Se mantiene exclusivamente receta/Perfil en la rama existente, sin fusión, producción ni B08.4. CI del checkpoint ccc67bf exige Expo58.1.1 y expo-location58.0.24; se aplican esos dos parches directos dentro de SDK58 con su lock npm revisado. Metro0.88.1 es requisito transitivo del proveedor, por lo que la reutilización de las 196 pruebas locales dependerá de comparar el export. Instalación limpia/compatibilidad/tipos/unitarias/audit/build/CI y publicación verificada siguen como controles obligatorios. Se completarán solo las dos capturas de Inicio móviles emuladas que faltan. La auditoría completa anterior conserva fecha y alcance. [REV3](MAESTRO/fuentes/JJ_PLAN_CODEX_2026-12-02_REV3.md).


## 02/12/2026 · Cierre técnico PR #40 conforme a REV3

Fuente `c1a2a2dce827d326161794a144668a1f1008f498` en GitHub y ambas CI correctas. Parche mínimo directo Expo 58.1.1/location 58.0.24 con Metro 0.88.1 transitivo revisado; tipos, 2.711 unitarias, 178 Python, consulta npm sin avisos y export correctos. Bundle cambiado: 196 casos ejecutados sobre esta fuente (96 visuales/60 recorridos/40 privacidad),sin transferir los PASS del checkpoint anterior. Staging `dpl_AvfJMhkHPE2sJxZUBjiu4KSMPHRf` READY, 36 casos publicados/84 capturas, 4 idiomas/319 recursos y 5 auxiliares 404; configuración/protección y producción canónica preservadas,alias personal de staging asignado automáticamente. Acceso temporal por conversación hasta `2026-12-03T20:29:59Z`. Dos capturas Home 375×812 CSS/es/mismo SHA y fixture en emulación iPhone-WebKit/Android-Chromium PASS. Alcance visual/técnico acotado: recetas/fotos/7 documentos conservados, 434/438 inputs PR #39 idénticos. Cierre del delta sin auditoría general repetida. Main sin fusionar; aceptación estética/física/nativa separada y pendiente. B08.4 candidato posterior, sin iniciar. [Informe](MAESTRO/CORRECCION_VISUAL_RECETA_PERFIL_2026-12-02.md).


## 03/12/2026 · B08.4 y auditoría de pareja con B08.3

**B08.4 verificado en staging · 03/12/2026.** Reparto manual de una lista pendiente entre dos establecimientos del mismo CP, canal y fecha. Calcula envases enteros y muestra consumo, sobrantes, cobertura, gastos y mínimos por tienda. Con cobertura completa se presenta el subtotal de productos. [PR #41](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/41), fuente `5334810`. Pasan 2.732 unitarias, ambas CI, 12 pruebas nuevas de reparto, 36 comprobaciones de comparación y tres regresiones de una tienda. Staging en cuatro idiomas con 12 casos publicados, 319 recursos y cinco rutas auxiliares protegidas. Acceso temporal hasta `2026-12-04T20:43:21Z`. La aceptación en dispositivos físicos y la verificación comercial siguen pendientes. Los 308 recursos, siete documentos y locales ES/EN/DE/FR se comprobaron en esta entrega. De los 438 inputs de PR #40, 434 coinciden por hash. Hay cuatro modificados y tres nuevos. La seguridad combina el escaneo de este delta con los recibos anteriores validados por hash. [Informe](MAESTRO/BLOQUE08_4_COMPRA_REPARTIDA.md).


## 08/12/2026 · B05.3 lote 01 validado y publicado

**B05.3 · Lote 01 comprobado en staging · 08/12/2026.** Diez categorías visibles en Descubrir recetas y siete decisiones dietéticas activadas. Dos recetas se incorporan al filtro vegano y tres al vegetariano. Dos pertenecen al catálogo general y tres dietas siguen pendientes en el lote. Quedan 140 categorías y 143 decisiones dietéticas de V3 por revisar. [PR #42](https://github.com/jjcomprainteligente-ops/Jj-compra-inteligente-/pull/42), fuente `62874ce`. Pasan ambas CI, 12 casos web locales y 12 publicados en cuatro idiomas. Acceso temporal hasta `2026-12-09T18:53:25Z`. La selección dietética sigue ligada al contenido firmado de la receta y se invalidan coincidencias si cambian ingredientes, notas, pasos o advertencias. El adjunto íntegro se conserva fuera de Git y staging. El delta de fuente está escaneado, las 157 recetas y 308 recursos coinciden con la fuente anterior, y el ensayo de cancelación conserva los siete documentos locales. [Informe](MAESTRO/BLOQUE05_3_LOTE01_ACTIVACION.md).


## 10/12/2026 · B05.3 lote 02 en staging

La PR #42 reúne los lotes 01 y 02. La versión `efb012e` de staging incorpora las 20 decisiones revisadas de las recetas 11–20. Pasaron 12 pruebas de los filtros de menús en cuatro idiomas tanto en local como en staging. Quedan la aceptación en un iPhone físico y 130 categorías y 133 preferencias dietéticas por revisar en V3. [Informe](MAESTRO/BLOQUE05_3_LOTE02_ACTIVACION.md).
