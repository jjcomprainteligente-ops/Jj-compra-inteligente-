# B08.3 · Comparación de dos cestas manuales

**Publicado y comprobado · 01/12/2026.** Continúa B08.2 sobre la aplicación existente.
GitHub, CI de ambas fuentes y staging protegida comprobados. Las pruebas locales del 27/11 conservan su fecha; la recuperación de seguridad y publicación del 01/12 se distingue a continuación. La aceptación estética y física sigue pendiente.

## Entrega acotada

En Ahorro → Mis precios → Revisar cesta manual se prepara una primera opción y se retiene
temporalmente. Después se revisa una segunda. Ambas corresponden a la misma lista exacta,
con las mismas necesidades pendientes y el mismo día de Tenerife. Cada opción conserva
establecimiento declarado, formato, CP, canal, origen y fecha de los precios, gastos y mínimo.

El Bloque 08 maestro permite comparación manual sin feeds. Esta entrega compara únicamente
dos revisiones manuales del mismo canal; no activa fuentes comerciales, stock, checkout,
cuentas, compra repartida ni un ranking general de supermercados. CP diferentes son posibles:
cada establecimiento mantiene su ámbito declarado. No se certifican cercanía, servicio o transporte.

## Presentación y confirmaciones

Antes de implementar se presentaron dos ubicaciones de datos: tarjetas verticales y tabla
de dos columnas. Se eligieron tarjetas verticales para conservar la lectura en iPhone pequeño,
usando los componentes, tipografía Manrope y colores Verde Mercado Premium existentes.
No cambia el logotipo ni la navegación principal. La revisión estética humana sigue pendiente.

Se muestran juntas las dos observaciones de cada producto: marca, variante, calidad,
presentación, contenido, unidad, establecimiento, precio, fecha y fuente. Una confirmación
nueva por línea declara equivalencia entre tiendas para la misma necesidad; no se hereda
de las confirmaciones individuales. Los envases pueden tener tamaños distintos: el motor
calcula los envases enteros necesarios, coste proporcional y sobrante en cada opción.

Se exige además confirmar establecimientos distintos y observaciones independientes.
La UI bloquea el mismo destino declarado y la reutilización de un registro de observación
en ambas opciones. Ni los nombres, ni `product-N`, ni el identificador interno `manual-store`
acreditan una identidad comercial; no existen GTIN/SKU verificados en estos datos manuales.

## Importes y límites

Ambas solicitudes se validan y recalculan; nunca se confía en totales recibidos. Necesidades,
identificadores, cantidades y unidades deben coincidir exactamente. El cálculo no suma
costes proporcionales consumidos para decidir el desembolso.

Solo se muestra diferencia total si ambas cestas están completas, tienen gastos conocidos,
mínimo conocido y cumplido, y todas las confirmaciones están hechas. La parcialidad,
un precio ausente/antiguo o los costes desconocidos explican la falta de comparación:
no convierten un subtotal bajo en una opción ganadora. El empate tiene diferencia cero;
`null` continúa siendo desconocido, incluso cuando el subtotal conocido es cero.

La formulación se limita al menor importe **entre estas dos revisiones manuales** y a una
diferencia aritmética. No promete ahorro real, disponibilidad ni el supermercado más barato.
Se conservan los avisos de precios no verificados y pendientes de IGIC, condiciones y derechos.

## Conservación, vigencia y seguridad

Todo vive en memoria; no se añade ningún documento persistido, petición de comercio,
permiso, servicio o dependencia. Editar el segundo borrador conserva la primera opción,
pero elimina el segundo resultado y sus confirmaciones cruzadas.

Cambios en los documentos fuente completos de listas/observaciones, día, foco, almacenamiento,
reactivación, fallo de lectura, salida o privacidad invalidan las revisiones. Antes de comparar
se releen ambos documentos, sin reclamar el cerrojo de escritura. Se aplican guardias de
montaje, generación y firma para descartar respuestas tardías. La fecha se comprueba también
al renderizar. Esta frescura local no equivale a una transacción distribuida ni a sincronización.

La firma canónica de ambos documentos se calcula únicamente en Mis precios y se memoriza
por identidad de los datos; no se registra, exporta ni transmite. Los cuatro idiomas de interfaz
centralizan etiquetas, errores y accesibilidad; moneda EUR y formatos locales existentes.

## Criterios de cierre

Validación de frontera y oráculos independientes; cobertura 0/50/100 %, costes desconocidos/cero,
empates, gastos que cambian el orden, reutilización y equivalencia no revisada. Matriz de navegador
en ES/EN/DE/FR con Chromium y WebKit 375/430, regresión de B08.2 y pruebas de conservación
de los siete documentos, offline, invalidación y cancelación. Tipos, exportaciones, dependencias,
secretos y procedencia GitHub/staging deben quedar documentados con resultados reales.

B08.1/B08.2 ya cerró su auditoría conjunta. B08.3 tendrá su comprobación de entrega; la siguiente
auditoría por pareja corresponde tras B08.4. No se inicia B08.4 automáticamente.

## Comprobaciones locales originales · 27/11/2026

