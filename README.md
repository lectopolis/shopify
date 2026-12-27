# Lectópolis — tienda Shopify

Rediseño sobre el tema exportado el 16 de noviembre de 2026. La referencia visual es la captura del Instagram `@librerialectopolis` facilitada por el propietario. La trayectoria de más de 15 años procede de su indicación.

## Análisis en cinco aspectos

1. **Color:** paleta tomada del logo: blanco de fondo, negro para texto, botones y franjas, y azul (cian del logo #22b2db para acentos y fondos; azul profundo #0b6e99 para enlaces y enfoque, con contraste legible sobre blanco).
2. **Composición:** titulares grandes, contrastes intensos, collage, formas gráficas y portadas protagonistas. Se trasladan a una portada editorial, tarjetas de color y libros con perspectiva.
3. **Contenido:** se ven novedades, Coraline, Bridgerton, Isabel Allende, curiosidades y selecciones temáticas. Son referencias al estilo de publicación; no se afirma que estén disponibles para comprar.
4. **Conversación:** preguntas, descubrimiento y divulgación literaria. La navegación invita a descubrir lecturas, buscar libros y acercarse a la librería por Instagram.
5. **Confianza y venta:** la trayectoria se destaca junto al catálogo, con títulos, precios, imágenes y disponibilidad obtenidos de Shopify. No se inventan reseñas, descuentos ni envíos gratis. El teléfono +57 313 6118658 y la oferta de libros nuevos y leídos con envíos nacionales fueron confirmados por el propietario.

## Diseño y edición

- `sections/lectopolis-home.liquid`: inicio, selección de libros, categorías, trayectoria y búsqueda.
- `assets/lectopolis.css`: paleta, estilos y adaptación móvil.
- `assets/lectopolis.js`: movimiento 3D ligado al scroll con `requestAnimationFrame`, pausa fuera de pantalla y respeto de `prefers-reduced-motion`.
- `sections/lectopolis-header.liquid` y `sections/lectopolis-footer.liquid`: identidad y navegación compartidas.
- En el editor de Shopify, seleccionar **Lectópolis · Inicio → Selección de libros** para elegir una colección. Sin selección se usa el catálogo general.
- Cada bloque de categoría permite elegir una colección; sin colección realiza una búsqueda por su título.
- Con catálogo vacío se muestra un mensaje y el enlace a Instagram. Las cubiertas tipográficas del hero son decorativas y se reemplazan por imágenes reales cuando existen productos.

## Migración del tema

Se retiraron 385 archivos del tema anterior que no pertenecían al ZIP del tema correcto. Permanecen recuperables en el historial Git. Se retiraron de las rutas principales la identidad, el WhatsApp, los metadatos, los bloques de reseñas de aplicaciones y las promociones de envío de la tienda anterior. Se mantienen los flujos nativos de producto, variantes, carrito y checkout de Shopify.

Se corrigieron tres incompatibilidades heredadas de Liquid/esquema/imágenes, se sincronizaron seis variantes regionales de traducción con sus versiones de idioma y se retiraron claves de traducción obsoletas de GemPages que no utiliza el código del tema.

## Verificación

- Shopify Theme Check: cero errores; permanecen avisos de código heredado.
- Validación de JavaScript y de identificadores únicos en los esquemas nuevos.
- Render local Liquid con catálogo de prueba y catálogo vacío.
- Navegador sin interfaz: anchos 320, 375, 768 y 1440 px, sin desbordamiento horizontal; movimiento 3D, preferencia de movimiento reducido, apertura/cierre del carrito y envío de búsqueda.
- Las capturas de desarrollo usan productos ficticios exclusivamente en el entorno temporal de pruebas. No se incluyen esos productos ni sus precios en el tema.

El render local no sustituye la verificación en la tienda: comprobar la sincronización de GitHub, las imágenes y colecciones reales, una variante disponible, agregar al carrito y el acceso al checkout antes de publicar. No se ha realizado ninguna compra ni se ha cambiado el tema publicado desde el administrador de Shopify.

## Identidad de la librería

Se retiraron las plantillas y recursos de marca heredados que no se utilizan. Los componentes funcionales conservados ahora usan el prefijo `lectopolis`. Las páginas, los metadatos y la información para buscadores presentan a Lectópolis como librería de libros nuevos y leídos, con más de 15 años de trayectoria y envíos nacionales. El contacto confirmado es +57 313 6118658. No se publican direcciones, horarios, reseñas ni servicios comerciales de la empresa anterior.

## Catálogo y fichas de libros

El catálogo y la búsqueda muestran cuatro columnas en escritorio y dos en móvil. Las fichas usan la paleta de Lectópolis, títulos legibles, disponibilidad de la variante seleccionada y consulta por WhatsApp con la edición. Autor, código y políticas solo aparecen cuando existen datos. No se asigna automáticamente el estado nuevo/leído a los productos. Verificado con render local en 320, 375, 768 y 1440 px y con estados disponible/agotado; la actualización de variantes y el checkout requieren verificación en Shopify.

## Rendimiento

- Banner principal: el PNG de 2,2 MB se reemplazó por WebP en cuatro tamaños (750, 1100, 1600 y 2172 px; de 34 KB a 170 KB) con `srcset`, de modo que cada pantalla descarga solo el tamaño que necesita.
- Logo: el JPG cuadrado de 1386 px (60 KB) recortado por CSS se reemplazó por el área visible recortada en WebP (260 y 520 px; 5–10 KB).
- Se retiraron del tema los PNG de banner sin uso (historias y logo v2) y el JPG original del logo; siguen en el historial Git.
- Los estilos del carrito lateral y de la búsqueda predictiva se cargan sin bloquear el primer pintado. Una regla en línea mantiene oculto el carrito mientras tanto.
- Las tarjetas de producto ya no cargan los estilos de pedido rápido por volumen ni de valoraciones cuando no se usan.

## Hero libro (inicio)

- `sections/lectopolis-hero-book.liquid`, `assets/lectopolis-flip.css` y `assets/lectopolis-flip.js`: los banners pasan como la hoja de un libro abierto. La mitad derecha gira sobre el lomo (6 tiras anidadas que curvan el papel), con sombra proyectada, sombreado de la curva, brillo, canto del papel y lomo; al aterrizar muestra la otra mitad del banner siguiente. "Anterior" gira la página izquierda hacia la derecha.
- Pase automático (por defecto 6 s por banner y 1,4 s de giro), flechas, puntos con barra de progreso, botón de pausa, deslizar con el dedo y flechas del teclado. Se pausa al pasar el ratón, con el foco dentro, fuera de pantalla o con la pestaña oculta. Con movimiento reducido se usa un fundido.
- Solo se descarga el primer banner al cargar; el siguiente se precarga después de la carga de la página.
- En el editor: **Lectópolis · Hero libro → Banner**, una imagen por bloque (misma proporción en todos; recomendado 2172 × 724 px) y opcionalmente una imagen para móvil. Con menos de dos imágenes se muestra un banner fijo. La sección anterior (**Lectópolis · Banner**) queda desactivada en la plantilla por si hace falta volver.
- Verificado en Edge sin interfaz con capturas a mitad de giro en escritorio (1200 px) y móvil (390 px), en ambos sentidos.

## Envío gratis en el carrito

- `snippets/lectopolis-ship-bar.liquid`: barra de progreso en el carrito lateral y en la página del carrito ("Te faltan $X para el envío gratis" y, al llegar, "¡Tienes envío gratis!").
- Monto en **Configuración del tema → Carrito → Envío gratis desde (COP)**: 200.000 COP por indicación del propietario; 0 oculta la barra. La barra solo informa: el envío gratis se cobra según la tarifa de **Configuración → Envíos** de Shopify, que debe coincidir.

## Tipografía

Los estilos propios usan las fuentes elegidas en **Configuración del tema → Tipografía** (`--font-heading-family` en titulares y `--font-body-family` en el resto). Se carga también la variante negrita de la fuente de titulares. Las palabras destacadas en cursiva conservan Georgia.

## Libros agotados

- Inicio (secciones de colección destacada): opción **Ocultar libros agotados**, activada por defecto. Solo se muestran libros con existencia; si una colección no tiene ninguno, la sección no aparece. Se buscan entre los primeros 50 libros de la colección según su orden en Shopify.
- Páginas de colección/categoría: los libros con existencia aparecen primero y los agotados al final, dentro de cada página del listado. Para que los agotados queden al final de toda la colección (en todas las páginas) hace falta ordenar la colección en Shopify o una app de ordenamiento por inventario.

## Velocidad medida (diciembre 2026)

Medición de laboratorio en Edge sin interfaz con condiciones tipo PageSpeed móvil (4G lenta: 150 ms de latencia, 1,6 Mbps; CPU ×4), entrando directo a `lectopolis.co`:

- Inicio: LCP 1,3–2,4 s, CLS 0,04. El servidor de Shopify genera las páginas en 11–34 ms.
- Colección: LCP 2,7–4,9 s, CLS 0,13 (salto de 76 px al cargar tarde los estilos de filtros y salto por el cambio de fuente).
- Ficha de libro: LCP 4,4–5,5 s, CLS 0,12. La portada tenía prioridad media, se descargaba dos veces (la copia original para la ventana de zoom) y competía con Roboto Serif (193 KB normal + 223 KB negrita) y con los botones de pago rápido (PayPal y wallets, unos 185 KB de JavaScript).

Correcciones: portada principal con `fetchpriority="high"`; ventana de zoom fuera del render hasta abrirse; estilos de filtros sin diferir; barra de anuncios con altura fija y ruta de navegación en una línea, para que el cambio de fuente no mueva la página; retirado un `preconnect` a un dominio de fuentes que no se usa. Sin Roboto Serif el CLS de la ficha baja a 0.

## Temporada navideña (luces y nieve)

- Luces de colores sobre la barra de anuncios y nieve suave en toda la página (`snippets/lectopolis-seasonal.liquid`, `assets/lectopolis-seasonal.js`, estilos al final de `assets/lectopolis.css`).
- Se controla en **Configuración del tema → Temporada navideña**: activar/desactivar, fecha de inicio, fecha de fin, luces, nieve y cantidad de nieve.
- Se apaga sola: desde la **fecha de fin** (por defecto `2027-01-01`, hora de Colombia) ya no se muestra, aunque la página esté en caché (el script vuelve a revisar la fecha en el navegador).
- No afecta la velocidad: la nieve arranca después de cargar la página, se pausa con la pestaña oculta y se omite si el usuario pidió reducir el movimiento.

## Banners con fecha, categorías, disponibilidad y envío

- **Banners con fecha:** cada banner del Hero libro admite "Mostrar desde" y "Se retira el día" (AAAA-MM-DD). Los navideños del tema sin fecha se retiran con la Temporada navideña. Sin banners vigentes se muestra el banner fijo de Lectópolis.
- **Categorías:** menú desplegable en el encabezado (`snippets/lectopolis-categories-menu.liquid`). Se puede elegir un menú de Shopify en **Lectópolis · Cabecera**; sin él, cada tema abre su colección si existe y, si no, una búsqueda.
- **Disponibilidad:** al entrar a una colección desde un enlace de la tienda se agrega el filtro de disponibles (`assets/lectopolis-store.js`). La colección muestra un enlace para ver u ocultar agotados si el filtro de disponibilidad está activo en Shopify Search & Discovery. Una visita directa a la colección no se filtra.
- **Envío gratis en la ficha:** usa el mismo monto de Configuración del tema → Carrito. Debe coincidir con la tarifa real de Shopify; 0 lo oculta.

## Tema de las libreras (rama `tema-dos-libreras`)

- **Estantería** (`sections/lectopolis-estanteria.liquid`): libros del catálogo de lomo; al tocar uno sale, gira y muestra la portada, y el segundo toque abre la ficha. Funciona con teclado y, sin JavaScript, son enlaces. Solo usa libros con existencias.
- **Nuevos y leídos** (`sections/lectopolis-nuevos-leidos.liquid`): sin colección de leídos, ese panel abre WhatsApp.
- **Las libreras** (`sections/lectopolis-libreras.liquid`): frase para completar que busca en el catálogo o arma el mensaje de WhatsApp. Admite dos bloques "Librera" con foto, nombre, presentación y libro recomendado; sin bloques no se muestra nada de eso.
- **Estilos e interacciones:** `assets/lectopolis-tema.css` (se carga al final) y `assets/lectopolis-tema.js`: tapas que se abren, portada que viaja a la ficha (View Transitions), vuelo al carrito, inclinación de la portada y barra de compra en móvil. Con movimiento reducido se desactivan.
- **Tipografía:** Alegreya y Alegreya Sans, de la biblioteca de Shopify; se cambian en Configuración del tema.
- El inicio usa el Hero libro; la Estantería está disponible en "Agregar sección".
- Estantería, Nuevos y leídos y Las libreras tienen controles de tamaño de letra para computador y celular.
