# Qué cambió en APRENDO (versión 3)

## Lo que se hizo

**Motor de ejercicios.** Ya no hay preguntas fijas. Cada actividad tiene un banco de 30 ejercicios o más, que se mezcla y no repite hasta agotarse; muchos bancos se generan al azar (dinero, números, hora, calendario, juegos), así que nunca se acaban. Hay tres niveles: se sube tras 3 aciertos seguidos sin ayuda y se baja tras 3 errores. Siempre están los botones Pista, Escuchar, Otra vez y Siguiente. La pista primero da una ayuda hablada y, si se vuelve a tocar, hace brillar la respuesta. Las respuestas se mezclan siempre y se puede elegir 2 o 3 opciones. Los errores se muestran en ámbar con frases amables, nunca en rojo, y se puede reintentar sin límite.

**Accesibilidad.** Letra base de 22 px y ningún texto menor a 18 px. El botón de tamaño cambia la letra de toda la página (normal, grande y extra grande). Hay alto contraste, voz lenta o normal, elección de voz (busca primero es-PE y es-419), lectura automática de la pregunta, y se pueden quitar animaciones y sonidos. Todo funciona con teclado, y arrastrar también se puede hacer tocando el objeto y luego el lugar.

**Navegación.** Barra fija con Volver, Inicio, Logros, Ajustes y Salir en todas las pantallas. El botón atrás del celular también funciona. APRENDO recuerda la última actividad y el nivel, y muestra «Continuar donde me quedé». Las tres secciones que estaban ocultas ahora son el menú principal: Aprendo y comprendo, Mi vida diaria y Practico jugando.

**Contenido.** Son 81 actividades en total, separadas por edad: 62 para niños, 62 para adolescentes y 72 para adultos (algunas se comparten con lenguaje adaptado). Incluye abecedario con sonido, trazar con el dedo, armar palabras, sílabas, mi nombre, sopa de letras, cuentos con preguntas propias de cada historia, monedas y billetes peruanos, pagar arrastrando, dar vuelto como cajero en tres niveles, revisar el vuelto, bodega y mercado con lista, ¿me alcanza?, comparar precios, presupuesto semanal, pago con celular de práctica, cajero automático, reloj con agujas que se mueven, calendario, vestir al muñeco según el clima, ropa según la ocasión, botones y cordones, lavar ropa, higiene, recetas, limpieza, aparatos, etiquetas y vencimiento, señales, cruzar la calle, bus con ruta y paradero, emergencias con teclado para marcar, mis datos, peligros, redes sociales, límites, recibos, formularios, celular, citas médicas, derechos, instrucciones de trabajo, entrevista y puntualidad. Los juegos son memoria, rompecabezas de 4, 9 y 16 piezas, colorear, laberinto, diferencias, Simón dice, atrapar sin vidas y clasificar.

**Motivación.** El progreso es por tema y solo cuenta un ejercicio terminado. Hay un sticker cada 5 ejercicios, medallas por tema, un girasol que crece con el avance y celebración de Sol al acertar. Cada perfil tiene nombre y dibujo, sin datos sensibles. El modo cuidador tiene PIN.

**Sol.** Se mantuvo el personaje. Ahora vive en una franja abajo que no tapa el contenido, da instrucciones y pistas, se puede ocultar, y la animación «point» ya existe.

**Imágenes.** Se quitaron las fotos de Unsplash. Cada imagen tiene su nombre de archivo definitivo y un dibujo temporal propio (las monedas, billetes y señales están dibujados con su color y forma). La lista para conseguirlas está en `IMAGENES_A_CONSEGUIR.md`.

**Técnico.** Es una PWA instalable que funciona sin internet. Los datos están separados de la lógica y el código duplicado se eliminó. Se usan fuentes del sistema para no depender de Google Fonts.

## Cómo se probó

Con Chrome automatizado se abrieron las 81 actividades en los tres grupos y en los tres niveles, sin errores. Se resolvieron ejercicios de cada tipo con clics y arrastres, se comprobó que el nivel sube y baja, que el progreso se guarda al recargar, que el modo cuidador cambia el nivel y las opciones, y que la aplicación abre y funciona sin internet. También se revisó en pantallas de 360 px y 390 px de ancho y en computadora.

## Lo que queda pendiente