- TypeScript y 2.653 unitarias / 49 archivos correctos; 79 nuevas (46 oráculos independientes y 33 de frontera). Recalcula ambos resultados y mantiene null/cero, cobertura, envases y precisión en límites.
- 36 casos nuevos y 36 regresiones B08.2, en cuatro idiomas × Chromium/WebKit 375/430; 72 locales correctos. Confirmaciones nuevas, parcialidad, costes, empate, origen independiente, identidad de destino, canal, datos externos, día, cancelación, offline y siete documentos sin escrituras. Capturas privadas por segmentos y comprobación de claves/tamaño táctil/desbordamientos.
- Exports web/iOS/Android correctos con los mismos 438 inputs antes/después; no hay firma ni prueba física. Los 308 recursos conservan bytes y logo oficial. 431 de 435 inputs anteriores intactos; cuatro integraciones y tres módulos nuevos.
- npm sin vulnerabilidades conocidas y compatibilidad oficial Expo correcta; sin cambios de dependencias, configuración o permisos.
- Revisión independiente: sin incidencia concreta pendiente en el alcance estático. Se reforzaron la firma de documentos completos, contexto/revisión de callbacks, gastos/mínimos visibles y texto que admite envases de distinto tamaño.
- No se repite localmente la suite Python de B08.2: los catálogos, fuentes geográficas y fotos no cambian. La CI de la fuente repitió correctamente sus 178 pruebas y reproducciones, verificadas en sus logs.

[Recibo local histórico](../../design/basket-comparison/reports/local-preparation.json), conservado íntegro: su estado de staging pendiente describe el checkpoint del 27/11. Sus 72 casos no se presentan como una nueva ejecución del 01/12. La comprobación HTTPS siguiente tiene su propia fecha y no cierra la siguiente pareja.


## Recuperación de fuente, seguridad y publicación · 01/12/2026

La aplicación comprobada procede de `d8c7b59a8ccc48875ddf2873710842a1c22c3ede`, árbol `e602005ff52ae5ce5619a40dd73565718a1fa4c8`. La recuperación continúa esa entrega: no reinicia el proyecto ni modifica pantallas, lógica de comparación o datos. El commit `ff0b121e17fc1322b8ad0a7eb2fc271e5beb6359`, árbol `6c9223ef0774383f35a4d1666e10ef64db17bfcb`, añade únicamente el ensamblador reproducible, sus pruebas y el parche del lockfile. PR #37 continúa sobre #36, sin fusionar; main permanece en `daa3f09a02f16c72a700b1a3d3d54888a67e2179`.

El 01/12 se detectó el aviso crítico GHSA-ghv9-86vm-4v8m en cross-spawn 7.0.6 y se actualizó a 7.1.2 mediante seis líneas de lockfile. La consulta npm posterior devuelve cero avisos en todos los niveles y Expo declara compatibilidad. De los 438 inputs originales, 437 son idénticos: cambia únicamente `package-lock.json`. Los 438 hashes actuales se comprueban antes y después del cierre. Una exportación web nueva conserva exactamente los 311 archivos, incluido metadata, de la exportación del 27/11. No se repiten exports nativos ni prueba física el 01/12.

La suite completa local del 01/12 pasa **2.711 unitarias / 50 archivos**, incluidas **58 pruebas nuevas del ensamblador**, y TypeScript. Las CI originales de push/PR (46083155126 / 46083192514) verifican la fuente de aplicación con 2.653 unitarias y 178 Python. Las CI de recuperación (46678976790 / 46678994187) pasan sobre `ff0b121`, con 2.711 unitarias y 178 Python en logs. La matriz local de 72 casos (36 nuevos + 36 regresiones B08.2) conserva su ejecución del 27/11; sigue vinculada por la igualdad exacta del contenido público, sin atribuirse como repetida el 01/12.

La transferencia grande de un único blob no quedó confirmada por el conector. Se conserva el transporte Brotli original y se divide en doce partes de hasta 64 KiB, sin minificación ni recompilación de aplicación. El helper usa solo la biblioteca estándar de Node, recompone los bytes y exige hashes del transporte, del JavaScript decodificado y de cada archivo de salida. Los 313 archivos públicos / 22.890.765 bytes coinciden con el paquete original. El plan tiene 327 inputs de despliegue: 312 reutilizados por SHA1/tamaño y 15 nuevos con recibo confirmado. La configuración raíz solo aplica a este despliegue: buildCommand, instalación vacía, outputDirectory y framework; conserva cabeceras/rewrites y no cambia los ajustes globales del proyecto. El vercel.json público original también conserva sus bytes. Helper, manifiesto y partes quedan fuera de la salida servida; las rutas comprobadas devuelven 404.

Staging `dpl_EVBHkr3ggpd9qhnM4Jf899yCvs9a`, READY y protegida, comprobada el 01/12: cuatro idiomas de interfaz / 319 recursos HTTPS por hash y ocho casos nuevos WebKit 375/430 correctos. Los metadatos Git del proveedor identifican `ff0b121` como receta; la procedencia de aplicación `d8c7b59` se acredita mediante el manifiesto original y los hashes públicos, no como una afirmación del proveedor. Los siete documentos, 308 recursos, logo oficial, 157 recetas y fotos de las 150 V3 se conservan. SSO y producción anterior permanecen iguales. Acceso temporal solo por conversación hasta **2026-12-02 14:35:42 UTC**, sin enlace que conceda acceso ni token en Git.

Gitleaks 8.30.1 sobre 2.128 archivos / 265.717.925 bytes conserva salida original 1: 17 namespaces de almacenamiento clasificados como falsos positivos, cero secretos confirmados y cero hallazgos sin resolver. No se amplía allowlist ni se auditan historial, ignorados, credenciales de runtime o interiores de archivos comprimidos. El cierre documental recibe un escaneo de delta separado antes del commit; ese resultado no se atribuye al snapshot anterior.

[Verificación pública](../../design/basket-comparison/reports/verification.json). B08.3 cierra esta entrega y es el primer bloque de la próxima pareja; B08.4 no está iniciado y la auditoría conjunta queda después. Continúan pendientes precios oficiales/derechos/cobertura, compra repartida, checkout, aceptación estética humana y validación física/nativa. Cuatro idiomas de interfaz no significan UI búlgara completa, y WebKit Linux no certifica un iPhone físico.
