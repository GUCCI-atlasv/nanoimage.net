import type { MarketGuides } from './types'

export const es = {
  'black-and-white-image': {
    title: 'Convertir una imagen a blanco y negro o escala de grises',
    h1: 'Convertir una imagen a blanco y negro',
    description: 'Pasa una foto a escala de grises o ajusta el umbral para separar la tinta del papel. Comprueba las tildes y las cifras antes de guardar el PNG.',
    heading: 'Preparar una carta de menú para fotocopiar',
    scenario: 'En una foto del menú del día, el papel puede salir gris y el precio «8,50 €» perder la coma al imprimir. Usa esa coma y la tilde de «menú» como referencias para ajustar la imagen.',
    steps: [
      'Abre la foto y mira primero la escala de grises. Si hay dibujos a lápiz o fotos de los platos, comprueba qué detalles quieres conservar.',
      'En el modo Binario, toma una muestra de un trazo fino y otra del papel en blanco junto a ese trazo. Prueba el umbral sugerido.',
      'Si desaparece la coma, sube el umbral de 5 en 5. Si la sombra del pliegue se convierte en una mancha negra, vuelve al valor anterior.',
    ],
    check: 'Abre el PNG al 100 % y compara el precio más pequeño y las letras acentuadas de los dos extremos de la hoja.',
    faq: {
      q: '¿Qué hago si un lado del menú se ve bien y el otro queda negro?',
      a: 'Un solo umbral se aplica a toda la imagen. Si la sombra de un lado es más oscura que la tinta del otro, usa la escala de grises o vuelve a fotografiar el papel con luz uniforme.',
    },
  },
  'change-background': {
    title: 'Cambiar el fondo de una foto a blanco o transparente',
    h1: 'Cambiar el fondo de una foto',
    description: 'Pon un fondo blanco, transparente o de otro color. Usa un fondo de contraste para revisar los bordes del producto y guarda el resultado en PNG.',
    heading: 'Fotografiar una taza blanca para un catálogo',
    scenario: 'Sobre fondo blanco, un trozo de porcelana borrado puede pasar inadvertido. Un fondo azul provisional te permite revisar el borde y el hueco del asa antes de preparar la ficha de venta.',
    steps: [
      'Carga la foto y selecciona el azul #438EDB. Amplía la vista al 200 % y sigue el contorno del asa.',
      'Si queda parte del fondo anterior y la foto se tomó sobre una superficie lisa, prueba «Muestrear los bordes». Empieza con una tolerancia del 7 % y toca una zona del fondo que siga visible.',
      'Si el azul invade la porcelana, deshaz la última muestra o baja la tolerancia. Cuando el borde esté completo, elige blanco #FFFFFF o transparente.',
    ],
    check: 'En la versión azul, el hueco del asa debe ser azul y el reflejo de la taza debe seguir blanco.',
    faq: {
      q: '¿Qué versión guardo si voy a cambiar el color del catálogo más adelante?',
      a: 'Guarda un PNG con fondo transparente y conserva la foto original. Así podrás colocar el recorte sobre otro color sin tener que separar de nuevo la taza de un fondo blanco.',
    },
  },
  'enhance-image': {
    title: 'Mejorar la calidad de una imagen y aclarar fotos',
    h1: 'Mejorar la calidad de una foto',
    description: 'Aclara una foto oscura con ajustes de brillo, contraste y saturación. Compara el resultado con el original para conservar las texturas y los tonos naturales.',
    heading: 'Aclarar la foto de un piso con una ventana al fondo',
    scenario: 'En una foto de un salón a contraluz, la ventana suele verse clara y el sofá demasiado oscuro. La trama de la tapicería y los pliegues de la cortina te sirven para saber hasta dónde subir el brillo.',
    steps: [
      'Compara la mejora automática con el original. Si los pliegues se confunden en una zona blanca, restablece los ajustes.',
      'Prueba con Brillo en +10 y Contraste en −5. Mantén la saturación en 0 para poder juzgar primero la luz.',
      'Si el sofá ya se distingue pero la cortina sigue plana, baja el brillo a +5 y compara ambas zonas de nuevo.',
    ],
    check: 'Mira la imagen descargada en el móvil. Deberías distinguir las costuras del sofá y el borde de la ventana sin que la pared cambie de color.',
    faq: {
      q: '¿Por qué al oscurecer la ventana no aparece la calle?',
      a: 'Si en el original todos los píxeles de la ventana son blancos, bajar el brillo solo los vuelve grises. Para conservar la vista exterior, repite la foto con menos exposición y más luz dentro del salón.',
    },
  },
  'upscale-image': {
    title: 'Ampliar una imagen y aumentar su resolución',
    h1: 'Ampliar una imagen',
    description: 'Aumenta la resolución de fotos e ilustraciones a 2×, 3× o 4×. Compara los modos Suave y Nítido, ajusta los bordes y revisa las dimensiones antes de descargar.',
    heading: 'Agrandar el cartel de un concierto para una pantalla',
    scenario: 'Si el único cartel que te han enviado por WhatsApp mide 600 × 900 px, una ampliación de 2× te da 1200 × 1800 px. Las letras pequeñas del lugar y la hora son la mejor prueba de legibilidad.',
    steps: [
      'Usa la copia de mayor resolución que tengas y selecciona 2×.',
      'Prueba Nítido para las letras. Si el cartel lleva una foto de fondo, compara también el modo Suave.',
      'Baja la nitidez si aparece una línea clara alrededor de la fecha y guarda la versión que mejor se lea.',
    ],
    check: 'Compara los dos archivos al mismo tamaño en pantalla. Fíjate en los huecos de los números 6, 8 y 9.',
    faq: {
      q: '¿Me conviene ampliar dos veces a 2× para llegar a 4×?',
      a: 'Prueba primero 4× a partir del original. Si vuelves a procesar un JPG ya ampliado también agrandas los bordes artificiales y los defectos de la primera exportación.',
    },
  },
  'object-remover': {
    title: 'Eliminar objetos de una foto online con un pincel',
    h1: 'Borrar objetos de una foto',
    description: 'Marca con el pincel lo que quieras quitar de la foto. Revisa el relleno en bordes y texturas antes de descargar la imagen en PNG.',
    heading: 'Quitar un cable de una foto de una plaza',
    scenario: 'Un cable que cruza el cielo y la cornisa de un edificio pasa por dos fondos distintos. Si lo marcas de una sola vez, el relleno puede mezclar el azul del cielo con la piedra.',
    steps: [
      'Con un pincel apenas más ancho que el cable, marca primero el tramo sobre el cielo y detente antes de la cornisa.',
      'Aplica el borrado y revisa el extremo del trazo. Trabaja el tramo sobre la fachada por separado.',
      'Deja para el final el cruce con la cornisa. Usa un trazo corto que cubra la menor parte posible del borde.',
    ],
    check: 'Sigue con la vista la línea de la cornisa de izquierda a derecha. Si hay un salto, repite esa zona con una selección más pequeña.',
    faq: {
      q: '¿Cómo evito que quede una raya gris en el cielo?',
      a: 'Incluye en la selección el borde difuso del cable. Si queda fuera, el relleno puede copiar ese gris desde los píxeles vecinos.',
    },
  },
  'change-color': {
    title: 'Cambiar el color de una prenda en una foto',
    h1: 'Cambiar el color de una imagen por zonas',
    description: 'Selecciona un color de la foto y sustitúyelo en una zona o en toda la imagen. Ajusta la tolerancia para conservar los pliegues y proteger el fondo.',
    heading: 'Probar otro color de camiseta sin teñir el fondo',
    scenario: 'Una camiseta azul y el cielo pueden tener tonos muy parecidos. Para preparar un boceto de una colección, cambia primero la tela y comprueba que el cielo y el estampado se mantienen intactos.',
    steps: [
      'En «Selección por clic», toca una zona de tela de tono medio, lejos de las costuras y del reflejo más claro.',
      'Elige «Área continua», activa «Conservar luminosidad» y prueba el color nuevo con una tolerancia del 15 %.',
      'Si quedan parches azules, sube a 20 % y después a 25 %. Detente si el cambio alcanza el estampado.',
    ],
    check: 'Compara el cuello, una arruga oscura y una esquina del cielo. La camiseta debe conservar el relieve y el cielo su color.',
    faq: {
      q: '¿Por qué una manga conserva el azul original?',
      a: 'Una franja de otro color puede separar la manga del punto elegido. Prueba «Toda la imagen» si el fondo es distinto. Si también es azul, usa el pincel solo sobre la manga.',
    },
  },
  'grid-maker': {
    title: 'Cuadrícula para dibujar — cuadricular una imagen online',
    h1: 'Crear una cuadrícula para dibujar a escala',
    description: 'Añade una cuadrícula a tu foto, elige filas y columnas y usa coordenadas para copiar el dibujo en papel. Descarga la referencia o imprime una plantilla.',
    heading: 'Pasar un motivo de azulejo a una lámina de 18 cm',
    scenario: 'Para copiar un azulejo cuadrado con un dibujo simétrico, divide la foto y la lámina en 6 × 6 casillas. En una lámina de 18 cm de lado, cada casilla medirá 3 cm.',
    steps: [
      'Recorta la referencia en formato cuadrado si sobra pared alrededor del azulejo.',
      'Selecciona 6 × 6 y elige un color de línea que se distinga de la decoración. Activa las coordenadas.',
      'Traza en el papel seis casillas de 3 cm por lado y marca primero dónde cruza el dibujo las dos líneas centrales.',
    ],
    check: 'El centro del motivo debe caer a 9 cm de cada borde. Comprueba ese punto antes de dibujar las curvas.',
    faq: {
      q: '¿Cómo repito el motivo en varios azulejos sin cortes visibles?',
      a: 'Anota en qué parte de cada casilla el dibujo sale por un borde. Empieza el azulejo contiguo en ese mismo punto y comprueba la unión antes de repasar el trazo.',
    },
  },
  'resize-image': {
    title: 'Redimensionar una imagen en píxeles o porcentaje',
    h1: 'Cambiar el tamaño de una imagen',
    description: 'Ajusta el ancho y el alto en píxeles o reduce la foto por porcentaje. Conserva las proporciones y comprueba las medidas finales del archivo.',
    heading: 'Preparar fotos del mismo ancho para una tienda',
    scenario: 'Para que una ficha de producto admita fotos horizontales y verticales de 1200 px de ancho, conserva la proporción de cada foto. La altura variará según el encuadre.',
    steps: [
      'Abre la foto y elige el ajuste por píxeles. Activa la opción de mantener la proporción.',
      'Escribe 1200 en el ancho. Una foto de 3000 × 2000 px debe quedar en 1200 × 800 px.',
      'Repite el ajuste con la foto vertical. Para un original de 2000 × 3000 px, comprueba que resulte en 1200 × 1800 px.',
    ],
    check: 'Abre las propiedades de ambos archivos. El ancho debe coincidir y los objetos circulares deben seguir viéndose redondos.',
    faq: {
      q: '¿Qué hago si las fotos también deben tener la misma altura?',
      a: 'Recorta primero todas las fotos con la misma proporción. Por ejemplo, para un espacio de 1200 × 900 px usa un recorte de 4:3 y después fija el ancho en 1200 px.',
    },
  },
  'add-text': {
    title: 'Añadir texto a una foto y ajustar su posición',
    h1: 'Añadir texto a una imagen',
    description: 'Escribe sobre una foto, elige el tamaño y el color de la letra y ajusta la sombra. Coloca cada texto donde se lea bien en la pantalla del móvil.',
    heading: 'Anunciar un taller en un estado de WhatsApp',
    scenario: 'En una invitación vertical, el nombre del taller atrae la atención y la fecha permite decidir si asistir. Separa esos dos datos para que se entiendan de un vistazo.',
    steps: [
      'Abre una foto vertical, por ejemplo de 1080 × 1920 px. Busca una zona con poco detalle cerca del centro.',
      'Añade «Taller de cerámica» y coloca «Sábado · 17 h» en otro cuadro de texto. Dale más tamaño al título.',
      'Mueve la fecha lejos del borde inferior. Si las letras se pierden sobre la foto, prueba una sombra corta y un color de mayor contraste.',
    ],
    check: 'Lee la invitación en el móvil sin ampliarla. Comprueba que se vean las tildes de «cerámica» y «Sábado» y que la hora quede completa.',
    faq: {
      q: '¿Cómo reutilizo la misma foto para anunciar otra fecha?',
      a: 'Conserva la imagen sin texto. Si sigues en el editor, cambia solo el cuadro de la fecha y descarga otra copia. El archivo exportado integra las letras en la foto.',
    },
  },
  'gif-maker': {
    title: 'Crear un GIF animado a partir de varias fotos',
    h1: 'Crear un GIF con fotos',
    description: 'Ordena las imágenes, fija la duración de cada fotograma y elige cómo encajarlas en el lienzo. Previsualiza la animación y descarga el GIF.',
    heading: 'Enseñar el cierre de una empanada en cuatro fotos',
    scenario: 'Para explicar cómo doblar el borde de la masa, coloca el móvil en un soporte y toma una foto por movimiento. Mantén la empanada en el mismo sitio para que se vea el gesto de los dedos.',
    steps: [
      'Carga las cuatro fotos y ordénalas desde el primer doblez hasta el borde terminado.',
      'Ajusta el lienzo para que se vean las manos completas y elige 0,6 segundos por fotograma.',
      'Reproduce la vista previa a 1×. Si el gesto se entiende, crea el GIF y abre el archivo descargado.',
    ],
    check: 'Cuatro fotos a 0,6 segundos dan una vuelta de 2,4 segundos. Revisa el salto de la última foto a la primera.',
    faq: {
      q: '¿Por qué el GIF guardado va más despacio que la vista previa?',
      a: 'La velocidad de vista previa afecta solo al reproductor. Para acelerar el archivo, reduce la duración por fotograma de 0,6 a 0,4 segundos y vuelve a crearlo.',
    },
  },
} satisfies MarketGuides
