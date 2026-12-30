/*
  ÍNDICE DE EDICIÓN EN ORDEN DE APARICIÓN
  00 · CABECERA Y PORTADA: marca, aviso, estado, sistema, hero, retrato.
  01 · DESPERTAR: despertar.
  02 · MANIFIESTO Y PASTILLAS: manifiesto, ui.sueldo, ui.pastillas.gooner,
       ui.pastillas.planes, botones.
  03 · INTRODUCCIÓN: intro.
  04 · LIBERTAD Y MAR: libertad.
  05 · SÍNTOMAS: sintomas.
  06 · CONTADOR: contador.
  07 · ILUSTRACIÓN DE JÚPITER: ilustracion, jupiter.
  08 · PRESENTACIÓN DE COFUNDADORES: cofundadores, ui.fundadores.
  09–12 · EXPEDIENTES: cofundadores.personas[0..3].
       En cada persona, modifica origen, perspectiva, metodo y dice.
       El campo dice es el espacio personal que aparece bajo «ACHO ESCUCHA» /
       «NOMBRE DICE». Se deja vacío para que puedas rellenarlo.
  POP-UPS DE LOS MÁRGENES: ui.alertas.margenes (lista completa, en orden editable).
  TEXTOS PEQUEÑOS Y DE INTERFAZ: ui.cabecera, ui.imagenes, ui.perro,
       ui.alertas, ui.aviso y los campos codigo/pie/nota de cada apartado.
  Mantén este índice actualizado cuando añadas nuevas secciones o etiquetas.
*/
/* EDITA AQUÍ TODOS LOS TEXTOS DE LA PÁGINA.
   No necesitas tocar index.html, styles.css ni script.js.
   Puedes cambiar frases, títulos, etiquetas y añadir/quitar tarjetas.
*/
window.ESKAPPAH_TEXTOS = {
  marca: "ESKAPPAH // DE LOS MUROS",
  tituloPagina: "ESKAPPAH // DE LOS MUROS",
  descripcionPagina: "La transmisión ha comenzado. El expediente está abierto.",
  aviso: "SEÑAL DETECTADA · PROTOCOLO DE DESPERTAR ACTIVADO · NODO JÚPITER EN LÍNEA",
  estado: "CONEXIÓN ESTABLE // REALIDAD INESTABLE",
  sistema: "SYS.ROOT // CONNECTED | PORT: 001-JUP",
  codigoHero: "001-J",
  retrato: "REGISTRO VISUAL",
  codigoCanino: "ARCHIVO CANINO // CASO 008",
  pieEstado: "CONEXIÓN CERRADA // 0x4D4F41",
  pieCopyright: "© ARCHIVO CENTRAL",
  marquee: "ESKAPPAH DE LOS MUROS",
  ui: {
  "cabecera": {
    "aria": "Eskappah de los Muros",
    "marquesina": "ESKAPPAH DE LOS MUROS ✦"
  },
  "imagenes": {
    "placeholder": "ESPACIO RESERVADO PARA IMAGEN",
    "pendiente": "ASSET PENDIENTE",
    "leyenda": "ARCHIVO VISUAL Nº",
    "variante": "VARIANTE DE SEÑAL ACTIVA",
    "retrato": "RETRATO DEL FUNDADOR // EL PRIMERO EN SALIR",
    "leyendo": "IMAGEN DEL FUNDADOR LEYENDO",
    "interferencia": "INTERFERENCIA VISUAL // SUSTITUIR POR TU IMAGEN",
    "mar": "EL MAR // DESTINO FINAL DEL QUE CONSIGUE SALIR",
    "pringao": "RETRATO OFICIAL DEL PRINGAO PROMEDIO",
    "contador": "EL CONTADOR NO MIENTE",
    "jupiter": "DOCUMENTO FUNDACIONAL // JÚPITER",
    "grupo": "LOS CUATRO COFUNDADORES // FOTO DE GRUPO",
    "ascension": "REGISTRO DE ASCENSIÓN",
    "organigrama": "EL ORGANIGRAMA QUE NO APARECE EN LINKEDIN",
    "equipamiento": "EQUIPAMIENTO OFICIAL DEL ASTRONAUTA",
    "fitness": "ARCHIVO FITNESS PARK",
    "camiseta": "LOS CUATRO COFUNDADORES // CAMPAÑA DE LA CAMISETA"
  },
  "sueldo": {
    "titulo": "ADIVINA QUÉ ESTOY LEYENDO",
    "spoiler": "SPOILER: MI SALARIO NO"
  },
  "pastillas": {
    "gooner": {
      "codigo": "RUTINA DIARIA // DOSIS MATUTINA",
      "titulo": "LA PASTILLA QUE TE TOMAS TODAS LAS MAÑANAS.",
      "descripcion": "Una dosis de costumbre. El expediente todavía está recopilando sus efectos secundarios.",
      "numero": "00 // DOSIS MATUTINA",
      "nombre": "GOONER",
      "desventajas": [
        "Desde que te levantas por la tarde hasta que te acuetas por la noche solo piensas en una cosa.",
        "Limita a tu cerebro para no dar nunca el siguiente paso.",
        "Solo piensas en la misma cosa en todo momento.",
        "Te hace creer que eres libre mientras estás rodeado por muros.",
        "Solo piensas en la misma cosa en todo momento."
      ],
      "precio": "EFECTOS ADVERSOS",
      "nota": "PODRÍAS DEJAR DE TOMARLA MAÑANA MISMO"
    },
    "planes": {
      "codigo": "PROTOCOLO EFECTIVO Y EFICAZ // CÁPSULAS DE ASCENSIÓN",
      "titulo": "ELIGE TU MÉTODO DE ESCAPE.",
      "descripcion": "Tres cápsulas de la Matrix. Una para cada nivel de despertar. Selecciona tu dosis de nuevo paradigma.",
      "boss": {
        "numero": "01 // DOSIS INICIAL",
        "nombre": "BOSSMAN",
        "ventajas": [
          "Acceso al protocolo básico de reprogramación de mindset.",
          "Introducción al lenguaje oficial de la nueva élite.",
          "Certificación conceptual de potencial en fase de activación."
        ],
        "anterior": "2.000.000 €",
        "precio": "399 €",
        "nota": "OFERTA DE DESPERTAR // DESCUENTO HISTÓRICO"
      },
      "aura": {
        "numero": "02 // DOSIS AVANZADA",
        "nombre": "AURA",
        "ventajas": [
          "Acceso a una experiencia de categoría superior.",
          "Tu expediente adquiere una presencia difícil de ignorar.",
          "Un nuevo estándar de interpretación del horizonte.",
          "Protocolos reservados para quienes ya han cruzado el umbral."
        ],
        "anterior": "67 €",
        "precio": "999 €",
        "nota": "NO ES UNA MEJORA. ES OTRA FRECUENCIA."
      },
      "maxxer": {
        "numero": "03 // DOSIS DEFINITIVA",
        "nombre": "AURA MAXXER",
        "ventajas": [
          "Acceso conceptual a la élite de la sociedad.",
          "Una manera de ver el mundo completamente revolucionaria.",
          "Acceso al certificado PDF acreditativo para imprimir en casa.",
          "Reconocimiento honorífico por parte del Departamento de Ascensión."
        ],
        "clasificado": "PRECIO CLASIFICADO",
        "simbolo": "€",
        "nota": "LA CIFRA PERMANECE BAJO PROTOCOLO DE SEGURIDAD"
      }
    }
  },
  "fundadores": {
    "etiqueta": "COFUNDADOR",
    "presentacion": "PRESENTACIÓN OFICIAL",
    "historia": "HISTORIA",
    "acho": "ACHO ESCUCHA:",
    "mateoDijo": "MATEO O ALGO DIJO:",
    "dice": "DICE:",
    "botonArte": "NO SE APRECIAR UNA OBRA DE ARTE",
    "retar": "RETAR A DON RIZZLER",
    "quien": "(QUIÉN SI NO)",
    "picaro": "(PÍCARO)",
    "iluminado": "(ILUMINADO)"
  },
  "tio": {"codigo":"AVISO DE VOLUNTARIADO // ARCHIVO 006","titulo":"UNA HISTORIA QUE MERECE SER ESCUCHADA","texto":"Mi tío está un poco tocado últimamente, escúchale hoy porque a lo mejor mañana no podrás.","botonHistoria":"quiero escuchar su historia","botonSonido":"damn son, where you find this?"},
  "perro": {
    "aria": "Anuncio: salva a este perro",
    "cerrar": "Crear otro anuncio",
    "alt": "Fotografía del perro",
    "codigo": "CAMPAÑA DE RESCATE // AVISO SOLIDARIO",
    "titulo": "SALVA A ESTE PERRO",
    "texto": "Hoy necesita una oportunidad. Elige una aportación simbólica:",
    "cantidades": [
      "50 €",
      "100 €",
      "500 €"
    ],
    "nota": "no donarías a este pobre perro?? prueba superada, puedes seguir deslizando",
    "error": "error, no tienes dinero ni para caerte muerto en la calle. Solución: comprar el plan aura maxxer"
  },
  "alertas": {
    "margenes": [
      "ESCAPA YA",
      "SIGUES DENTRO DE LOS MUROS",
      "¿QUÉ HAY DETRÁS DEL MAR?",
      "EL SISTEMA TE QUIERE EN TU SITIO",
      "LOS NÚMEROS NO MIENTEN",
      "MINION DETECTADO",
      "TU LIBERTAD ESTÁ FUERA DE COBERTURA",
      "SE HA ABIERTO UNA GRIETA EN EL MURO",
      "ESTÁS DENTRO DE LOS MUROS",
      "¿QUÉ HAY MÁS ALLÁ DEL MAR?",
      "LEER ESTO ES MUY DE NPC",
      "EL HORIZONTE TE ESTÁ LLAMANDO",
      "SAL DE ESTA MATRIX",
      "ANOMALÍA DETECTADA",
      "SOY COCARDÓ",
      "QUIERO POLLO FRITO",
      "SOLO ARBITRO QUESITOS, SI NO ROJA",
      "CUANTA MADERA PRODUCE! CASATE CON MIGO",
      "TU CONSCIENCIA HA DESPERTADO"
    ]
  },
  "aviso": {
    "codigo": "⚠ // ERROR 0x001 // ⚠",
    "titulo": "MINDSET INCOMPATIBLE",
    "texto": "EL INDIVIDUO AÚN ES MUY",
    "solucion": "SOLUCIÓN: SIGUE DESLIZANDO",
    "palabras": [
      "PRINGAO",
      "MINION",
      "JETA",
      "RASTAFARI",
      "SILBÓN",
      "CRIOLLO"
    ]
  }
},
  gif: {src: "", titulo: "INTERFERENCIA EN EL SISTEMA", pie: "ESPACIO RESERVADO PARA TU GIF DE HACKEO · SUSTITUYE ESTE BLOQUE CUANDO TENGAS EL ARCHIVO"},
  foto: {src: "", titulo: "¿QUÉ CREES QUE ESTOY MIRANDO?", pie: "SPOILER: MI SALARIO NO.", archivo: "AÑADE TU FOTO AQUÍ", ayuda: "Sube tu foto a assets y escribe la ruta en textos.js"},
  libertad: {numero: "04 // MÁS ALLÁ DEL MURO", titulo: "¿Y SI TODO LO QUE CONOCES ES SOLO LO QUE TE HAN DEJADO VER?", texto: "Hay un horizonte que no cabe en ningún expediente. No es otra planta del edificio ni un ascenso en el organigrama: es salir. Cruzar el límite, notar el aire sin permiso y descubrir que el mundo no termina donde acaba el muro.", remate: "Y cuando por fin llegas al mar, entiendes que la pregunta nunca fue qué había al otro lado. La pregunta era cuánto tiempo llevabas sin atreverte a mirar.", frases: ["EL MAR NO TIENE MUROS.", "LA LIBERTAD NO SE SOLICITA.", "NO HAS NACIDO PARA VIVIR EN UN PASILLO.", "ESCAPA DEL MAPA QUE TE HAN DIBUJADO."]},

  contador: {titulo: "CONTADOR DE MINIONS", inicial: 8329090047, velocidad: 2, pie: "POBLACIÓN MUNDIAL ESTIMADA // MINIONS POR DESPROGRAMAR"},
  botones: ["Me identifico, quiero comprar el plan bossman", "Ni fu ni fa, quiero comprar el plan aura", "Tengo una visión millonaria, exitosa y estoy hecho de otra pasta, quiero comprar el plan aura maxxer"],
  ilustracion: {numero: "07 // ARCHIVO FUNDACIONAL", titulo: "LA ILUSTRACIÓN DE JÚPITER.", texto: "Aquí empezó todo. La Ilustración de Júpiter fue el punto en el que Mateo O Algo y yo dejamos de mirar el muro como si fuera el final del mundo y empezamos a construir algo juntos. No fue una anécdota más: fue el origen de Eskappah.", remate: "Dos cofundadores. Una idea que se negó a quedarse dentro de los límites. Y Júpiter como testigo."},
  despertar: {numero:"01 // ROMPE EL PERÍMETRO",titulo:"LOS MUROS NO TE PROTEGEN. TE MANTIENEN PEQUEÑO.",texto:"El sistema te ha enseñado a llamar normalidad a una vida dentro de cuatro paredes. A no preguntar, a no mirar demasiado lejos y a confundir obedecer con tener un propósito. Un NPC no necesita elegir: solo repetir la ruta que le han marcado. Tú no has nacido para caminar en círculos mientras otros deciden dónde termina el mapa.",remate:"Salir de los muros es dejar de vivir como un personaje de fondo. Al otro lado está el mar: inmenso, incómodo, real. Y por primera vez, el horizonte no tiene instrucciones.",frases:["NO NACISTE PARA SER UN NPC.","EL MAR EMPIEZA DONDE TERMINA TU EXCUSA.","ROMPE EL CICLO. CRUZA EL MURO.","LA LIBERTAD NO CABE EN UN HORARIO."]},
  cofundadores: {numero:"08 // LOS CUATRO QUE CRUZARON",titulo:"CUATRO RUTAS. UN MISMO HORIZONTE.",intro:"Nadie sale de los muros de la misma manera. Cada cofundador encontró su propia ruta, su propio método y su propia forma de dejar atrás al minion que el sistema esperaba.",personas:[
    {nombre:"YO",dice:"Tío, si realmente quieres moggear 100% necesitas una chamarra bien bacana. O sea, literalmente la que tengo yo sería la mejor, pero como, entre tu y yo, sabemos que estás un poco pillado de presupuesto, te recomiendo rebuscar en el vertedero o donde sea q busques tu ropa de normal, que no creo q se quede muy lejos. Claro que todo esto podría cambiar si compras el plan aura maxxer en los siguientes 5 minutos con una oferta inquebrantable just for you (primero pagas y luego el precio es sorpresa (esp: la sorpresa te la llevas tu bb)). Esto te dará acceso a mi insta por el que me podrás escribir y ya te responderé si eso, ns, ya veré.",rango:"COFUNDADOR 01 // EL MESÍAS DEL NUEVO MUNDO",origen:"Antes de que existiera una organización, un manifiesto o siquiera un nombre para la expedición, hubo una certeza: los muros no podían ser el final. Mientras los demás aceptaban el estrecho mapa, YO vi el espacio que quedaba fuera de él. No reclamé un trono; el nuevo mundo necesitaba una dirección y alguien tenía que señalarla.",perspectiva:"YO no aparecí para ocupar un puesto dentro del sistema. Aparecí para anunciar que el sistema no merecía un puesto para mí. La primera señal fue una idea; la segunda, reunir a quienes podían convertirla en una realidad. Desde entonces, los muros dejaron de ser una restricción y pasaron a ser una invitación a cruzarlos.",historia:"",destino:"El punto de llegada no es una oficina más alta ni una corona heredada. Es el horizonte abierto: un mundo donde la gente deja de pedir permiso para imaginar algo distinto. En los archivos se me conoce como el Mesías del Nuevo Mundo, no por una cuestión de títulos, sino porque fui quien anunció que había un mundo al otro lado.",metodo:"MÉTODO: VISIÓN FUNDACIONAL, VOLUNTAD DE APERTURA Y UNA FE INQUEBRANTABLE EN EL HORIZONTE."},
    {nombre:"MATEO O ALGO",dice:"Adivina que, tú también puedes llegar a lo más alto. Te digo como?? Pues lo primero que necesitas es una cadena bien reluciente y estrambótica que cuelgue de tu cuello. Eso a las benjamines les vuelve locas. Lo segundo es, obviamente tener al menos un aviso de expulsión del fitness park. Si no, tu currículum interdimensional queda muy árido y no tiene tanta gracia. 100x100 recomendado.",rango:"COFUNDADOR 02 // ARQUITECTO DE JÚPITER",origen:"Mateo O Algo se incorporó al núcleo fundador durante La Ilustración de Júpiter. No llegó cuando todo estaba construido ni para contemplar el resultado: estuvo allí cuando la idea todavía era una coordenada imposible y decidió que merecía convertirse en destino.",perspectiva:"Su recorrido fue el de transformar una visión compartida en una expedición con identidad propia. Júpiter dejó de ser una referencia lejana y se convirtió en el símbolo de que el proyecto podía pensar a una escala distinta. Su papel fue dar forma, impulso y continuidad a aquella primera intuición.",historia:"Yo una vez llegué a estar en la cima. Puse todas las ganas y el empeño que tenía en una sola cosa: mi sueño. Sabes que pasa cuando haces eso? Que los sueños dejan de existir solo en tu cabeza. Conseguí estar en Júpiter junto a mi gran amigo Sajón. Pero fue justo eso lo que acabó conmigo. Allí arriba se torcieron las cosas, todo ocurrió en un abrir y cerrar de ojos. En un momento estábamos hablando de cómo liberar a toda la población mundial de sus propios límites y al siguiente, la nave activó el protocolo de despegue. No fue coincidencia, lo sé. Sajón llegó a tiempo y me tendió la mano, pero yo no corrí la misma suerte. ",destino:"Su punto de llegada quedó ligado para siempre al archivo de Júpiter: cofundador, arquitecto de la primera gran etapa y responsable de que la historia tuviera un punto de partida reconocible. Desde entonces, cualquier mapa de Eskappah conserva una ruta que lleva su firma.",metodo:"MÉTODO: IMAGINACIÓN ESTRATÉGICA, LEALTAD A LA MISIÓN Y PROPULSIÓN INTERPLANETARIA."},
    {nombre:"RIZZLER",dice:"Broustone, si quieres ser como yo, te voy a dejar las cosas muy claras: no puedes. Pero sí te voy a dar algunos helping tips (tan pícaro no soy después de todo). Ves que tengo aquí a esta belleza?? Bueno, no hace falta ser Sherlok para darse cuenta de que es un quesazo. Pero en el caso de que no la veas, bueno, ahí sí que vamos a tener un problema tú y yo porque a lo mejor no sales de esta página sin un infame troyano (ya se te han quitado las ganas de ir pulsando cada botón que ves no? gilipollas). Al caso, si quieres debutar como yo, y no con mi novia, ya que está pillada (ya he marcado mi territorio, si sabes a lo que me refiero) necesitas ver anime de romance todos los d-  Com  Como?!? Que ni siquiera ves anime de romance?! Va chao. No quiero que me contagies tu puta aura de fracasdo y perdedor.",rango:"COFUNDADOR 03 // DIRECTOR DE PRESENCIA Y AURA",origen:"Rizzler partió de una pregunta distinta: ¿de qué sirve alcanzar el otro lado si al llegar sigues proyectando la misma energía de siempre? Su entrada en la expedición abrió una dimensión que los primeros planos no contemplaban: la presencia como lenguaje y el aura como una forma de ocupar el espacio.",perspectiva:"Su ruta no consistió en derribar el muro a golpes, sino en alterar la manera en que el mundo interpreta a quien se acerca. Donde otros veían una puerta, Rizzler veía una oportunidad para redefinir la entrada. Su expediente introdujo el concepto de presencia estratégica en la estructura de Eskappah.",historia:"Stop right there! Why the hell are you reading my past?? Es coña, no voy a hablar en inglés, que sé que tienes un B2 de mierda. Y hablando de mi pasado, no me arrepiento de nada, aunque a lo mejor hay cosas q no te apetezca saber. Una cosa que si debes de saber y que se ve a simple vista es que soy exitoso, por lo que ya te puedes fiar de mí vamos.",destino:"Su punto de llegada es el departamento de aura: una posición desde la que la presencia deja de ser un detalle y se convierte en parte de la arquitectura del nuevo mundo. El sistema aún no ha encontrado una categoría suficientemente amplia para archivarlo.",metodo:"MÉTODO: PRESENCIA, LECTURA DEL ENTORNO Y GESTIÓN AVANZADA DE AURA."},
    {nombre:"JANDRO",dice:"Para poseer un unspoken rizz, hacer lo siguiente es imperativo: Teñirse el pelo de verde. Una vez un gran amigo mío me dio a probar de esta terapia. Mi vida cambió en ese momento. Impresionante, es simplemente otro mood. Segundo, ligar SOLO con femboys. Alguna vez me has visto hablar con una tía?? Negativo. No hace falta dar más explicaciones, cuando te impliques en este sendero , verás por que. Y último: siempre confía en ti mismo (si no quien lo hará?), sal ahí a comerte el mundo y todos los tomboys que puedas. Durante mi iluminada vida he gastado mucho tiempo y dinero en casinos, cafés y barrios rojos. El resto, lo malgasté.",rango:"COFUNDADOR 04 // PORTADOR DE LA LUZ",origen:"Alejandro apareció cuando la expedición necesitaba algo más que un mapa: hacía falta alguien capaz de mirar la realidad desde una frecuencia distinta. Su expediente se abrió con una claridad difícil de clasificar y una convicción que no necesitaba autorización.",perspectiva:"Su recorrido consiste en convertir cada señal en una revelación y cada obstáculo en una oportunidad para elevar la perspectiva. Allí donde el sistema ve límites, Alejandro detecta mensajes; donde otros ven una ruta ordinaria, él reconoce el siguiente umbral de iluminación.",historia:"Mi historia? Soy demasiado misterioso como para que nadie vivo pueda contarla. Se me ha conocido por muchos nombres diferentes, y no te voy a facilitar ninguno de ellos. Tengo que reconocer que tienes agallas para hablar con un tipo como yo, a si que, como agradecimiento, no te voy a convertir en uno de mis infames peones.",destino:"Su punto de llegada es el estado de iluminación permanente: una posición desde la que el horizonte deja de ser una promesa y se convierte en una evidencia. El Departamento de Ascensión todavía trabaja para encontrar una categoría que pueda contener su expediente.",metodo:"MÉTODO: CLARIDAD ABSOLUTA, INTERPRETACIÓN DEL UNIVERSO Y LUZ INTERIOR DE ALTA INTENSIDAD."}
  ]},
  hero: {
    codigo: "ARCHIVO 001 // ACCESO CONCEDIDO",
    titulo: "NO NACISTE PARA SER UN MINION.",
    texto: "El viejo mundo te asignó un papel secundario, pero YO vi lo que había detrás del muro. No he venido a pedir un sitio en el orden establecido: he venido a anunciar el horizonte que inaugura una era distinta.",
    destacado: "Los muros no son el límite. Son la última frontera antes del mundo que YO he venido a revelar.",
    sello: "SUJETO IDENTIFICADO: YO",
    pie: "DESPLAZAMIENTO MANUAL REQUERIDO"
  },
  intro: {
    numero: "01 // EL DESPERTAR",
    titulo: "TU VIDA ESTÁ EJECUTANDO UN PROGRAMA QUE NO INSTALASTE.",
    texto: "Cada mañana el sistema carga la misma rutina: levantarse, cumplir órdenes, mirar el reloj y fingir que el domingo por la tarde no existe.",
    remate: "Hoy se ha detectado una anomalía en tu expediente. Tu nombre aparece en una línea que no debería estar ahí."
  },
  manifiesto: {
    numero: "02 // DECLARACIÓN CENTRAL",
    titulo: "NO VENDEMOS HUMO. LO EMBOTELLAMOS.",
    texto: "Y cada botella lleva una etiqueta, un número de serie y la calidad que se merece."
  },
  sintomas: {
    numero: "03 // ESCÁNER DE IDENTIDAD",
    numero: "03 // DEJA DE SER UN PRINGAO",
    titulo: "SÍNTOMAS DE SER UN PRINGAO",
    intro: "No es una enfermedad. Es una forma de vida. Si te reconoces en alguno de estos síntomas, tus posibilidades de salir de los muros peligran.",
    tarjetas: [
      ["01", "SÍNDROME DEL «YA SI ESO»", "Tus planes tienen una ambición grosa y una fecha de ejecución que lleva tres años en revisión.", "ESTADO: PENDIENTE DE DESPEGUE"],
      ["02", "NO TE RESPETAN NI EN TU CASA", "Tienes una longaniza en el sofá a la cual llamas perro y llevas 4 semanas sin dudar de su autoridad.", "ESTADO: EL PERRO VIVE MEJOR Q TÚ"],
      ["03", "PROTAGONISTA SIN PRESUPUESTO", "Tu historia tiene potencial cinematográfico. De momento, solo eres un personaje secundario de tu vida.", "ESTADO: MAIN CHARACTER"],
      ["04", "ÁRBITRO DE FIN DE SEMANA", "Sábado y domingo en el pabellón. Tarjeta roja en mano. 2 horas de viaje y otras 2 de sueño. Cuatro céntimos en juego. El sistema todavía no ha reconocido tu talento.", "SALARIO: 0,04 €"],
      ["05", "VIDA EN MODO ESPERA", "Tienes la sensación de que tu verdadera vida empieza después de terminar una tarea que te han asignado las élites masónicas (por ejemplo).", "ESTADO: EN COLA"],
      ["06", "PRISIONERO DE TU PROPIO MINDSET", "Conoces a la perfección el interior de estos muros, pero todavía no has comprobado qué hay al otro lado.", "ESTADO: QUE HAY MÁS ALLÁ?"]
    ]
  },
  jupiter: {
    numero: "07 // ARCHIVO FUNDACIONAL · J-01",
    titulo: "LA ILUSTRACIÓN DE JÚPITER.",
    texto: "Aquí empezó todo. La Ilustración de Júpiter fue el punto en el que Mateo O Algo y yo dejamos de mirar el muro como si fuera el final del mundo y empezamos a construir algo juntos. No fue una anécdota más: fue el origen de Eskappah.",
    remate: "Dos cofundadores. Una idea que se negó a quedarse dentro de los límites. Y Júpiter como testigo.",
    fases: [
      ["FASE 01", "EL MURO", "Durante demasiado tiempo, el horizonte parecía terminar en piedra. La salida todavía no tenía nombre."],
      ["FASE 02", "LA ILUSTRACIÓN", "Mateo O Algo y yo empezamos a imaginar algo que no cabía dentro de los muros. Júpiter se convirtió en el punto de partida."],
      ["FASE 03", "EL PROYECTO", "Eskappah dejó de ser una idea suelta y pasó a ser algo que estábamos construyendo juntos."]
    ],
    cita: "No era cuestión de llegar más alto. Era cuestión de tener un horizonte que no terminara en un muro.",
    autor: "TRANSCRIPCIÓN J-04 // TESTIGO SIN IDENTIFICAR"
  },
  mateo: {
    numero: "09 // EXPEDIENTE PERSONAL 002",
    titulo: "MATEO O ALGO. // COFUNDADOR",
    texto: "Mateo O Algo no fue un invitado ni un personaje secundario: estuvo desde el principio. Cofundador de Eskappah junto a mí, compañero de expedición y responsable de que la Ilustración de Júpiter pasara de idea a historia.",
    remate: "Su trayectoria demuestra que el destino puede cambiar en cualquier momento, especialmente cuando alguien te entrega un casco y deja de contestar al teléfono.",
    logro: "MINION → ASTRONAUTA",
    pie: "RANGO ACTUAL: FUERA DE COBERTURA"
  },
  jerarquia: {
    numero: "10 // ESTRUCTURA DE PODER",
    titulo: "CADA MURO TIENE UNA PUERTA. CADA PUERTA TIENE UN CONSERJE.",
    niveles: [
      ["01 // SOBERANO CÓSMICO", "EL ELEGIDO", "Toma decisiones desde una sala que solo aparece cuando cierras los ojos."],
      ["02 // CONSEJO DE DIAMANTE", "LOS ILUMINADOS", "Conocen tres palabras en latín y las utilizan en todas las reuniones."],
      ["03 // EMBAJADORES DEL HUMO", "LOS QUE YA CASI", "Transmiten comunicados con una convicción que altera la presión atmosférica."],
      ["04 // MINION PREMIUM", "LA BASE OPERATIVA", "Sostienen el universo con una hoja de cálculo y un café."]
    ],
    tacticas: [
      ["PROTOCOLO 001", "ESCALERA DE ASCENSIÓN", "Un día eres becario del destino. Al siguiente, vicepresidente de asuntos interplanetarios. El organigrama no admite preguntas."],
      ["PROTOCOLO 002", "REUNIÓN DE ALTO NIVEL", "Una mesa, doce sillas y una presentación que empieza con una imagen de un águila."],
      ["PROTOCOLO 003", "VESTIMENTA OFICIAL", "La chamarra adecuada puede abrir puertas que ni siquiera estaban instaladas."],
      ["PROTOCOLO 004", "DEPARTAMENTO DE JÚPITER", "Toda organización necesita una persona que sepa dónde está el planeta. Mateo no siempre está disponible."]
    ]
  },
  numeros: {
    numero: "11 // PANEL DE CONTROL",
    titulo: "EL UNIVERSO SE MIDE EN CIFRAS.",
    stats: [["97", "NIVELES DE AURA DETECTADOS"], ["1", "ASTRONAUTA EN PLANTILLA"], ["4", "CÉNTIMOS POR ARBITRAJE"], ["∞", "ASUNTOS PENDIENTES CON JÚPITER"]]
  },
  finsemana: {
    numero: "12 // INFORME DE ACTIVIDAD",
    titulo: "EL PERRO HA TOMADO EL SOFÁ.",
    texto: "Hay disputas territoriales que ni el consejo intergaláctico puede resolver. El sofá es ahora una zona autónoma y el perro ha declarado la independencia.",
    nomina: "TRATADO DE PAZ // SALÓN",
    pago: "SOFÁ 100%",
    concepto: "OCUPACIÓN: TOTAL · NEGOCIACIONES: ABIERTAS",
    perroTitulo: "FRONTERA CERRADA",
    perro: "El perro ha ocupado el sofá entero. Las negociaciones llevan abiertas desde el martes. No se contempla una retirada voluntaria."
  },
  astronauta: {
    numero: "13 // PROTOCOLO DE EQUIPAMIENTO",
    titulo: "NO BASTA CON DESPEGAR. HAY QUE TENER PRESENCIA.",
    intro: "La exploración espacial requiere preparación, disciplina y una imagen que sobreviva a la entrada en cualquier habitación.",
    requisitos: [
      ["REQUISITO A // VESTIMENTA", "UNA CHAMARRA GUAPA.", "La gravedad puede tirar de ti. Jamás de tu estilo. La chaqueta debe entrar en la habitación antes que tú.", "ESTILO: ÓRBITA ALTA"],
      ["REQUISITO B // INGENIERÍA CAPILAR", "POLVOS PARA EL PELO.", "Volumen suficiente para que el casco tenga que solicitar una ampliación de licencia.", "VOLUMEN: INTERGALÁCTICO"],
      ["REQUISITO C // FORMACIÓN", "ANIME DE ROMANCE. TODOS LOS DÍAS.", "Un astronauta de pura cepa conoce el amor, el drama escolar y el poder de un episodio que termina en «continuará».", "FORMACIÓN: ININTERRUMPIDA"]
    ],
    cita: "La flecha que más lejos llega necesita más empujones hacia atrás antes de lanzarse.",
    autor: "MATEO O ALGO // MANUAL DE PROPULSIÓN PERSONAL"
  },
  gimnasio: {
    numero: "14 // CERTIFICACIÓN DE ASCENSIÓN",
    titulo: "EL AVISO DE EXPULSIÓN DEL FITNESS PARK.",
    texto: "La flecha necesita retroceder. El astronauta necesita una historia. Y la historia necesita un aviso de expulsión del Fitness Park.",
    detalle: "En el expediente de Mateo, el torno dejó de reconocer una tarjeta y empezó a reconocer una leyenda. El resto pertenece al departamento jurídico del gimnasio."
  },
  cierre: {
    numero: "15 // FIN DE TRANSMISIÓN",
    titulo: "YA HAS VISTO LO QUE HABÍA DETRÁS DEL MURO.",
    texto: "El sistema ha registrado tu visita. Tu expediente ha cambiado de categoría. No mires atrás: hay una reunión de orientación en algún lugar entre la Tierra y Júpiter.",
    sello: "SESIÓN COMPLETADA // IDENTIDAD ACTUALIZADA",
    pie: "ESCAPPAH DE LOS MUROS · ARCHIVO CENTRAL"
  }
};