- **Las fotos reales y los pictogramas ARASAAC** (338 imágenes). Mientras tanto se ven los dibujos temporales.
- **Probar en Safari de iPhone.** Aquí no pude abrir Safari. El código evita funciones nuevas que Safari no tenga, pero conviene probarlo en un iPhone, sobre todo la voz (en iPhone la voz empieza a funcionar después del primer toque en la pantalla).
- **La voz depende del equipo.** Si el celular no tiene voces en español instaladas, la lectura no suena. Se instalan desde los ajustes del celular (Texto a voz).
- **Más cuentos.** Hay 7 para niños, 6 para adolescentes y 6 para adultos. La actividad mezcla cuentos completos con preguntas sueltas para superar los 30 ejercicios, pero valdría la pena escribir más historias.
- **Revisión por una docente de educación especial** del lenguaje de cada grupo y de los temas sensibles (límites, cuidado del cuerpo, Línea 100).
- **Números de emergencia:** confirmar antes de publicar, porque el 911 se está implementando.
- El progreso se guarda solo en el equipo. Si se quiere ver el avance desde otro equipo haría falta un servidor, y eso ya es otro proyecto.

# Versión 3.1: más juego y menos texto

- **Sol habla menos.** Ya no habla a cada toque. Habla al empezar un ejercicio (lee la pregunta), cuando la persona acierta (solo un «¡Muy bien!» corto), cuando se pide una pista y si alguien se equivoca dos veces seguidas. Mientras habla, mueve la boca.
- **Juegos nuevos para niños:** Pongo la mesa (arrastrar plato, tenedor, cuchillo, cuchara, vaso y servilleta a su sombra en el mantel; al terminar aparece la comida) y Cepillo mis dientes (una boca grande con bichitos que se van al frotar con el dedo; en los niveles más altos primero se pone pasta y al final se enjuaga).
- **Rompecabezas que encaja:** las piezas están en una bandeja y se arrastran a su lugar en el tablero, con la imagen de guía de fondo. Hay 9 dibujos.
- **Partes del cuerpo para adolescentes y adultos:** se arrastra cada nombre (codo, rodilla, muñeca, tobillo, hombro, cadera, cuello…) a su número en el cuerpo, o se toca la parte que se pide.
- **Diseño para niños:** fondo de colores, tarjetas grandes de colores con dibujo, fila «¡A jugar!» al inicio y una estrella grande al acertar. Se quitaron las descripciones y los contadores de texto en el menú de niños.
- **Más espacio para jugar en el celular:** los botones Pista, Oír, Otra vez y Siguiente ahora están en la franja de abajo, junto a Sol, y ya no tapan el juego. En los juegos se quitó la imagen repetida de la pregunta.

# Versión 3.2: cuerpo, órganos e higiene con Sol explicando

- **Armo mi cuerpo (niños):** se arrastra cada parte a su sombra: cabeza, tronco, brazos y piernas. Luego se arma la cara (cabello, ojos, nariz, boca y orejas) y después se ponen los órganos dentro del cuerpo (cerebro, pulmones, corazón y estómago). Cada vez que una pieza encaja, Sol explica para qué sirve.
- **El cuerpo y sus órganos (adolescentes y adultos):** es como una lámina de ciencias. Primero se arma el cuerpo, luego van los órganos del pecho, después los del abdomen (hígado, estómago, intestinos y riñones), las articulaciones y, al final, todos los órganos sin sombras. Las explicaciones son más largas e incluyen consejos de cuidado.
- **Me aseo (higiene paso a paso):** como en la imagen de referencia, la persona pone la pasta en el cepillo, lo lleva a la boca, cepilla frotando con el dedo y se enjuaga. Después sigue con lavarse las manos (abrir el caño, jabón, frotar, enjuagar, cerrar el caño, secarse), bañarse (champú, jabón, enjuagar, toalla y, para adolescentes y adultos, desodorante) y peinarse. Después de cada paso Sol dice por qué es bueno.
- **Sube de dificultad al terminar cada juego.** Las actividades del cuerpo y la higiene van en orden y cada una es un poco más difícil. Los juegos (mesa, rompecabezas, memoria, laberinto, etc.) suben de nivel cada vez que se termina uno.
- **Sol habla solo** cuando hay un error (una frase corta y amable) y da la bienvenida con el nombre de la persona al entrar.
- **Se quitó el aviso «Ganaste un sticker»** y la colección de stickers.
- **Opciones cortas:** se acortaron 275 respuestas largas a una palabra o una frase corta. En comprensión lectora se dejó el texto completo.
- **Colores para todos:** adolescentes y adultos también tienen tarjetas grandes de colores y una fila «¡A practicar!» con sus actividades más prácticas (cuerpo, aseo, vuelto, mercado, pago con celular, cajero y entrevista).
- **En celular** la figura y las piezas quedan lado a lado, así se arrastra sin bajar la pantalla.

**Sobre las imágenes reales:** desde aquí no se pueden descargar fotos (la red bloquea los bancos de imágenes). Por eso los órganos, el cuerpo y las escenas de aseo son dibujos propios hechos con código, en el estilo de las imágenes de referencia. Las imágenes que enviaste como ejemplo tienen marca de agua o son de bancos con licencia, así que no se pueden copiar dentro de la página. La lista `IMAGENES_A_CONSEGUIR.md` sigue vigente para poner fotos reales de monedas, ropa, alimentos, lugares y señales.

# Versión 3.3

**Cruzo la calle en 3D.** Es un juego nuevo en Comunidad y aparece primero en el inicio de los tres grupos. El niño camina por una calle con pistas, veredas, cebra, rampas amarillas, semáforo para autos y semáforo peatonal con botón, señal de PARE, zona escolar, límite de 30 km/h y paradero. Pasan autos, taxis, combis, buses y mototaxis que frenan en rojo y tocan el claxon si alguien cruza mal. Para cruzar hay que hacer lo de verdad: ir hasta la cebra, mirar a los dos lados, apretar el botón y esperar el muñequito verde. Si cruza fuera de la cebra, sin mirar o en rojo, Sol explica en voz qué pasó y no deja avanzar.

**Niveles.** El nivel 1 es una calle tranquila con semáforo. En el 2 hay más tráfico y cebras sin semáforo, donde hay que esperar a que no venga ningún carro. El 3 es una avenida más ancha con paradero y mercado. Cada vez que el usuario llega a su destino, la siguiente vez el juego sube un nivel.

**Sin repetir por usuario.** Cada perfil guarda las misiones que ya hizo (ir a la bodega, a la farmacia, al colegio, al mercado, etc.) y no se las vuelve a dar hasta terminar todas las del nivel.

**Motor 3D propio.** El dibujo 3D está hecho con WebGL directo, sin librerías de internet, así que también funciona sin conexión como el resto de APRENDO.

# Versión 4.0

**Entrada animada.** Al abrir APRENDO (una vez por sesión) el girasol se dibuja trazo a trazo sobre fondo azul noche, florece, aparecen las letras de APRENDO una por una y la flor crece hasta abrir la página. Se salta con un toque. No aparece si las animaciones están apagadas. Archivo: `js/intro.js`.

**Portada nueva.** Titular grande «Aprender para la vida» que entra palabra por palabra, el girasol al centro y seis fichas (Planeta, Cuerpo, Compras, Calle 3D, Cuentos, Juegos) que flotan y se mueven con el dedo o el ratón. Las tarjetas del inicio entran escalonadas.

**Viaje por mi cuerpo / Sistemas del cuerpo (niños, adolescentes y adultos).** Silueta azul con cuadrícula, los nombres a la izquierda y líneas que apuntan a cada órgano. Se arrastra cada órgano dibujado desde la bandeja a su nombre; al encajar aparece dentro del cuerpo y Sol explica para qué sirve. Al tocar una pieza se escucha su nombre. Hay recorridos: tocar en orden por dónde pasa la comida (boca, esófago, estómago, intestinos) o el aire (nariz, tráquea, pulmones) mientras una bolita avanza. Al completar, el corazón late y los pulmones respiran. Sistemas: digestivo, respiratorio, circulatorio, nervioso y urinario. En el nivel difícil desaparecen las líneas y las sombras y hay que soltar el órgano en su lugar del cuerpo. Archivo: `js/tipos/sistemas.js`.

**Explora la Tierra 3D (adolescentes, nueva categoría «Ciencia y planeta»).** Planeta en el espacio con estrellas, atmósfera, nubes y el Perú marcado. Se gira con el dedo (con inercia), con flechas o con el teclado, y entra con una toma de cine («PLANETA TIERRA»). Misiones en orden: encontrar continentes, abrir la Tierra y poner el nombre de cada capa, girar el planeta para que en el Perú sea de día o de noche (con reloj que marca la hora del Perú), encontrar océanos y, al final, todo sin ayuda. La pista gira el planeta hasta el lugar y lo hace brillar. Archivo: `js/tipos/tierra.js`.

Estilos nuevos en `css/v4.css`. El service worker sube a la versión 4.0.0.
