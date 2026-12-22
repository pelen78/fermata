// Catálogo de Fermata. Se conserva la numeración de las fichas y los títulos originales.
const ERAS = [
  {
    id: 'medieval',
    name: 'Medieval',
    years: '500-1400',
    c: '#6b5c8a',
    desc: 'Imagina que toda la música del mundo son monjes cantando en una iglesia oscura, sin instrumentos, todos en la misma melodía. Eso era el canto gregoriano. Con el tiempo alguien tuvo la idea de cantar dos melodías diferentes al mismo tiempo. También fue aquí donde por primera vez aprendimos a \u201cescribir\u201d música en papel, aunque todavía de forma muy básica, como garabatos musicales llamados neumas.',
    caract: [
      'Monjes cantando en iglesias',
      'Una sola melod\xEDa (sin armon\xEDas)',
      'Poco a poco surgen 2 y 3 voces juntas',
      'Primera forma de escribir m\xFAsica',
      'Solo al servicio de la Iglesia',
    ],
    comp: [
      {
        n: 'Hildegard von Bingen',
        y: '1098-1179',
        note: 'Monja alemana que compon\xEDa m\xFAsica como si fueran visiones divinas. Una de las primeras compositoras de la historia con nombre conocido.',
        yt: 'https://www.youtube.com/results?search_query=Hildegard+von+Bingen+composer+classical+music',
        sp: 'https://open.spotify.com/search/Hildegard%20von%20Bingen%20composer%20classical%20music',
      },
      {
        n: 'P\xE9rotin',
        y: 'c. 1160-1220',
        note: 'Fue el primero en hacer que 3 y 4 voces cantaran juntas de forma organizada. En su \xE9poca eso era tan radical como el rock en los a\xF1os 50.',
        yt: 'https://www.youtube.com/results?search_query=P%C3%A9rotin+composer+classical+music',
        sp: 'https://open.spotify.com/search/P%C3%A9rotin%20composer%20classical%20music',
      },
      {
        n: 'Guillaume de Machaut',
        y: 'c. 1300-1377',
        note: 'El compositor más importante de su siglo. Escribió la primera misa completa hecha por una sola persona. Antes, eso lo hacían grupos anónimos.',
        yt: 'https://www.youtube.com/results?search_query=Guillaume+de+Machaut+composer+classical+music',
        sp: 'https://open.spotify.com/search/Guillaume%20de%20Machaut%20composer%20classical%20music',
      },
    ],
  },
  {
    id: 'renac',
    name: 'Renacimiento',
    years: '1400-1600',
    c: '#7a6040',
    desc: 'La música salió de las iglesias y empezó a hablar de amor, de la naturaleza y de la vida diaria. Las voces cantaban juntas y cada una seguía su propia melodía. Y ocurrió algo enorme: en 1501 se imprimía el primer libro de música. Por primera vez cualquiera podía comprar una canción y tocarla en casa. La música dejó de ser solo para la Iglesia.',
    caract: [
      'La m\xFAsica habla de amor y vida cotidiana',
      'Varias voces con melodias distintas',
      'Nacen los primeros instrumentos solistas',
      'Se imprime m\xFAsica por primera vez (1501)',
      'Ya no es solo para la Iglesia',
    ],
    comp: [
      {
        n: 'Josquin des Prez',
        y: 'c. 1450-1521',
        note: 'El mejor compositor de su \xE9poca, sin discusi\xF3n. Hasta Mart\xEDn Lutero dij\xF3 que era \u201cel se\xF1or de las notas\u201d. Hac\xEDa que la m\xFAsica sonara a emoci\xF3n pura.',
        yt: 'https://www.youtube.com/results?search_query=Josquin+des+Prez+composer+classical+music',
        sp: 'https://open.spotify.com/search/Josquin%20des%20Prez%20composer%20classical%20music',
      },
      {
        n: 'Giovanni Palestrina',
        y: 'c. 1525-1594',
        note: 'El compositor oficial del Vaticano. Su m\xFAsica sonaba tan limpia y perfecta que se convirti\xF3 en el est\xE1ndar de c\xF3mo deb\xEDa sonar la Iglesia Cat\xF3lica.',
        yt: 'https://www.youtube.com/results?search_query=Giovanni+Palestrina+composer+classical+music',
        sp: 'https://open.spotify.com/search/Giovanni%20Palestrina%20composer%20classical%20music',
      },
      {
        n: 'Thomas Tallis',
        y: 'c. 1505-1585',
        note: 'Compuso una pieza para 40 voces cantando al mismo tiempo. No es un error: cuarenta voces diferentes, todas a la vez. Escucharla hoy sigue siendo impresionante.',
        yt: 'https://www.youtube.com/results?search_query=Thomas+Tallis+composer+classical+music',
        sp: 'https://open.spotify.com/search/Thomas%20Tallis%20composer%20classical%20music',
      },
    ],
  },
  {
    id: 'barroco',
    name: 'Barroco',
    years: '1600-1750',
    c: '#1a6b5c',
    desc: 'Piensa en una película de época con drama al máximo, vestuarios exagerados y emociones desbordadas. Así suena el Barroco. Aquí nació la ópera (sí, en este período). La música se llenó de adornos y los compositores competían por quién hacía algo más elaborado. Bach era tan preciso que parecía un matemático con notas. Vivaldi tan productivo que compuso más de 500 conciertos.',
    caract: [
      'Nace la \xF3pera (el teatro musical)',
      'M\xFAsica llena de adornos y drama',
      'Bach lleva la complejidad al l\xEDmite',
      'Vivaldi inventa el concierto para solista',
      'Grandes contrastes: suave vs. fuerte',
    ],
    comp: [
      {
        n: 'Johann Sebastian Bach',
        y: '1685-1750',
        note: 'El arquitecto de la m\xFAsica. Sus composiciones son tan perfectas que los matem\xE1ticos las estudian. Muri\xF3 casi olvidado y 80 a\xF1os despu\xE9s el mundo se dio cuenta de lo que hab\xEDa perdido.',
        yt: 'https://www.youtube.com/results?search_query=Johann+Sebastian+Bach+composer+classical+music',
        sp: 'https://open.spotify.com/search/Johann%20Sebastian%20Bach%20composer%20classical%20music',
      },
      {
        n: 'George Frideric Handel',
        y: '1685-1759',
        note: 'El rey del espect\xE1culo de su \xE9poca. Su Mes\xEDas (ese coro que todo el mundo conoce en Navidad) se sigue cantando en todo el mundo 280 a\xF1os despu\xE9s.',
        yt: 'https://www.youtube.com/results?search_query=George+Frideric+Handel+composer+classical+music',
        sp: 'https://open.spotify.com/search/George%20Frideric%20Handel%20composer%20classical%20music',
      },
      {
        n: 'Antonio Vivaldi',
        y: '1678-1741',
        note: 'Sacerdote pelirrojo veneciano que compuso más de 500 conciertos. Quizá ya conozcas uno de sus conciertos, La primavera, de Las cuatro estaciones.',
        yt: 'https://www.youtube.com/results?search_query=Antonio+Vivaldi+composer+classical+music',
        sp: 'https://open.spotify.com/search/Antonio%20Vivaldi%20composer%20classical%20music',
      },
      {
        n: 'Claudio Monteverdi',
        y: '1567-1643',
        note: 'Invent\xF3 la \xF3pera tal como la conocemos. Su obra L\u2019Orfeo de 1607 fue la primera vez que alguien cont\xF3 una historia completa cantada con orquesta.',
        yt: 'https://www.youtube.com/results?search_query=Claudio+Monteverdi+composer+classical+music',
        sp: 'https://open.spotify.com/search/Claudio%20Monteverdi%20composer%20classical%20music',
      },
    ],
  },
  {
    id: 'clasico',
    name: 'Cl\xE1sico',
    years: '1750-1820',
    c: '#2c5f8a',
    desc: 'Despu\xE9s de tanta decoraci\xF3n y drama barroco, alguien dijo: \u201cy si hacemos algo m\xE1s limpio y ordenado?\u201d. As\xED naci\xF3 el per\xEDodo Cl\xE1sico. La m\xFAsica se volvi\xF3 m\xE1s clara, equilibrada y f\xE1cil de seguir. Fue la \xE9poca dorada de Viena: Mozart, Haydn y Beethoven vivieron aqu\xED y cambiaron todo. Es la m\xFAsica que la gente imagina cuando piensa en \u201cm\xFAsica cl\xE1sica\u201d.',
    caract: [
      'M\xFAsica clara, sin tantos adornos',
      'Nace la sinfonía tal como la conocemos',
      'Reglas bien definidas de estructura',
      'Viena era la capital mundial de la m\xFAsica',
      'Mozart, Haydn y Beethoven vivieron aqu\xED',
    ],
    comp: [
      {
        n: 'Joseph Haydn',
        y: '1732-1809',
        note: 'Le llaman \u201cPap\xE1 Haydn\u201d porque practic\xE1mente invent\xF3 la sinfonía moderna. Compuso 104 y cada una era diferente. Fue maestro de Mozart y de Beethoven.',
        yt: 'https://www.youtube.com/results?search_query=Joseph+Haydn+composer+classical+music',
        sp: 'https://open.spotify.com/search/Joseph%20Haydn%20composer%20classical%20music',
      },
      {
        n: 'Wolfgang Amadeus Mozart',
        y: '1756-1791',
        note: 'A los 5 años ya compon\xEDa. A los 35 ya estaba muerto. En ese tiempo cre\xF3 m\xE1s de 600 obras maestras. Muchos lo consideran simplemente el mejor m\xFAsico que ha existido.',
        yt: 'https://www.youtube.com/results?search_query=Wolfgang+Amadeus+Mozart+composer+classical+music',
        sp: 'https://open.spotify.com/search/Wolfgang%20Amadeus%20Mozart%20composer%20classical%20music',
      },
      {
        n: 'Ludwig van Beethoven',
        y: '1770-1827',
        note: 'Fue perdiendo la audici\xF3n poco a poco, y cuando era completamente sordo compuso su 9\xAA Sinfonía, una de las obras m\xE1s grandes de la historia. Nunca la escuch\xF3.',
        yt: 'https://www.youtube.com/results?search_query=Ludwig+van+Beethoven+composer+classical+music',
        sp: 'https://open.spotify.com/search/Ludwig%20van%20Beethoven%20composer%20classical%20music',
      },
      {
        n: 'Luigi Boccherini',
        y: '1743-1805',
        note: 'El representante italiano en una \xE9poca dominada por austriacos y alemanes. Su Minueto es tan reconocible que lo has escuchado en pel\xEDculas sin saber que era \xE9l.',
        yt: 'https://www.youtube.com/results?search_query=Luigi+Boccherini+composer+classical+music',
        sp: 'https://open.spotify.com/search/Luigi%20Boccherini%20composer%20classical%20music',
      },
    ],
  },
  {
    id: 'romantico',
    name: 'Rom\xE1ntico',
    years: '1820-1900',
    c: '#8a2c2c',
    desc: 'Si el per\xEDodo Cl\xE1sico era elegante y ordenado, el Rom\xE1ntico fue todo lo contrario: emociones a flor de piel, dramas enormes y m\xFAsica que contaba historias. Las orquestas se hicieron gigantes. El piano se convirti\xF3 en el rey de los instrumentos. Los compositores quer\xEDan que su m\xFAsica te hiciera llorar, temblar o sentir que vol\xE1bas. Chopin te lleva al llanto. Wagner te agota de drama. Tchaikovsky te pone a bailar.',
    caract: [
      'Las emociones mandan, no las reglas',
      'Orquestas con m\xE1s de 100 m\xFAsicos',
      'M\xFAsica que cuenta historias sin palabras',
      'El piano como instrumento estrella',
      'Wagner inventa personajes musicales',
      'Cada pa\xEDs crea su propio estilo musical',
    ],
    comp: [
      {
        n: 'Fr\xE9d\xE9ric Chopin',
        y: '1810-1849',
        note: 'Pol\xE1co que vivi\xF3 en Par\xEDs y casi nunca sali\xF3 de su piano. Cada nota que escribi\xF3 parece una emoci\xF3n humana. Si alguna vez lloraste escuchando un piano, probablemente era \xE9l.',
        yt: 'https://www.youtube.com/results?search_query=Fr%C3%A9d%C3%A9ric+Chopin+composer+classical+music',
        sp: 'https://open.spotify.com/search/Fr%C3%A9d%C3%A9ric%20Chopin%20composer%20classical%20music',
      },
      {
        n: 'Richard Wagner',
        y: '1813-1883',
        note: 'El m\xE1s pol\xE9mico de todos. Inventó las \xF3peras de 5 horas donde música, actuaci\xF3n y texto son una sola cosa. Amado u odiado, nadie lo ignoraba.',
        yt: 'https://www.youtube.com/results?search_query=Richard+Wagner+composer+classical+music',
        sp: 'https://open.spotify.com/search/Richard%20Wagner%20composer%20classical%20music',
      },
      {
        n: 'Piotr Tchaikovsky',
        y: '1840-1893',
        note: 'El ruso de las melodías irresistibles. Entre sus ballets más conocidos están El lago de los cisnes, El cascanueces y La bella durmiente.',
        yt: 'https://www.youtube.com/results?search_query=Piotr+Tchaikovsky+composer+classical+music',
        sp: 'https://open.spotify.com/search/Piotr%20Tchaikovsky%20composer%20classical%20music',
      },
      {
        n: 'Johannes Brahms',
        y: '1833-1897',
        note: 'El serio del grupo. Mientras todos se dejaban llevar por las emociones, Brahms manten\xEDa el orden y la estructura. Pero con una profundidad emocional que te parte el alma.',
        yt: 'https://www.youtube.com/results?search_query=Johannes+Brahms+composer+classical+music',
        sp: 'https://open.spotify.com/search/Johannes%20Brahms%20composer%20classical%20music',
      },
      {
        n: 'Franz Schubert',
        y: '1797-1828',
        note: 'Muri\xF3 a los 31 a\xF1os y dej\xF3 m\xE1s de 600 canciones escritas. Era tan prolífico que a veces olvidaba obras enteras y las encontraban a\xF1os despu\xE9s en cajones.',
        yt: 'https://www.youtube.com/results?search_query=Franz+Schubert+composer+classical+music',
        sp: 'https://open.spotify.com/search/Franz%20Schubert%20composer%20classical%20music',
      },
      {
        n: 'Franz Liszt',
        y: '1811-1886',
        note: 'El primer rockstar de la historia. Las mujeres se desmayaban en sus conciertos. Tocaba el piano con una velocidad y fuerza que nadie hab\xEDa visto antes. Inventó el recital de piano moderno.',
        yt: 'https://www.youtube.com/results?search_query=Franz+Liszt+composer+classical+music',
        sp: 'https://open.spotify.com/search/Franz%20Liszt%20composer%20classical%20music',
      },
    ],
  },
  {
    id: 'moderno',
    name: 'Moderno / S. XX',
    years: '1900-1990',
    c: '#3d3d3d',
    desc: 'Imagina que alguien llega y dice: \u201ctiremos a la basura las reglas de los últimos 400 años\u201d. Eso hizo el siglo XX con la música. Stravinsky estrenó una obra en 1913 que provocó una pelea en el teatro. Schoenberg decidió que ya no había notas \u201ccorrectas\u201d. Debussy hizo sonar la música como niebla. Y más tarde Glass y Pärt fueron al extremo opuesto: lo más simple posible.',
    caract: [
      'Se rompen las reglas de la armon\xEDa tradicional',
      'M\xFAsica que suena \u201crara\u201d a prop\xF3sito',
      'Impresionismo: evoca im\xE1genes y sensaciones',
      'Nace la m\xFAsica electr\xF3nica y concreta',
      'Minimalismo: menos es m\xE1s',
      'Cada compositor va por su propio camino',
    ],
    comp: [
      {
        n: 'Claude Debussy',
        y: '1862-1918',
        note: 'Hizo que la música sonara como pintar con acuarelas. En sus obras puedes fijarte en cómo cambia el sonido de los instrumentos. El Claro de luna es suyo.',
        yt: 'https://www.youtube.com/results?search_query=Claude+Debussy+composer+classical+music',
        sp: 'https://open.spotify.com/search/Claude%20Debussy%20composer%20classical%20music',
      },
      {
        n: 'Igor Stravinsky',
        y: '1882-1971',
        note: 'Su La Consagración de la Primavera (1913) provocó un escándalo tan grande que hubo peleas en el teatro el día del estreno. Hoy es una obra maestra incuestionable.',
        yt: 'https://www.youtube.com/results?search_query=Igor+Stravinsky+composer+classical+music',
        sp: 'https://open.spotify.com/search/Igor%20Stravinsky%20composer%20classical%20music',
      },
      {
        n: 'Arnold Schoenberg',
        y: '1874-1951',
        note: 'Decidi\xF3 que ninguna nota era m\xE1s importante que otra y cre\xF3 un sistema completamente nuevo. Su m\xFAsica es dif\xEDcil de escuchar, pero cambi\xF3 todo lo que vino despu\xE9s.',
        yt: 'https://www.youtube.com/results?search_query=Arnold+Schoenberg+composer+classical+music',
        sp: 'https://open.spotify.com/search/Arnold%20Schoenberg%20composer%20classical%20music',
      },
      {
        n: 'Dmitri Shostakovich',
        y: '1906-1975',
        note: 'Vivi\xF3 bajo Stalin y tuvo que componer con miedo constante. Su m\xFAsica es un diario secreto del sufrimiento de toda una naci\xF3n. Cada sinfonía es una historia.',
        yt: 'https://www.youtube.com/results?search_query=Dmitri+Shostakovich+composer+classical+music',
        sp: 'https://open.spotify.com/search/Dmitri%20Shostakovich%20composer%20classical%20music',
      },
      {
        n: 'Philip Glass',
        y: '1937-',
        note: 'Repite patrones simples una y otra vez hasta que algo mágico ocurre. Sus m\xFAsicas para pel\xEDculas (Koyaanisqatsi, The Hours) son hipn\xF3ticas. Escúchalo y lo entender\xE1s.',
        yt: 'https://www.youtube.com/results?search_query=Philip+Glass+composer+classical+music',
        sp: 'https://open.spotify.com/search/Philip%20Glass%20composer%20classical%20music',
      },
      {
        n: 'Arvo P\xE4rt',
        y: '1935-',
        note: 'Compositor estonio que crea m\xFAsica de una calma casi espiritual. Sus obras suenan como si el tiempo se detuviera. Perfectas para meditar o simplemente respirar.',
        yt: 'https://www.youtube.com/results?search_query=Arvo+P%C3%A4rt+composer+classical+music',
        sp: 'https://open.spotify.com/search/Arvo%20P%C3%A4rt%20composer%20classical%20music',
      },
    ],
  },
  {
    id: 'neocon',
    name: 'Neocl\xE1sico / Hoy',
    years: '1990-presente',
    c: '#a0522d',
    desc: 'Esta es la música clásica que ya escuchas sin saber que es clásica. Está en películas como Interstellar o Arrival, en playlists de estudio en Spotify, en series de Netflix. Compositores de hoy mezclan piano, cuerdas y electrónica para crear algo completamente nuevo. No necesitas saber nada de música para emocionarte con ella.',
    caract: [
      'M\xFAsica que ya escuchas en pel\xEDculas y series',
      'Piano + electr\xF3nica mezclados',
      'Sin reglas fijas: cada quien su estilo',
      'En Spotify igual que cualquier artista pop',
      'No necesitas formaci\xF3n para disfrutarla',
      'Es el puente entre lo cl\xE1sico y lo moderno',
    ],
    comp: [
      {
        n: 'Ludovico Einaudi',
        y: '1955-, Tur\xEDn, Italia',
        note: 'El compositor cl\xE1sico m\xE1s escuchado del mundo en streaming. Sus piezas de piano son el punto de entrada perfecto. Si no lo conoces, empieza por Nuvole Bianche.',
        yt: 'https://www.youtube.com/results?search_query=Ludovico+Einaudi+composer+classical+music',
        sp: 'https://open.spotify.com/search/Ludovico%20Einaudi%20composer%20classical%20music',
      },
      {
        n: 'Max Richter',
        y: '1966-, Hamelin, Alemania',
        note: 'Compuso Sleep: una obra de 8 horas dise\xF1ada para escuchar mientras duermes. Hizo un concierto nocturno en el que el p\xFAblico lleg\xF3 en pijama con camas incluidas.',
        yt: 'https://www.youtube.com/results?search_query=Max+Richter+composer+classical+music',
        sp: 'https://open.spotify.com/search/Max%20Richter%20composer%20classical%20music',
      },
      {
        n: 'Hans Zimmer',
        y: '1957-, Frankfurt, Alemania',
        note: 'El compositor de Interstellar, El Rey Le\xF3n, Gladiador, Dune y Oppenheimer. Probablemente ya tienes alguna de sus m\xFAsicas en tu cabeza ahora mismo.',
        yt: 'https://www.youtube.com/results?search_query=Hans+Zimmer+composer+classical+music',
        sp: 'https://open.spotify.com/search/Hans%20Zimmer%20composer%20classical%20music',
      },
      {
        n: 'Ólafur Arnalds',
        y: '1986-, Islandia',
        note: 'Islandés que mezcla piano y electrónica con una sensibilidad única. En su álbum re:member usó robots que tocan el piano de forma aleatoria. Cada vez suena diferente.',
        yt: 'https://www.youtube.com/results?search_query=%C3%93lafur+Arnalds+composer+classical+music',
        sp: 'https://open.spotify.com/search/%C3%93lafur%20Arnalds%20composer%20classical%20music',
      },
      {
        n: 'Nils Frahm',
        y: '1982-, Hamburgo, Alemania',
        note: 'Toca piano cl\xE1sico y sintetizadores al mismo tiempo, en vivo, sin separarlos. Sus conciertos son experiencias \xFAnicas. No entra en ninguna categor\xEDa y eso lo hace especial.',
        yt: 'https://www.youtube.com/results?search_query=Nils+Frahm+composer+classical+music',
        sp: 'https://open.spotify.com/search/Nils%20Frahm%20composer%20classical%20music',
      },
      {
        n: 'Johann Johannsson',
        y: '1969-2018, Reikiavik, Islandia',
        note: 'Compuso la banda sonora de Arrival y La teor\xEDa del todo. Muri\xF3 a los 48 a\xF1os. Su m\xFAsica tiene una melancol\xEDa que es dif\xEDcil de describir pero imposible de olvidar.',
        yt: 'https://www.youtube.com/results?search_query=Johann+Johannsson+composer+classical+music',
        sp: 'https://open.spotify.com/search/Johann%20Johannsson%20composer%20classical%20music',
      },
      {
        n: 'Ryuichi Sakamoto',
        y: '1952-2023, Tokio, Jap\xF3n',
        note: 'Japon\xE9s que fusion\xF3 Oriente y Occidente, cl\xE1sico y electr\xF3nico. Compuso Merry Christmas Mr. Lawrence. Su \xFAltimo \xE1lbum lo grab\xF3 sabiendo que se estaba muriendo.',
        yt: 'https://www.youtube.com/results?search_query=Ryuichi+Sakamoto+composer+classical+music',
        sp: 'https://open.spotify.com/search/Ryuichi%20Sakamoto%20composer%20classical%20music',
      },
      {
        n: 'Yann Tiersen',
        y: '1970-, Brest, Francia',
        note: 'Escribió la música de Amélie (2001) en unas semanas. Escucha cómo combina el acordeón, el piano y las cuerdas.',
        yt: 'https://www.youtube.com/results?search_query=Yann+Tiersen+composer+classical+music',
        sp: 'https://open.spotify.com/search/Yann%20Tiersen%20composer%20classical%20music',
      },
    ],
  },
];

const FORMAS = [
  {
    id: 'sinfonia',
    name: 'Sinfonía',
    sub: 'La gran obra para orquesta completa',
    desc: 'Una sinfonía es básicamente la obra más ambiciosa que puede escribir un compositor. Imagina más de 80 músicos tocando juntos durante 30 o 40 minutos, divididos en 4 partes llamadas movimientos. La primera suele ser enérgica. Después vienen una parte lenta, otra más ligera y el final. Es como una película sin palabras.',
    movs: [
      '1ª parte. Rápido y enérgico: arranca con fuerza, presenta las melodías principales. Aquí están los ta-ta-ta-TA de Beethoven.',
      '2ª parte. Lento y emotivo: el corazón de la sinfonía. Aquí es donde a la gente le da ganas de llorar.',
      '3ª parte. Juguetón o elegante: un respiro. La tensión baja, la música baila un poco.',
      '4ª parte. Rápido y conclusivo: el gran final. Todo se acelera y llega al cierre con energía.',
    ],
    tempos: [
      ['Largo', 'Muy lento, casi solemne', '= 40-60'],
      ['Adagio', 'Lento y expresivo', '= 60-66'],
      ['Andante', 'A paso tranquilo, como caminando', '= 76-108'],
      ['Moderato', 'Ni rápido ni lento', '= 108-120'],
      ['Allegro', 'Rápido y con vida', '= 120-156'],
      ['Presto', 'Muy rápido, casi frenético', '= 168-200'],
    ],
    example:
      'Ese ta-ta-ta-TA que todo el mundo conoce de Beethoven es solo el arranque de los primeros segundos. La Sinfonía nº5 completa dura 33 minutos y es un viaje del oscuro destino a la victoria total.',
    ejemplos: [
      {
        t: 'Sinfonía n.5 · Beethoven',
        d: 'Los 4 movimientos completos. Del destino oscuro a la victoria.',
        yt: 'https://www.youtube.com/results?search_query=Sinfon%C3%ADa+n.5+%E2%80%94+Beethoven+classical+music',
        sp: 'https://open.spotify.com/search/Sinfon%C3%ADa%20n.5%20%E2%80%94%20Beethoven%20classical%20music',
      },
      {
        t: 'Sinfonía n.9 Del Nuevo Mundo · Dvorak',
        d: 'La 2ª parte es una de las melodías más bellas que existen. La reconocerás.',
        yt: 'https://www.youtube.com/results?search_query=Sinfon%C3%ADa+n.9+Del+Nuevo+Mundo+%E2%80%94+Dvorak+classical+music',
        sp: 'https://open.spotify.com/search/Sinfon%C3%ADa%20n.9%20Del%20Nuevo%20Mundo%20%E2%80%94%20Dvorak%20classical%20music',
      },
      {
        t: 'Sinfonía n.40 · Mozart',
        d: 'Más intensa y dramática de lo habitual en Mozart. Perfecta para empezar.',
        yt: 'https://www.youtube.com/results?search_query=Sinfon%C3%ADa+n.40+%E2%80%94+Mozart+classical+music',
        sp: 'https://open.spotify.com/search/Sinfon%C3%ADa%20n.40%20%E2%80%94%20Mozart%20classical%20music',
      },
    ],
  },
  {
    id: 'concierto',
    name: 'Concierto',
    sub: 'Un solista contra toda la orquesta',
    desc: 'Imagina un debate entre una sola persona y un equipo de 80. Eso es un concierto: un músico solista (pianista, violinista, chelista...) que dialoga, compite y se luce frente a toda la orquesta. Tiene 3 partes. El momento más emocionante es la cadenza: un pasaje donde el solista toca completamente solo, improvisando ante el público.',
    movs: [
      '1ª parte. Rápido: la orquesta presenta las melodías, luego el solista entra y las transforma con virtuosismo.',
      "2ª parte. Lento y cantado: el momento más íntimo. El solista 'canta' con su instrumento. Aquí está la magia.",
      '3ª parte. Rápido y brillante: el gran duelo final. Incluye la cadenza donde el solista brilla completamente solo.',
    ],
    tempos: [],
    example:
      'El 2º movimiento del Concierto para piano nº21 de Mozart se hizo famoso por la película Elvira Madigan. Escucha cómo el piano lleva la melodía mientras las cuerdas lo acompañan.',
    ejemplos: [
      {
        t: 'Concierto para piano n.21 · Mozart',
        d: 'El 2º movimiento es una de las melodías más bellas que existen.',
        yt: 'https://www.youtube.com/results?search_query=Concierto+para+piano+n.21+%E2%80%94+Mozart+classical+music',
        sp: 'https://open.spotify.com/search/Concierto%20para%20piano%20n.21%20%E2%80%94%20Mozart%20classical%20music',
      },
      {
        t: 'Las Cuatro Estaciones · Vivaldi',
        d: '4 conciertos para violín que pintan la primavera, verano, otoño e invierno en música.',
        yt: 'https://www.youtube.com/results?search_query=Las+Cuatro+Estaciones+%E2%80%94+Vivaldi+classical+music',
        sp: 'https://open.spotify.com/search/Las%20Cuatro%20Estaciones%20%E2%80%94%20Vivaldi%20classical%20music',
      },
      {
        t: 'Concierto para piano n.1 · Tchaikovsky',
        d: 'La apertura más reconocida de la historia. Quizá reconozcas los primeros acordes del piano.',
        yt: 'https://www.youtube.com/results?search_query=Concierto+para+piano+n.1+%E2%80%94+Tchaikovsky+classical+music',
        sp: 'https://open.spotify.com/search/Concierto%20para%20piano%20n.1%20%E2%80%94%20Tchaikovsky%20classical%20music',
      },
    ],
  },
  {
    id: 'sonata',
    name: 'Sonata',
    sub: 'Música íntima para 1 o 2 instrumentos',
    desc: 'Si la sinfonía es una película épica, la sonata es una conversación íntima. Es una obra para uno o dos instrumentos, normalmente piano solo o violín con piano. Sin la masa de una orquesta, cada nota cuenta el doble. La sonata plantea una idea musical, la complica, la lleva al límite y luego la resuelve. Como un conflicto que encuentra paz.',
    movs: [
      'Exposición: aparecen dos melodías distintas, una fuerte y otra suave. Esto crea la tensión.',
      'Desarrollo: las melodías se fragmentan, se mezclan, se pelean entre sí. El momento más dramático.',
      'Recapitulación: las melodías regresan, ahora reconciliadas. El conflicto se resuelve.',
      'Coda (a veces): un cierre inesperado. Beethoven lo usaba para dar un último giro sorpresa.',
    ],
    tempos: [],
    example:
      'El Claro de Luna de Beethoven: ese primer movimiento con sus notas repetidas en el grave es reconocible mundialmente. Pero la sonata completa tiene tres partes. La última suena como una tormenta.',
    ejemplos: [
      {
        t: 'Claro de luna Op.27 n.2 · Beethoven',
        d: 'Del susurro nocturno del 1er movimiento a la tormenta del 3º. Escúchala completa.',
        yt: 'https://www.youtube.com/results?search_query=Claro+de+luna+Op.27+n.2+%E2%80%94+Beethoven+classical+music',
        sp: 'https://open.spotify.com/search/Claro%20de%20luna%20Op.27%20n.2%20%E2%80%94%20Beethoven%20classical%20music',
      },
      {
        t: 'Sonata K.331 Alla Turca · Mozart',
        d: 'El 3er movimiento (la Marcha Turca) es una de las piezas de piano más famosas de la historia.',
        yt: 'https://www.youtube.com/results?search_query=Sonata+K.331+Alla+Turca+%E2%80%94+Mozart+classical+music',
        sp: 'https://open.spotify.com/search/Sonata%20K.331%20Alla%20Turca%20%E2%80%94%20Mozart%20classical%20music',
      },
      {
        t: 'Nocturnos Op.9 · Chopin',
        d: 'El nocturno es una sonata más libre y poética. Los de Chopin son perfectos para comenzar.',
        yt: 'https://www.youtube.com/results?search_query=Nocturnos+Op.9+%E2%80%94+Chopin+classical+music',
        sp: 'https://open.spotify.com/search/Nocturnos%20Op.9%20%E2%80%94%20Chopin%20classical%20music',
      },
    ],
  },
  {
    id: 'opera',
    name: 'Ópera',
    sub: 'Teatro donde todo se canta',
    desc: 'La ópera es teatro musical: los personajes no hablan, cantan hasta los diálogos. Hay una historia, actores, vestuarios, escenografía, y una orquesta completa tocando en vivo. Nació en Italia alrededor de 1600 y desde entonces se convirtió en el espectáculo más completo que existe. Aunque parezca difícil de entrar, hay momentos que te erizan la piel aunque no sepas italiano.',
    movs: [
      "Obertura: la orquesta toca sola antes de que suba el telón. Es el 'preview' de la historia.",
      'Recitativo: los personajes hablan cantando para avanzar la historia. Es como el diálogo normal pero en notas.',
      'Aria: la gran canción solista. El personaje para la acción y expresa sus emociones. Aquí están los momentos más famosos.',
      'Dúo / Coro: varios cantando juntos. Los momentos de mayor impacto colectivo y gozo musical.',
    ],
    tempos: [],
    example:
      'En La Traviata de Verdi, el Brindis (¡bebamos!) es uno de los momentos más festivos de toda la música. Y Nessun Dorma de Puccini es el aria de tenor más famosa del mundo. Quizá ya la conozcas.',
    ejemplos: [
      {
        t: 'Nessun Dorma · Puccini (Turandot)',
        d: 'El aria de tenor más famosa de la historia. Si no la conoces, cambia eso ahora mismo.',
        yt: 'https://www.youtube.com/results?search_query=Nessun+Dorma+%E2%80%94+Puccini+%28Turandot%29+classical+music',
        sp: 'https://open.spotify.com/search/Nessun%20Dorma%20%E2%80%94%20Puccini%20%28Turandot%29%20classical%20music',
      },
      {
        t: 'La Reina de la Noche · Mozart (La Flauta Mágica)',
        d: 'Una soprano cantando notas que parecen imposibles. Uno de los momentos más espectaculares de la música.',
        yt: 'https://www.youtube.com/results?search_query=La+Reina+de+la+Noche+%E2%80%94+Mozart+%28La+Flauta+M%C3%A1gica%29+classical+music',
        sp: 'https://open.spotify.com/search/La%20Reina%20de%20la%20Noche%20%E2%80%94%20Mozart%20%28La%20Flauta%20M%C3%A1gica%29%20classical%20music',
      },
      {
        t: 'O mio babbino caro · Puccini (Gianni Schicchi)',
        d: '3 minutos que te dejan sin palabras. La has escuchado en películas sin saberlo.',
        yt: 'https://www.youtube.com/results?search_query=O+mio+babbino+caro+%E2%80%94+Puccini+%28Gianni+Schicchi%29+classical+music',
        sp: 'https://open.spotify.com/search/O%20mio%20babbino%20caro%20%E2%80%94%20Puccini%20%28Gianni%20Schicchi%29%20classical%20music',
      },
    ],
  },
  {
    id: 'cuarteto',
    name: 'Cuarteto de cuerdas',
    sub: 'Una conversación entre 4 músicos',
    desc: 'En un cuarteto de cuerda tocan juntos dos violines, una viola y un violonchelo. Sin piano, sin vientos, sin orquesta. Solo cuatro voces de cuerda dialogando. Es la forma más íntima y exigente de la música clásica: sin la masa de una orquesta que tape los errores, cada nota queda completamente expuesta. Los compositores guardaban sus ideas más profundas para el cuarteto.',
    movs: [
      '1ª parte: los cuatro instrumentos debaten como cuatro personas con opiniones distintas. Energía y conversación.',
      '2ª parte: lenta y profunda. Casi siempre el momento más emotivo.',
      '3ª parte: más ligera, como un baile. Un descanso necesario entre tanta intensidad.',
      '4ª parte: el final, rápido y brillante. A veces un tema que regresa una y otra vez como un estribillo.',
    ],
    tempos: [],
    example:
      "El Cuarteto 'La muerte y la doncella' de Schubert: el 2º movimiento es tan bello que Brahms, al escucharlo, dijo que nunca podría escribir algo así.",
    ejemplos: [
      {
        t: 'La muerte y la doncella · Schubert',
        d: 'El 2º movimiento parte el corazón. Una de las experiencias más poderosas de la música clásica.',
        yt: 'https://www.youtube.com/results?search_query=La+muerte+y+la+doncella+%E2%80%94+Schubert+classical+music',
        sp: 'https://open.spotify.com/search/La%20muerte%20y%20la%20doncella%20%E2%80%94%20Schubert%20classical%20music',
      },
      {
        t: 'Cuarteto n.14 Op.131 · Beethoven',
        d: 'Brahms dijo que era la obra más perfecta jamás escrita. 7 movimientos sin pausa.',
        yt: 'https://www.youtube.com/results?search_query=Cuarteto+n.14+Op.131+%E2%80%94+Beethoven+classical+music',
        sp: 'https://open.spotify.com/search/Cuarteto%20n.14%20Op.131%20%E2%80%94%20Beethoven%20classical%20music',
      },
      {
        t: 'Emperor Cuarteto Op.76 n.3 · Haydn',
        d: 'El 2º movimiento usa la melodía que se convirtió en el himno nacional de Alemania.',
        yt: 'https://www.youtube.com/results?search_query=Emperor+Cuarteto+Op.76+n.3+%E2%80%94+Haydn+classical+music',
        sp: 'https://open.spotify.com/search/Emperor%20Cuarteto%20Op.76%20n.3%20%E2%80%94%20Haydn%20classical%20music',
      },
    ],
  },
  {
    id: 'suite',
    name: 'Suite',
    sub: 'Una colección de piezas cortas y contrastantes',
    desc: 'Una suite es como una playlist curada: una serie de piezas cortas, cada una con su carácter y ritmo distinto, agrupadas en un solo conjunto. En el Barroco, eran piezas basadas en danzas de distintos países. Hoy el término también se usa para las bandas sonoras de películas recopiladas en una sola pieza. Puedes escuchar una pieza hoy y dejar las demás para otro día.',
    movs: [
      'Allemande: danza alemana, tranquila y fluida. Suele abrir la suite como una introducción elegante.',
      'Courante: más rápida y animada, de origen italiano o francés. El ritmo sube.',
      'Sarabande: lenta, solemne, de origen español. El momento más emotivo y meditativo.',
      'Gigue: danza saltarina de origen irlandés. Cierra la suite con energía y buen humor.',
    ],
    tempos: [],
    example:
      'Las Suites para violonchelo de Bach son la obra cumbre del instrumento. El Preludio de la Suite nº1 es tan conocido que lo escucharás en anuncios, películas y bodas sin saber que es de 1717.',
    ejemplos: [
      {
        t: 'Suite para violonchelo n.1 · Bach',
        d: 'El Preludio es una de las piezas más reconocibles de toda la música clásica.',
        yt: 'https://www.youtube.com/results?search_query=Suite+para+violonchelo+n.1+%E2%80%94+Bach+classical+music',
        sp: 'https://open.spotify.com/search/Suite%20para%20violonchelo%20n.1%20%E2%80%94%20Bach%20classical%20music',
      },
      {
        t: 'Peer Gynt Suite n.1 · Grieg',
        d: "'En la mañana' y 'En el salón del rey de la montaña' son dos de las piezas más famosas que existen.",
        yt: 'https://www.youtube.com/results?search_query=Peer+Gynt+Suite+n.1+%E2%80%94+Grieg+classical+music',
        sp: 'https://open.spotify.com/search/Peer%20Gynt%20Suite%20n.1%20%E2%80%94%20Grieg%20classical%20music',
      },
      {
        t: 'Los Planetas · Holst',
        d: 'Una suite que retrata cada planeta del sistema solar. Marte y Júpiter son especialmente impresionantes.',
        yt: 'https://www.youtube.com/results?search_query=Los+Planetas+%E2%80%94+Holst+classical+music',
        sp: 'https://open.spotify.com/search/Los%20Planetas%20%E2%80%94%20Holst%20classical%20music',
      },
    ],
  },
  {
    id: 'requiem',
    name: 'Réquiem',
    sub: 'Una misa para los que ya no están',
    desc: 'Un réquiem es una misa de difuntos, con música escrita para honrar a los muertos. Pero en manos de los grandes compositores se convirtió en algo mucho más poderoso: una obra dramática para coro, solistas y orquesta donde el texto religioso (en latín) se transforma en una experiencia humana universal sobre la muerte, el juicio y la esperanza. Algunos son aterradores. Otros, de una paz profunda.',
    movs: [
      "Introitus: apertura solemne. 'Dales descanso eterno, Señor.' La música entra despacio, con peso.",
      "Kyrie: 'Señor, ten piedad.' Suele ser una fuga. Escucha cómo entra una voz después de otra.",
      "Dies Irae: 'El día de la ira.' El Juicio Final. El momento más dramático y poderoso de cualquier réquiem.",
      "Lacrimosa: 'Día de lágrimas.' El momento más conmovedor. Mozart solo alcanzó a escribir 8 compases.",
      "Agnus Dei / Lux aeterna: el cierre en paz. 'Dales la luz eterna.' La música se calma y se abre.",
    ],
    tempos: [],
    example:
      'El Réquiem de Mozart quedó incompleto porque murió mientras lo escribía. La Lacrimosa, de la que solo terminó 8 compases, es una de las melodías más emotivas que existen.',
    ejemplos: [
      {
        t: 'Réquiem K.626 · Mozart',
        d: 'La Lacrimosa es el momento más conmovedor. Mozart murió sin terminarla.',
        yt: 'https://www.youtube.com/results?search_query=R%C3%A9quiem+K.626+%E2%80%94+Mozart+classical+music',
        sp: 'https://open.spotify.com/search/R%C3%A9quiem%20K.626%20%E2%80%94%20Mozart%20classical%20music',
      },
      {
        t: 'Réquiem · Verdi',
        d: 'El Dies Irae más poderoso que existe. Dramático como ningún otro. Te sacude.',
        yt: 'https://www.youtube.com/results?search_query=R%C3%A9quiem+%E2%80%94+Verdi+classical+music',
        sp: 'https://open.spotify.com/search/R%C3%A9quiem%20%E2%80%94%20Verdi%20classical%20music',
      },
      {
        t: 'Réquiem Alemán Op.45 · Brahms',
        d: 'No en latín sino en alemán. No habla de castigo sino de consuelo. Completamente diferente.',
        yt: 'https://www.youtube.com/results?search_query=R%C3%A9quiem+Alem%C3%A1n+Op.45+%E2%80%94+Brahms+classical+music',
        sp: 'https://open.spotify.com/search/R%C3%A9quiem%20Alem%C3%A1n%20Op.45%20%E2%80%94%20Brahms%20classical%20music',
      },
    ],
  },
];

const COMPOSITORES = [
  {
    id: 'bach',
    era: 'barroco',
    eraColor: '#1a6b5c',
    name: 'Johann Sebastian Bach',
    life: '1685-1750, Eisenach, Alemania',
    tagline: 'El arquitecto de la música. Sus composiciones son matemáticamente perfectas.',
    bio: 'Bach pasó casi toda su vida trabajando como organista en iglesias alemanas sin que nadie lo conociera más allá de su ciudad. No buscó la fama. Solo componía cantatas, fugas y corales con una precisión que parece imposible. Murió casi olvidado. Ochenta años después, un joven compositor llamado Mendelssohn encontró sus partituras en un cajón y las tocó en público. El mundo se quedó sin palabras.',
    obras: [
      {
        t: 'El clave bien temperado BWV 846-893',
        d: '48 preludios y fugas en todos los tonos posibles. El libro de texto definitivo del piano.',
      },
      {
        t: 'Pasión según San Mateo BWV 244',
        d: 'Una obra monumental para coro y orquesta. Quizás la obra más grande de toda la música sacra.',
      },
      {
        t: 'Suites para violonchelo solo BWV 1007-1012',
        d: 'Seis suites para chelo sin acompañamiento. La Biblia del instrumento.',
      },
      {
        t: 'Conciertos de Brandeburgo BWV 1046-1051',
        d: 'Seis conciertos distintos, cada uno con una orquestación diferente. Creatividad desbordada.',
      },
    ],
    curiosidad:
      'Bach tuvo 20 hijos. Primero 7 con su primera esposa, luego 13 con la segunda. Al menos 4 de ellos también se convirtieron en compositores reconocidos.',
  },
  {
    id: 'mozart',
    era: 'clasico',
    eraColor: '#2c5f8a',
    name: 'Wolfgang Amadeus Mozart',
    life: '1756-1791, Salzburgo, Austria',
    tagline: '35 años, más de 626 obras. El milagro de la música.',
    bio: 'A los 4 años ya tocaba el clavecín. A los 5 componía sus primeras piezas. A los 8 tenía escrita su primera sinfonía. Su padre lo llevó por toda Europa mostrándolo como prodigio en las cortes reales. De adulto nunca encontró estabilidad económica y murió pobre a los 35 años, en medio de la composición de su Réquiem, sin saber que iba a convertirse en el músico más admirado de la historia.',
    obras: [
      {
        t: 'Don Giovanni K.527',
        d: 'La ópera perfecta, según muchos. Mezcla comedia y drama de una forma que nadie ha igualado.',
      },
      {
        t: 'Sinfonía n.40 en sol menor K.550',
        d: 'Más oscura e intensa de lo habitual en Mozart. Una de las más interpretadas del mundo.',
      },
      {
        t: 'Réquiem en re menor K.626',
        d: 'Su última obra, que dejó sin terminar. Envuelta en misterio desde el principio.',
      },
      {
        t: 'Concierto para piano n.21 K.467',
        d: 'El 2º movimiento es una de las melodías más bellas que se han escrito jamás.',
      },
    ],
    curiosidad:
      'El encargo anónimo del Réquiem vino del Conde Walsegg, que quería hacerlo pasar como composición propia. Mozart murió sin terminarlo y nadie supo durante años quién lo había pedido.',
  },
  {
    id: 'beethoven',
    era: 'clasico',
    eraColor: '#2c5f8a',
    name: 'Ludwig van Beethoven',
    life: '1770-1827, Bonn, Alemania',
    tagline: 'Sordo, solo y rebelde. El mayor acto de voluntad en la historia del arte.',
    bio: 'Beethoven empezó a perder el oído a los 28 años. En 1802, al borde del suicidio, escribió una carta (el Testamento de Heiligenstadt) donde explicaba su desesperación. Luego decidió seguir. Compuso sus obras más revolucionarias con una pérdida de audición profunda, entre ellas la 9ª Sinfonía, que nunca pudo escuchar. En el estreno, tuvo que ser girado por un cantante para que viera los aplausos que no podía oír.',
    obras: [
      {
        t: 'Sinfonía n.9 en re menor Op.125',
        d: 'La Oda a la Alegría. Compuesta completamente sordo. Tuvo que ser girado para ver los aplausos.',
      },
      {
        t: 'Sonata Claro de luna Op.27 n.2',
        d: 'Tres movimientos: del susurro nocturno del 1º al vendaval del 3º.',
      },
      {
        t: 'Sinfonía n.5 en do menor Op.67',
        d: 'Los cuatro golpes más famosos de la música. El destino tocando a la puerta.',
      },
      {
        t: 'Cuarteto de cuerdas n.14 Op.131',
        d: 'Siete movimientos sin pausa. Brahms dijo que era la obra más perfecta jamás escrita.',
      },
    ],
    curiosidad:
      'En el estreno de la 9ª Sinfonía en 1824, Beethoven estaba en el escenario marcando el tempo aunque ya era totalmente sordo. Al terminar, la contralto Caroline Unger lo tomó del brazo y lo giró para que viera la ovación del público.',
  },
  {
    id: 'chopin',
    era: 'romantico',
    eraColor: '#8a2c2c',
    name: 'Frédéric Chopin',
    life: '1810-1849, Zelazowa Wola, Polonia',
    tagline: 'El poeta del piano. Un mundo entero en 88 teclas.',
    bio: 'Chopin prácticamente nunca compuso para orquesta. Su universo era el piano y nada más. Huyó de Polonia cuando fue invadida por Rusia y vivió el resto de su vida en París, enfermo de tuberculosis, componiendo en habitaciones pequeñas. Murió a los 39 años. Pidió que su corazón fuera llevado a Varsovia. El resto de su cuerpo está enterrado en París.',
    obras: [
      {
        t: 'Nocturnos (21 en total)',
        d: 'El género que define a Chopin: meditación nocturna para piano. Íntimos y devastadores.',
      },
      {
        t: 'Baladas para piano (Op.23, 38, 47, 52)',
        d: 'Cuatro piezas consideradas las cimas más altas de toda la música para piano.',
      },
      {
        t: 'Estudios Op.10 y Op.25',
        d: '24 estudios técnicos que al mismo tiempo son 24 obras maestras de expresión pura.',
      },
      {
        t: 'Concierto para piano n.1 en mi menor Op.11',
        d: 'Lo compuso a los 20 años. Virtuosismo y belleza desde el primer compás.',
      },
    ],
    curiosidad:
      'Su corazón está conservado en la Iglesia de la Santa Cruz en Varsovia, dentro de una urna de cristal empotrada en un pilar. Cuando murió, pidió específicamente que esa parte de él volviera a su país.',
  },
  {
    id: 'vivaldi',
    era: 'barroco',
    eraColor: '#1a6b5c',
    name: 'Antonio Vivaldi',
    life: '1678-1741, Venecia, Italia',
    tagline: 'El Cura Rojo que inventó el concierto solista moderno.',
    bio: 'Vivaldi fue ordenado sacerdote pero dejó de celebrar misa, al parecer por problemas de salud. En cambio, dirigió la orquesta de un orfanato en Venecia famoso en toda Europa por la calidad de sus músicas. Compuso más de 500 conciertos con una velocidad increíble. Murió olvidado y pobre. En el siglo XX encontraron cientos de sus manuscritos guardados en una biblioteca y el mundo lo redescubrió.',
    obras: [
      {
        t: 'Las Cuatro Estaciones Op.8 n.1-4',
        d: 'Cuatro conciertos para violín que pintan la primavera, verano, otoño e invierno en música.',
      },
      {
        t: 'Gloria en re mayor RV 589',
        d: 'Su obra coral más conocida. Un himno de alegría pura que se canta en todo el mundo.',
      },
      {
        t: "L'estro armonico Op.3",
        d: '12 conciertos que Bach admiraba tanto que los copió y arregló para teclado.',
      },
    ],
    curiosidad:
      'Bach admiraba tanto a Vivaldi que copió y transcribió 9 de sus conciertos para teclado como ejercicio personal. Sin el Cura Rojo, el propio Bach habría sido diferente.',
  },
  {
    id: 'debussy',
    era: 'moderno',
    eraColor: '#3d3d3d',
    name: 'Claude Debussy',
    life: '1862-1918, Saint-Germain-en-Laye, Francia',
    tagline: 'Pintó atmósferas con notas. El inventor del impresionismo musical.',
    bio: "Debussy se hartó de las reglas musicales alemanas que dominaban su época y decidió crear algo completamente distinto. Su música no tiene melodías claras ni estructuras rígidas. Evoca ambientes, colores, sensaciones. Como ver el mundo a través del agua. Odiaba que lo llamaran 'impresionista', pero el nombre se le quedó igual.",
    obras: [
      {
        t: 'Preludio a la siesta de un fauno',
        d: '12 minutos de flauta etérea que cambiaron la historia de la música en 1894.',
      },
      {
        t: 'La mer (El mar)',
        d: 'Tres piezas orquestales que pintan el mar con más viveza que cualquier cuadro.',
      },
      {
        t: 'Preludios para piano (2 libros)',
        d: '24 retratos musicales: desde una catedral sumergida hasta fuegos de artificio.',
      },
      {
        t: 'Suite bergamasque, Claro de luna',
        d: 'El Claro de luna (Clair de lune) es una de las piezas para piano más tocadas del mundo.',
      },
    ],
    curiosidad:
      'Debussy tardó 20 años en terminar su única ópera, Pelléas et Mélisande. En el estreno en 1902 el público se dividió: unos lloraban de emoción, otros se reían de lo extraño que sonaba todo.',
  },
  {
    id: 'handel',
    era: 'barroco',
    eraColor: '#1a6b5c',
    name: 'George Frideric Handel',
    life: '1685-1759, Halle, Alemania',
    tagline: 'El rey del espectáculo barroco. El Aleluya que hace ponerse de pie.',
    bio: 'Handel nació el mismo año que Bach pero sus vidas fueron completamente opuestas. Viajó por Italia, se instaló en Londres y se convirtió en el compositor más famoso y exitoso de su tiempo. Dominó primero la ópera italiana y luego escribió oratorios en inglés. Son obras que cuentan una historia con coro y solistas, sin escenografía. Su Mesías es todavía hoy la obra coral más interpretada del mundo.',
    obras: [
      {
        t: 'El Mesías HWV 56',
        d: 'El Aleluya del 2º acto es uno de los momentos más poderosos de la música. Se escucha en Navidad en todo el mundo.',
      },
      {
        t: 'Música acuática HWV 348-350',
        d: 'Suite orquestal compuesta para una fiesta del Rey Jorge I en el Río Támesis.',
      },
      {
        t: 'Rinaldo HWV 7',
        d: "Su primera ópera en Londres (1711). El aria Lascia ch'io pianga sigue siendo conocida.",
      },
    ],
    curiosidad:
      'En el estreno del Mesías en Londres, el Rey Jorge II se puso de pie durante el Aleluya. Por respeto, todo el público hizo lo mismo. Desde ese día es tradición mundial levantarse en ese momento.',
  },
  {
    id: 'schubert',
    era: 'romantico',
    eraColor: '#8a2c2c',
    name: 'Franz Schubert',
    life: '1797-1828, Viena, Austria',
    tagline: '31 años, más de 1.000 obras. El maestro de la canción.',
    bio: 'Schubert nunca fue famoso en vida. Trabajó como maestro de escuela, vivió con amigos porque no podía pagar un cuarto propio, y murió de fiebre tifoidea a los 31 años. Aun así, escribió más de 600 canciones, 9 sinfonías y música de cámara que todavía hoy nos deja sin palabras. Todo lo hizo casi solo, sin apoyo oficial ni dinero.',
    obras: [
      {
        t: 'La bella molinera D.795',
        d: 'Un ciclo de 20 canciones que cuentan la historia de un amor joven y su desamor.',
      },
      {
        t: 'El viaje de invierno D.911',
        d: '24 canciones sobre la soledad y el frío del alma. Una de las obras más oscuras y hermosas que existen.',
      },
      {
        t: 'Sinfonía n.8 Incompleta D.759',
        d: 'Solo tiene 2 movimientos. Nadie sabe por qué la dejó así. Los dos son perfectos.',
      },
      {
        t: 'Quinteto La trucha D.667',
        d: 'Para piano y cuerdas. El 4º movimiento usa la melodía de una de sus canciones. Luminoso y mágico.',
      },
    ],
    curiosidad:
      "Cuando tocó El viaje de invierno a sus amigos por primera vez, les dijo: 'Escuchen estas canciones espantosas.' Sus amigos quedaron en silencio, completamente conmovidos. Schubert no sabía lo que había creado.",
  },
  {
    id: 'wagner',
    era: 'romantico',
    eraColor: '#8a2c2c',
    name: 'Richard Wagner',
    life: '1813-1883, Leipzig, Alemania',
    tagline: 'El más amado y más odiado. La ópera como experiencia total.',
    bio: 'Wagner es el compositor más controvertido de la historia y probablemente el más influyente del siglo XIX. Inventó la idea de que la música, el texto, la actuación y la escenografía deben ser una sola cosa inseparable. Sus óperas duran 4 o 5 horas. Construyó su propio teatro en Bayreuth, Alemania, que sigue funcionando hoy.',
    obras: [
      {
        t: 'El anillo del nibelungo (4 óperas)',
        d: 'Un ciclo de cuatro óperas basado en mitología germánica. En total dura 15 horas.',
      },
      {
        t: 'Tristán e Isolda',
        d: 'La historia de amor imposible más grande de la ópera. Musicalmente, cambia la historia.',
      },
      { t: 'Los maestros cantores de Núremberg', d: 'Su única comedia. Tres horas de humor y humanidad.' },
      {
        t: 'El vuelo de las valquirias',
        d: 'El fragmento más reconocido de Wagner. Lo escuchaste en Apocalypse Now.',
      },
    ],
    curiosidad:
      "Las primeras notas de Tristán e Isolda, el llamado 'acorde de Tristán', se estudian en todos los conservatorios del mundo porque fueron la primera vez que alguien rompió deliberadamente con 400 años de armonía musical.",
  },
  {
    id: 'tchaikovsky',
    era: 'romantico',
    eraColor: '#8a2c2c',
    name: 'Piotr Tchaikovsky',
    life: '1840-1893, Votkinsk, Rusia',
    tagline: 'El maestro ruso de la melodía que no puedes olvidar.',
    bio: 'Tchaikovsky fue el primer compositor ruso en ser famoso en todo el mundo. Luchó toda su vida con su orientación sexual (era ilegal en la Rusia zarista) y con episodios de depresión severa. A pesar de eso creó algunos de los momentos más alegres y tiernos de la música clásica. Sus ballets son los más representados en el mundo entero, cada noche, en algún teatro.',
    obras: [
      {
        t: 'El lago de los cisnes Op.20',
        d: 'El ballet más famoso del mundo. El tema del cisne lo conoces aunque no sepas que es suyo.',
      },
      {
        t: 'El cascanueces Op.71',
        d: 'El ballet de Navidad por excelencia. La suite orquestal es perfecta para comenzar.',
      },
      {
        t: 'Sinfonía n.6 Patética Op.74',
        d: 'Su última obra. Termina en un Adagio que se desvanece como una vida que se apaga. Murió 9 días después.',
      },
      {
        t: 'Concierto para piano n.1 Op.23',
        d: 'Una de las aperturas más reconocidas de la historia. Quizá reconozcas los primeros acordes del piano.',
      },
    ],
    curiosidad:
      'Tchaikovsky murió 9 días después del estreno de la Sinfonía Patética. Las circunstancias nunca quedaron del todo claras. Algunos historiadores creen que fue suicidio; otros, que fue cólera. El misterio sigue abierto.',
  },
  {
    id: 'haydn',
    era: 'clasico',
    eraColor: '#2c5f8a',
    name: 'Joseph Haydn',
    life: '1732-1809, Rohrau, Austria',
    tagline: 'Papá Haydn: el inventor de la sinfonía moderna.',
    bio: 'Haydn pasó casi 30 años trabajando para la familia Esterházy, unos nobles húngaros muy ricos con una orquesta privada de primera. Eso le dio algo que pocos compositores tenían: seguridad económica y músicos para experimentar. Con esa libertad inventó la sinfonía moderna, el cuarteto de cuerdas y sentó las bases de todo el período Clásico. Mozart y Beethoven aprendieron directamente de él.',
    obras: [
      {
        t: 'Sinfonía n.94 Sorpresa',
        d: 'En el 2º movimiento hay un golpe de timbal fortísimo en medio de un pasaje muy suave. Haydn bromeaba con el público.',
      },
      {
        t: 'Los cuartetos Ruso Op.33',
        d: 'Seis cuartetos que definieron la forma que todo el mundo usaría después.',
      },
      {
        t: 'La Creación Hob.XXI:2',
        d: "Oratorio sobre el libro del Génesis. Cuando llegaba al momento 'y fue la luz', Haydn lloraba.",
      },
      {
        t: 'Sinfonía n.45 De los adioses',
        d: 'Al final los músicos apagan sus velas y se van del escenario uno a uno. Era una petición de vacaciones.',
      },
    ],
    curiosidad:
      'La Sinfonía De los adioses fue la forma de Haydn de pedirle vacaciones a su patrón. Al final de la obra, los músicos apagaban sus velas y se iban saliendo uno por uno hasta que quedaba nadie. El Príncipe entendió el mensaje y les dio vacaciones.',
  },
  {
    id: 'brahms',
    era: 'romantico',
    eraColor: '#8a2c2c',
    name: 'Johannes Brahms',
    life: '1833-1897, Hamburgo, Alemania',
    tagline: 'El perfeccionista del Romántico. Tardó 21 años en publicar su primera sinfonía.',
    bio: 'Brahms era el más serio del grupo: mientras sus contemporáneos se dejaban llevar por las emociones, él mantenía el orden y la estructura. Pero con una profundidad emocional que te dejaba sin palabras. Era tan perfeccionista que destruyó decenas de obras que no le convencían. Tardó 21 años en publicar su primera sinfonía porque no quería que la compararan negativamente con las de Beethoven.',
    obras: [
      {
        t: 'Sinfonía n.1 en do menor Op.68',
        d: "La esperaron 21 años. Cuando salió, la llamaron 'la décima sinfonía de Beethoven'.",
      },
      {
        t: 'Concierto para violín Op.77',
        d: 'Uno de los tres conciertos para violín más importantes del repertorio clásico.',
      },
      {
        t: 'Réquiem Alemán Op.45',
        d: 'En alemán, no en latín. Un réquiem de consuelo, no de miedo. Completamente diferente a los demás.',
      },
      {
        t: 'Intermezzo para piano Op.118',
        d: 'Sus últimas piezas para piano son de una intimidad y melancolía que pocas cosas igualan.',
      },
    ],
    curiosidad:
      'Brahms destruyó metódicamente muchísimas de sus obras tempranas. Quemó cuartetos, sinfonías enteras, canciones. Solo publicaba cuando estaba completamente convencido. Todo lo que dejó es bueno porque él mismo eliminó lo que no lo era.',
  },
  {
    id: 'stravinsky',
    era: 'moderno',
    eraColor: '#3d3d3d',
    name: 'Igor Stravinsky',
    life: '1882-1971, Oranienbaum, Rusia',
    tagline: 'El hombre que provocó una pelea en el teatro. La música nunca volvió a ser igual.',
    bio: 'El 29 de mayo de 1913, en un teatro de París, algo nunca visto ocurrió: el público empezó a abuchear, luego a gritar, luego a pelearse en las butacas. Todo por una música. La Consagración de la Primavera de Stravinsky sonaba tan diferente a todo lo conocido que la gente no sabía cómo reaccionar. Hoy se considera la obra más importante del siglo XX.',
    obras: [
      {
        t: 'La Consagración de la Primavera',
        d: 'La obra que lo cambió todo. Ritmos brutales, sonidos primitivos. El año cero de la música moderna.',
      },
      {
        t: 'El pájaro de fuego',
        d: 'Su primer gran éxito (1910). Más accesible que La Consagración pero igual de brillante.',
      },
      { t: 'Petrushka', d: 'Su segundo ballet con Diaghilev (1911). Colorido y lleno de vida.' },
      {
        t: 'Sinfonía de los Salmos',
        d: 'Para coro y orquesta, austero y espiritual. Una de sus obras más serias y profundas.',
      },
    ],
    curiosidad:
      "Años después, Stravinsky escuchó una grabación de La Consagración y dijo: 'Está bien... pero no es tan buena como la de Boulez.' Ni siquiera él confiaba en su propia versión de la obra que cambió la historia.",
  },
  {
    id: 'einaudi',
    era: 'neocon',
    eraColor: '#a0522d',
    name: 'Ludovico Einaudi',
    life: '1955-, Turín, Italia',
    tagline: 'El pianista clásico más escuchado del mundo en streaming.',
    bio: 'Einaudi estudió en el Conservatorio de Milán y con uno de los compositores más vanguardistas de Italia. Pero un día decidió abandonar ese mundo académico y hacer algo diferente: música de piano simple, emotiva, sin adornos. La academia lo ignoró. El público lo adoptó masivamente. Hoy es el artista de música clásica más escuchado del mundo en plataformas de streaming.',
    obras: [
      {
        t: 'Nuvole Bianche',
        d: 'Su obra más famosa. Piano solo, 5 minutos, una melodía que se queda contigo días.',
      },
      {
        t: 'Experience',
        d: 'Para piano y cuerdas. Usada en decenas de películas y series. Te sacude emocionalmente.',
      },
      { t: 'Una Mattina', d: 'Luminosa y tranquila. Perfecta para empezar el día o para estudiar.' },
      { t: 'Oltremare', d: 'Piano con orquesta de cuerdas. Más épica que sus otras piezas, igual de bella.' },
    ],
    curiosidad:
      'En 2016 Einaudi dio un concierto sobre una plataforma flotante en el Ártico, rodeado de icebergs, para llamar la atención sobre el cambio climático. Las imágenes dieron la vuelta al mundo.',
  },
  {
    id: 'richter',
    era: 'neocon',
    eraColor: '#a0522d',
    name: 'Max Richter',
    life: '1966-, Hamelin, Alemania',
    tagline: 'Compuso 8 horas de música para dormir. Y la gente pagó para escucharla durmiendo.',
    bio: 'Richter es uno de los compositores más originales de su generación. Su álbum Sleep tiene 8 horas de duración y fue diseñado específicamente para acompañar el ciclo completo del sueño. Lo estrenó en una velada nocturna donde el público llegó en pijama y durmió en camas instaladas dentro del auditorio mientras él tocaba en vivo.',
    obras: [
      {
        t: 'On the Nature of Daylight',
        d: 'Su pieza más famosa. La escuchaste en la película Arrival. Te rompe el corazón en 5 minutos.',
      },
      {
        t: 'Sleep',
        d: '8 horas de música para dormir. El proyecto más extraño y más hermoso del neoclasicismo.',
      },
      {
        t: 'Recomposed: Las Cuatro Estaciones',
        d: 'Tomó las Cuatro Estaciones de Vivaldi y las rehízo completamente con su propio lenguaje.',
      },
      {
        t: 'My Brilliant Friend (BSO)',
        d: 'Banda sonora de la serie de HBO basada en las novelas de Elena Ferrante.',
      },
    ],
    curiosidad:
      'El estreno de Sleep fue en Londres a las 11 de la noche. 50 personas dormían en camas dentro del auditorio, el resto en sillas. Richter tocó en vivo durante horas mientras su público dormía.',
  },
  {
    id: 'zimmer',
    era: 'neocon',
    eraColor: '#a0522d',
    name: 'Hans Zimmer',
    life: '1957-, Frankfurt, Alemania',
    tagline: 'El hombre detrás de las bandas sonoras que más conoces.',
    bio: 'Zimmer empezó en bandas de rock en Londres. Luego descubrió que lo suyo era la música para cine y cambió su camino completamente. Ha ganado 2 Oscars y 4 Globos de Oro. Sus colaboraciones con Christopher Nolan produjeron algunas de las bandas sonoras más poderosas y reconocidas de la historia del cine.',
    obras: [
      {
        t: 'Interstellar (BSO 2014)',
        d: 'Órgano de iglesia y orquesta mezclados. Suena al espacio infinito. Ganó el Oscar.',
      },
      {
        t: 'Time (Inception)',
        d: 'Probablemente la pieza de cine más compartida en redes. Un crescendo de 4 minutos que te aplasta.',
      },
      { t: 'Gladiador (BSO 2000)', d: 'Con Lisa Gerrard. Épica y emotiva. Ganó el Oscar.' },
      {
        t: 'Dune (BSO 2021)',
        d: 'Para sonar como otro planeta, inventaron instrumentos completamente nuevos. Ganó el Oscar en 2022.',
      },
    ],
    curiosidad:
      'Para Dune, Zimmer y su equipo construyeron instrumentos que no existían: cuerdas de metal con arcos especiales, voces humanas procesadas para sonar no humanas. Quería que nadie pudiera identificar de dónde venían los sonidos.',
  },
  {
    id: 'arnalds',
    era: 'neocon',
    eraColor: '#a0522d',
    name: 'Ólafur Arnalds',
    life: '1986-, Islandia',
    tagline: 'Islandia en forma de música. Piano, cuerdas y robots.',
    bio: 'Arnalds empezó tocando en bandas de metal y post-rock en Islandia. De ahí pasó a mezclar piano, cuerdas y electrónica ambient para crear algo que suena exactamente como los paisajes volcánicos de su país: vasto, frío y extrañamente bello. En su álbum re:member usó dos pianos robot que reaccionan a lo que él toca en tiempo real. Cada concierto suena diferente.',
    obras: [
      {
        t: 'Near Light',
        d: 'Piano y cuerdas puras. Una de sus piezas más amadas. Perfecta para cuando necesitas calma.',
      },
      {
        t: 'Near Light / Saman',
        d: 'Con la cantante Arnor Dan. Una de las canciones más bellas que ha producido este género.',
      },
      {
        t: 're:member',
        d: 'Álbum donde los pianos robot crean variaciones únicas en tiempo real. Cada escucha es diferente.',
      },
      {
        t: 'BSO de Broadchurch y Katla',
        d: 'Sus bandas sonoras para series de Netflix son tan buenas como su música de concierto.',
      },
    ],
    curiosidad:
      'Arnalds y Nils Frahm crearon un proyecto colaborativo donde se enviaban ideas por correo sin saber qué haría el otro. Luego ensamblaban el resultado. Una conversación musical entre dos países.',
  },
  {
    id: 'johannsson',
    era: 'neocon',
    eraColor: '#a0522d',
    name: 'Johann Johannsson',
    life: '1969-2018, Reikiavik, Islandia',
    tagline: 'El poeta islandés del cine. Se fue demasiado pronto.',
    bio: 'Johannsson fue durante una década el compositor favorito del director Denis Villeneuve (Arrival, Blade Runner 2049). Su música tiene algo único: suena fría y emotiva al mismo tiempo, como el paisaje de su país. Murió en Berlín a los 48 años en circunstancias que nunca quedaron del todo claras. Su muerte dejó un hueco enorme en la música de cine.',
    obras: [
      {
        t: 'La llegada / Arrival (BSO 2016)',
        d: 'Orquesta y electrónica mezcladas para sonar literalmente extraterrestre. Nominada al Oscar.',
      },
      {
        t: 'La teoría del todo (BSO 2014)',
        d: 'Ganó el Globo de Oro. Cuerdas de una belleza que te aprieta el pecho.',
      },
      { t: 'Orphée', d: 'Su obra más personal. Electrónica pura basada en el mito de Orfeo.' },
      { t: 'The Sun Gone Dim', d: 'Simple, oscura y devastadora. Una de sus piezas más conocidas.' },
    ],
    curiosidad:
      'Para la escena más emotiva de Arrival, el director Villeneuve decidió usar la música de Max Richter en lugar de la de Johannsson, sin avisarle. Fue uno de los momentos más dolorosos de la carrera de Johannsson.',
  },
];

const eraFacts = {
  medieval: 'Canto gregoriano, primeras notaciones y nacimiento de la polifonía.',
  renac: 'Voces entrelazadas, madrigales e imprenta musical.',
  barroco: 'Drama, bajo continuo, ópera, fugas y conciertos.',
  clasico: 'Claridad, equilibrio, Viena, sinfonía y forma sonata.',
  romantico: 'Emoción intensa, orquestas enormes, piano protagonista y nacionalismo.',
  moderno: 'Ruptura tonal, impresionismo, atonalismo, neoclasicismo y minimalismo temprano.',
  neocon: 'Streaming, cine, ambient, minimalismo emocional y nuevos públicos.',
};
const paises = [
  {
    id: 'alemania',
    name: 'Alemania',
    sub: 'Bach, Beethoven, Brahms, Wagner',
    accent: '#1a6b5c',
    comp: [
      { n: 'J.S. Bach', y: '1685-1750', note: 'Nacido en Eisenach. La gran arquitectura del Barroco.' },
      { n: 'Beethoven', y: '1770-1827', note: 'Nacido en Bonn. Rompe el molde clásico desde Viena.' },
      { n: 'Brahms', y: '1833-1897', note: 'Romanticismo profundo con estructura clásica.' },
      { n: 'Wagner', y: '1813-1883', note: 'Ópera monumental, leitmotiv y drama total.' },
      { n: 'Hans Zimmer', y: '1957-', note: 'Cine, electrónica y orquesta para audiencias masivas.' },
      { n: 'Max Richter', y: '1966-', note: 'Minimalismo emocional, cuerdas y texturas modernas.' },
    ],
  },
  {
    id: 'austria',
    name: 'Austria / Viena',
    sub: 'Mozart, Haydn, Schubert, Schoenberg',
    accent: '#2c5f8a',
    comp: [
      { n: 'Mozart', y: '1756-1791', note: 'Salzburgo y Viena. Claridad, teatro y perfección.' },
      { n: 'Haydn', y: '1732-1809', note: 'Padre de la sinfonía y del cuarteto moderno.' },
      { n: 'Schubert', y: '1797-1828', note: 'Melodía íntima y lieder inolvidables.' },
      { n: 'Schoenberg', y: '1874-1951', note: 'Atonalidad y dodecafonismo desde la Viena moderna.' },
    ],
  },
  {
    id: 'italia',
    name: 'Italia',
    sub: 'Vivaldi, Monteverdi, Einaudi',
    accent: '#a0522d',
    comp: [
      { n: 'Vivaldi', y: '1678-1741', note: 'Venecia, conciertos y música descriptiva.' },
      { n: 'Monteverdi', y: '1567-1643', note: 'Puente entre Renacimiento y Barroco; nace la ópera.' },
      { n: 'Einaudi', y: '1955-', note: 'Minimalismo pianístico para la era del streaming.' },
    ],
  },
  {
    id: 'francia',
    name: 'Francia',
    sub: 'Debussy, Tiersen',
    accent: '#8a2c2c',
    comp: [
      { n: 'Debussy', y: '1862-1918', note: 'Color, atmósfera e impresionismo musical.' },
      { n: 'Yann Tiersen', y: '1970-', note: 'Piano, acordeón y una sensibilidad muy cinematográfica.' },
    ],
  },
  {
    id: 'rusia',
    name: 'Rusia',
    sub: 'Tchaikovsky, Stravinsky, Shostakovich',
    accent: '#6b5c8a',
    comp: [
      { n: 'Tchaikovsky', y: '1840-1893', note: 'Ballet, melodía intensa y romanticismo ruso.' },
      { n: 'Stravinsky', y: '1882-1971', note: 'Ritmo brutal, modernidad y reinvención constante.' },
      { n: 'Shostakovich', y: '1906-1975', note: 'Sinfonías como diarios cifrados del siglo XX.' },
    ],
  },
  {
    id: 'norte',
    name: 'Norte de Europa',
    sub: 'Grieg, Arnalds, Jóhannsson, Pärt',
    accent: '#3d3d3d',
    comp: [
      { n: 'Edvard Grieg', y: '1843-1907', note: 'Noruega, folklore y paisajes sonoros nórdicos.' },
      { n: 'Ólafur Arnalds', y: '1986-', note: 'Islandia: piano, cuerdas y electrónica ambient.' },
      { n: 'Johann Johannsson', y: '1969-2018', note: 'Melancolía cinematográfica y texturas minimalistas.' },
      { n: 'Arvo Pärt', y: '1935-', note: 'Estonia: espiritualidad minimalista y tintinnabuli.' },
    ],
  },
  {
    id: 'otros',
    name: 'Otros centros',
    sub: 'Polonia, Bohemia, Reino Unido',
    accent: '#7a6040',
    comp: [
      { n: 'Chopin', y: '1810-1849', note: 'Polonia / París. El poeta del piano.' },
      { n: 'Dvořák', y: '1841-1904', note: 'Bohemia: melodía nacional y sinfonismo expansivo.' },
      { n: 'Thomas Tallis', y: 'c.1505-1585', note: 'Inglaterra renacentista y polifonía vocal.' },
      { n: 'Handel', y: '1685-1759', note: 'Alemán naturalizado británico; Londres y el oratorio.' },
    ],
  },
];

const quizPreguntas = [
  {
    q: '¿Quién compuso la Sinfonía n.°5 en do menor, conocida por sus cuatro notas iniciales?',
    opts: ['Ludwig van Beethoven', 'Wolfgang Mozart', 'Johannes Brahms', 'Joseph Haydn'],
    ans: 0,
    exp: "Beethoven la compuso entre 1804-1808. Él mismo describió esas cuatro notas como 'el destino tocando a la puerta'. La obra fue un escandalo en su estreno por su potencia y duración.",
  },
  {
    q: 'Las Cuatro Estaciones son conciertos para violín compuestos por:',
    opts: ['Johann Sebastian Bach', 'Antonio Vivaldi', 'George Frideric Handel', 'Claudio Monteverdi'],
    ans: 1,
    exp: 'Vivaldi compuso Las Cuatro Estaciones alrededor de 1720. Son cuatro conciertos grossos y a cada uno le adjuntó un soneto descriptivo que el violín intenta imitar con pájaros, tormentas y hielo.',
  },
  {
    q: "¿Qué significa 'Op.' en el nombre de una obra clásica?",
    opts: [
      'Organización Polifónica',
      'Opus (obra, del latín)',
      'Orden de publicación de Prusia',
      'Orquestación principal',
    ],
    ans: 1,
    exp: 'Opus significa «obra» en latín. Op. 125 identifica la Novena de Beethoven. Un mismo opus puede reunir varias piezas, como las dos sonatas del Op. 27.',
  },
  {
    q: "La letra 'K.' en obras de Mozart (ej. K. 331) se refiere al catálogo creado por:",
    opts: [
      'Karl Mozart, su hijo',
      'Ludwig von Köchel, musicólogo',
      'Karl Friedrich, rey de Prusia',
      'Katharina von Walsegg, su mecenas',
    ],
    ans: 1,
    exp: 'Ludwig von Köchel fue un botánico y musicólogo austriaco que en 1862 catalogó cronológicamente TODAS las obras de Mozart décadas después de su muerte. K. 331 es la obra número 331 en su lista.',
  },
  {
    q: '¿En qué ciudad vivieron al mismo tiempo Haydn, Mozart y el joven Beethoven?',
    opts: ['Berlín', 'Londres', 'Viena', 'Salzburgo'],
    ans: 2,
    exp: 'Viena era el Silicon Valley musical de finales del siglo XVIII. Haydn y Mozart eran amigos íntimos. Beethoven llegó de Bonn en 1792 y tomó lecciones con Haydn. Los tres genios convivieron en la misma ciudad.',
  },
  {
    q: "El apodo 'Claro de Luna' de la Sonata Op. 27 n.2 de Beethoven fue inventado por:",
    opts: [
      'El propio Beethoven',
      'Su mecenas el Príncipe Lichnowsky',
      'El crítico Ludwig Rellstab, 5 años después de la muerte de Beethoven',
      'La Condesa Giulietta Guicciardi',
    ],
    ans: 2,
    exp: "Beethoven nunca llamó 'Claro de Luna' a esta sonata. Ludwig Rellstab la escuchó en 1832 y escribió que el primer movimiento le recordaba 'el reflejo de la luna en el lago de Lucerna'. El apodo quedó para siempre, aunque Beethoven ya llevaba 5 años muerto.",
  },
  {
    q: '¿Qué tipo de obra clásica es una misa de difuntos musicalizada para coro, solistas y orquesta?',
    opts: ['Cantata', 'Oratorio', 'Réquiem', 'Serenata'],
    ans: 2,
    exp: "Un réquiem (del latín 'Requiem aeternam') es la musicalización de la misa de difuntos de la Iglesia Católica. Los grandes réquiems de Mozart, Verdi y Brahms son hoy obras de concierto de enorme dramatismo.",
  },
  {
    q: 'Ludovico Einaudi es hoy el artista de música clásica más escuchado en plataformas como Spotify. ¿De dónde es?',
    opts: ['Francia', 'Alemania', 'Islandia', 'Italia'],
    ans: 3,
    exp: 'Einaudi es de Turín, Italia. Estudió en el Conservatorio de Milán y luego con el vanguardista Luciano Berio. Eligió un camino propio de piano minimalista y emocional, y hoy sus álbumes encabezan las listas de música clásica en streaming mundial.',
  },
  {
    q: "La tonalidad 'menor' en una obra clásica generalmente indica:",
    opts: [
      'Una obra para pocos instrumentos',
      'Un carácter más oscuro, tenso o melancólico',
      'Que fue compuesta después de los 50 años del autor',
      'Que tiene menos movimientos que una obra en mayor',
    ],
    ans: 1,
    exp: 'La diferencia entre mayor y menor es solo un semitono en la tercera nota de la escala, pero el efecto emocional es enorme. Mayor tiende a sonar más estable y brillante; menor, más oscuro o inquieto. Aunque es una guía, no una ley absoluta.',
  },
  {
    q: '¿Quién compuso la banda sonora de la película Interstellar (2014)?',
    opts: ['John Williams', 'Ennio Morricone', 'Hans Zimmer', 'Max Richter'],
    ans: 2,
    exp: 'Hans Zimmer compuso la banda sonora de Interstellar para Christopher Nolan. Zentral de la partitura es un órgano de catedral de los años 1920 instalado en la sala de grabación. La música ganó el Grammy y es una de las más influyentes del cine reciente.',
  },
  {
    q: '¿Cuántos años vivió Mozart?',
    opts: ['25 años', '31 años', '35 años', '45 años'],
    ans: 2,
    exp: 'Mozart murió el 5 de diciembre de 1791 a los 35 años, en Viena. En ese tiempo compuso más de 626 obras catalogadas en todos los géneros posibles, con una perfección que pocos han igualado. Su causa de muerte sigue siendo debatida por los médicos e historiadores.',
  },
  {
    q: "El 'BWV' en las obras de Bach (ej. BWV 1007) son las siglas de:",
    opts: [
      'Bach Werke Verzeichnis (Catálogo de Obras de Bach)',
      'Berliner Werk Vereinigung',
      'Bayerische Werk Verlag',
      'Brahms-Wagner-Vivaldi',
    ],
    ans: 0,
    exp: 'BWV viene del alemán Bach-Werke-Verzeichnis, creado en 1950 por Wolfgang Schmieder. Bach no numeró sus obras en vida; Schmieder las ordenó por tipo (cantatas, fugas, suites, conciertos...) y las numeró. El BWV 1007 es la Suite para violonchelo n.°1 en sol mayor.',
  },
];

const pzPuzzles = [
  {
    titulo: 'Sinfonía n.°9 en re menor, Op. 125',
    comp: 'Ludwig van Beethoven',
    partes: [
      { label: 'Forma', val: 'Sinfonía', exp: 'Obra para orquesta completa con 4 movimientos' },
      { label: 'Número', val: 'n.°9', exp: 'La novena sinfonía de Beethoven' },
      { label: 'Tonalidad', val: 'en re menor', exp: 'Re menor: oscuro, dramático, solemne' },
      { label: 'Catálogo', val: 'Op. 125', exp: 'El opus que identifica la Novena de Beethoven' },
    ],
  },
  {
    titulo: 'Concierto para piano n.°21 en do mayor, K. 467',
    comp: 'Wolfgang Amadeus Mozart',
    partes: [
      { label: 'Forma', val: 'Concierto para piano', exp: 'Piano solista vs. orquesta, 3 movimientos' },
      { label: 'Número', val: 'n.°21', exp: 'Su vigesimoprimer concierto para piano' },
      { label: 'Tonalidad', val: 'en do mayor', exp: 'Do mayor: luminoso, puro, sereno' },
      { label: 'Catálogo', val: 'K. 467', exp: 'Número 467 en el catálogo Köchel de Mozart' },
    ],
  },
  {
    titulo: 'Suite para violonchelo solo n.°1 en sol mayor, BWV 1007',
    comp: 'Johann Sebastian Bach',
    partes: [
      { label: 'Forma', val: 'Suite para violonchelo solo', exp: 'Serie de danzas para un solo instrumento' },
      { label: 'Número', val: 'n.°1', exp: 'La primera de seis suites para violonchelo' },
      { label: 'Tonalidad', val: 'en sol mayor', exp: 'Sol mayor: alegre, campestre, luminoso' },
      { label: 'Catálogo', val: 'BWV 1007', exp: 'Número 1007 en el catálogo Bach-Werke-Verzeichnis' },
    ],
  },
  {
    titulo: 'Réquiem en re menor, K. 626',
    comp: 'Wolfgang Amadeus Mozart',
    partes: [
      { label: 'Forma', val: 'Réquiem', exp: 'Misa de difuntos para coro, solistas y orquesta' },
      { label: 'Tonalidad', val: 'en re menor', exp: 'Re menor: solemne, grave, oscuro' },
      { label: 'Catálogo', val: 'K. 626', exp: 'Número 626 en el catálogo Köchel. Su última obra.' },
    ],
  },
  {
    titulo: 'Sonata para piano n.°14 en do sostenido menor, Op. 27 n.°2',
    comp: 'Ludwig van Beethoven',
    partes: [
      { label: 'Forma', val: 'Sonata para piano', exp: 'Obra íntima para piano solo' },
      { label: 'Número', val: 'n.°14', exp: 'Su decimocuarta sonata para piano' },
      { label: 'Tonalidad', val: 'en do sostenido menor', exp: 'Oscuro y melancólico, como en Claro de luna' },
      { label: 'Catálogo', val: 'Op. 27 n.°2', exp: 'Opus 27, segunda de dos sonatas de ese grupo' },
    ],
  },
  {
    titulo: 'Sinfonía n.°5 en do menor, Op. 67',
    comp: 'Ludwig van Beethoven',
    partes: [
      { label: 'Forma', val: 'Sinfonía', exp: 'Obra para orquesta completa con 4 movimientos' },
      { label: 'Número', val: 'n.°5', exp: 'La quinta sinfonía de Beethoven' },
      { label: 'Tonalidad', val: 'en do menor', exp: 'La tonalidad de partida es do menor' },
      { label: 'Catálogo', val: 'Op. 67', exp: 'El opus que identifica la Quinta de Beethoven' },
    ],
  },
];

function getPistas(c) {
  return [
    'Viví en el período ' +
      {
        barroco: 'Barroco (1600-1750)',
        clasico: 'Clásico (1750-1820)',
        romantico: 'Romántico (1820-1900)',
        moderno: 'Moderno (s. XX)',
        neocon: 'Contemporáneo (1990-hoy)',
      }[c.era],
    'Una de mis obras más conocidas es: ' + c.obras[0].t,
    c.bio.substring(0, 120) + '...',
    'También compuse: ' + c.obras[1].t,
    'Dato curioso: ' + c.curiosidad.substring(0, 120) + '...',
  ];
}

const listeningNotes = [
  {
    id: 'beethoven',
    title: 'Sinfonía',
    number: 'n.º 5',
    name: 'Sinfonía n.º 5',
    given: 'Ludwig van',
    family: 'Beethoven',
    catalog: 'Op. 67',
    movement: 'Allegro con brio',
    part: 'Primer movimiento',
    context: 'Viena, 1808',
    note: 'Tres notas cortas y una larga. Después de una pausa, la orquesta repite el mismo ritmo un poco más grave.',
    cue: 'Prueba a cantar «ta, ta, ta, taaa». Escucha cuánto dura la última nota antes de que empiece el siguiente grupo.',
  },
  {
    id: 'bach',
    title: 'Suite para violonchelo',
    number: 'n.º 1',
    name: 'Suite para violonchelo n.º 1',
    given: 'Johann Sebastian',
    family: 'Bach',
    catalog: 'BWV 1007',
    movement: 'Preludio',
    part: 'Preludio',
    context: 'Hacia 1720',
    note: 'Suena un solo violonchelo. Empieza con una nota grave y enseguida sube. Las notas van y vienen como una ola.',
    cue: 'Sigue la nota más grave. Intenta tararearla mientras las demás suben y bajan.',
  },
  {
    id: 'mozart',
    title: 'Serenata',
    number: 'n.º 13',
    name: 'Pequeña serenata nocturna',
    given: 'Wolfgang Amadeus',
    family: 'Mozart',
    catalog: 'K. 525',
    movement: 'Allegro',
    part: 'Primer movimiento',
    context: 'Viena, 1787',
    note: 'Los instrumentos empiezan juntos con una melodía que sube a saltos. Un momento después se oye una respuesta más ligera y rápida.',
    cue: 'Mueve la mano hacia arriba cuando suba la melodía. Fíjate en el momento en que cambia de dirección.',
  },
];

const stationNotes = {
  WQXR: [
    'Estados Unidos · Inglés',
    'Escucha a la Filarmónica de Nueva York y a las voces del Metropolitan Opera.',
  ],
  'Opus 94': [
    'México · Español',
    'Conciertos desde el estudio del IMER y programas para descubrir a las compositoras.',
  ],
  'Nacional Clásica': [
    'Argentina · Español',
    'Obras para piano y conciertos de orquesta en la radio pública argentina.',
  ],
  'Radio Clásica': ['España · Español', 'Ópera, música de cámara y conciertos de la Orquesta Sinfónica RTVE.'],
  'France Musique': ['Francia · Francés', 'Escucha conciertos de las orquestas y los coros de Radio France.'],
  'Classic FM': ['Reino Unido · Inglés', 'Música de películas y obras clásicas que eligen los oyentes.'],
};

function readingGuide() {
  let html = '';

  html +=
    '<p class="nom-intro">Prueba con otro título de Beethoven. <em>Sinfonía n.°9 en re menor, Op. 125</em>.</p>';

  // Ejemplo completo desglosado
  html +=
    '<details class="nom-section"><summary>La Novena de Beethoven, parte por parte</summary><div class="nom-section-sub">Reconoce las mismas cuatro pistas en una obra distinta.</div>';
  html += '<div class="nom-ejemplo-completo">';
  html += '<div class="nom-ej-titulo">Sinfonía n.°9 en re menor, Op. 125</div>';
  html += '<div class="nom-ej-sub">Ludwig van Beethoven, 1824</div>';
  html += '<div class="nom-ej-partes">';
  html +=
    '<div class="nom-ej-parte"><div class="nom-ej-parte-label">Forma</div><div class="nom-ej-parte-val">Sinfonía</div><div class="nom-ej-parte-exp">La orquesta toca cuatro movimientos. En el último se suman las voces.</div></div>';
  html += '<div class="nom-ej-flecha">→</div>';
  html +=
    '<div class="nom-ej-parte"><div class="nom-ej-parte-label">Número</div><div class="nom-ej-parte-val">n.°9</div><div class="nom-ej-parte-exp">La novena sinfonía que compuso Beethoven</div></div>';
  html += '<div class="nom-ej-flecha">→</div>';
  html +=
    '<div class="nom-ej-parte"><div class="nom-ej-parte-label">Tonalidad</div><div class="nom-ej-parte-val">re menor</div><div class="nom-ej-parte-exp">La tonalidad principal es re menor.</div></div>';
  html += '<div class="nom-ej-flecha">→</div>';
  html +=
    '<div class="nom-ej-parte"><div class="nom-ej-parte-label">Opus</div><div class="nom-ej-parte-val">Op. 125</div><div class="nom-ej-parte-exp">Op. 125 identifica la Novena.</div></div>';
  html += '</div>';
  html +=
    '<div class="tip-box"><strong>Cómo buscarla</strong> Busca «Beethoven Op. 125» para encontrar la sinfonía completa. Para oír el final con el coro, añade «IV».</div>';
  html += '</div></details>';

  // FORMA
  html +=
    '<details class="nom-section"><summary>1. Qué tipo de obra es</summary><div class="nom-section-sub">Busca una palabra como «sinfonía», «concierto» o «sonata». Si aparecen instrumentos en el título, también sabes quiénes van a tocar.</div>';
  html += '<div class="nom-cat-grid">';
  const formas2 = [
    { n: 'Sinfonía', d: 'Para orquesta, a menudo en cuatro movimientos.' },
    { n: 'Concierto', d: 'Uno o varios solistas dialogan con la orquesta. Suele tener tres movimientos.' },
    { n: 'Sonata', d: 'Para 1-2 instrumentos. Íntima y arquitectónica.' },
    {
      n: 'Cuarteto',
      d: 'Cuatro intérpretes. Un cuarteto de cuerda reúne dos violines, una viola y un violonchelo.',
    },
    { n: 'Quinteto', d: 'Cinco intérpretes. Fíjate en qué instrumento se añade al grupo.' },
    { n: 'Trío', d: '3 instrumentos. Generalmente piano, violín y cello.' },
    { n: 'Serenata', d: 'Música ligera, a menudo para exteriores o veladas.' },
    { n: 'Suite', d: 'Serie de piezas breves basadas en danzas.' },
    { n: 'Obertura', d: 'Introducción orquestal a una ópera o de concierto.' },
    { n: 'Nocturno', d: 'Pieza nocturna, meditativa. Casi siempre para piano.' },
    { n: 'Estudio (Étude)', d: 'Pieza técnica que es también obra de arte. Ver Chopin.' },
    { n: 'Preludio', d: 'Pieza introductoria, o pieza breve independiente.' },
    { n: 'Fuga', d: 'Composición donde un tema se persigue a sí mismo. Ver Bach.' },
    { n: 'Réquiem', d: 'Misa de difuntos cantada para coro, solistas y orquesta.' },
    { n: 'Oratorio', d: 'Obra dramática religiosa sin escenografía ni actuación.' },
    { n: 'Cantata', d: 'Obra vocal con texto, más breve que el oratorio.' },
  ];
  formas2.forEach(function (f) {
    html +=
      '<div class="nom-cat"><div class="nom-cat-name">' +
      f.n +
      '</div><div class="nom-cat-desc">' +
      f.d +
      '</div></div>';
  });
  html += '</div></details>';

  // NÚMERO
  html +=
    '<details class="nom-section"><summary>2. Cómo distinguir los números</summary><div class="nom-section-sub">Fíjate en lo que aparece justo antes de cada número. En la Sonata para piano n.º 14 de Beethoven, Op. 27 n.º 2, cada cifra responde a una pregunta distinta.</div>';
  html += '<div class="nom-cards">';
  html +=
    '<div class="nom-card"><div class="nom-card-head"><span class="nom-badge">n.° / No.</span><div class="nom-card-title">Número de obra</div></div><div class="nom-card-body"><div class="nom-card-desc">El 14 sitúa la obra entre las sonatas para piano de Beethoven. El 27 identifica una publicación con dos sonatas. El 2 indica la segunda de ese par, conocida como Claro de luna.</div><div class="nom-card-example">Op. 27 n.º 1 es la Sonata n.º 13. Op. 27 n.º 2 es la Sonata n.º 14.</div></div></div>';
  html +=
    '<div class="nom-card"><div class="nom-card-head"><span class="nom-badge">I · II · III · IV</span><div class="nom-card-title">Número de movimiento</div></div><div class="nom-card-body"><div class="nom-card-desc">Los números romanos indican qué parte de la obra suena. I, II, III y IV equivalen a primero, segundo, tercero y cuarto. Una misma obra suele ocupar varias pistas en una grabación.</div><div class="nom-card-example">En la Quinta, II. Andante con moto indica el segundo movimiento.</div></div></div>';
  html += '</div></details>';

  // CATÁLOGOS
  html +=
    '<details class="nom-section"><summary>3. Qué significan Op., K., BWV y otras siglas</summary><div class="nom-section-sub">Estas referencias te ayudan a encontrar la misma música en distintas grabaciones. Combina el apellido del compositor con las letras y el número.</div>';
  html += '<div class="nom-cards">';
  const cats = [
    {
      badge: 'Op.',
      title: 'Opus, el más común',
      desc: 'Opus significa «obra». Un número de opus puede corresponder a una pieza o a un grupo. Suele relacionarse con la publicación, aunque las fechas de composición y publicación pueden seguir órdenes distintos.',
      ej: 'Beethoven Op. 125 · Sinfonía n.º 9',
    },
    {
      badge: 'K.',
      title: 'Köchel, catálogo de Mozart',
      desc: 'Ludwig von Köchel catalogó TODAS las obras de Mozart en 1862, décadas después de su muerte. La K seguida de número es el lugar de cada obra en ese catálogo ordenado cronológicamente.',
      ej: 'Mozart K. 331 = obra número 331 en el catálogo Köchel',
    },
    {
      badge: 'BWV',
      title: 'Bach-Werke-Verzeichnis',
      desc: "Significa 'Catálogo de Obras de Bach' en alemán. Creado en 1950 por Wolfgang Schmieder. Bach no numeró sus obras, así que este catálogo las ordena por tipo (cantatas, fugas, suites...).",
      ej: 'Bach BWV 1007 = Suite para cello n.°1',
    },
    {
      badge: 'D.',
      title: 'Deutsch, catálogo de Schubert',
      desc: 'Otto Erich Deutsch catalogó las obras de Schubert en 1951. Schubert murió a los 31 años sin organizar su obra, así que Deutsch lo hizo por él.',
      ej: 'Schubert D. 810 = Cuarteto La muerte y la doncella',
    },
    {
      badge: 'Hob.',
      title: 'Hoboken, catálogo de Haydn',
      desc: 'Anthony van Hoboken catalogó las obras de Haydn. El número va precedido de la categoría: Hob. I = sinfonías, Hob. XVI = sonatas para piano, Hob. XXI = oratorios.',
      ej: 'Haydn Hob. I:94 = Sinfonía n.°94 La Sorpresa',
    },
    {
      badge: 'RV',
      title: 'Ryom-Verzeichnis, catálogo de Vivaldi',
      desc: 'Peter Ryom catalogó las obras de Vivaldi en 1977. Como Vivaldi compuso más de 500 conciertos, este catálogo es esencial para no confundirlos.',
      ej: 'Vivaldi RV 269 = Primavera (de Las Cuatro Estaciones)',
    },
    {
      badge: 'WoO',
      title: 'Ohne Opuszahl (sin opus)',
      desc: "Significa 'sin número de opus' en alemán. Se usa para obras de Beethoven que se publicaron sin asignarles un Opus, generalmente piezas menores o póstumas.",
      ej: 'Beethoven WoO 59 = Para Elisa',
    },
    {
      badge: 'S.',
      title: 'Searle, catálogo de Liszt',
      desc: 'Humphrey Searle catalogó las obras de Franz Liszt. También se usa la numeración de Raabe (R.) en algunos contextos.',
      ej: 'Liszt S. 178 · Sonata en si menor. S. 244/2 · Rapsodia húngara n.º 2.',
    },
  ];
  cats.forEach(function (c) {
    html +=
      '<div class="nom-card"><div class="nom-card-head"><span class="nom-badge">' +
      c.badge +
      '</span><div class="nom-card-title">' +
      c.title +
      '</div></div><div class="nom-card-body"><div class="nom-card-desc">' +
      c.desc +
      '</div><div class="nom-card-example">' +
      c.ej +
      '</div></div></div>';
  });
  html += '</div></details>';

  // TONALIDADES
  html +=
    '<details class="nom-section"><summary>4. Cómo reconocer la tonalidad</summary><div class="nom-section-sub">La primera palabra nombra la nota central, como do o re. La segunda indica el modo, mayor o menor. En inglés verás letras. Por ejemplo, C minor equivale a do menor.</div>';
  html +=
    '<div class="tip-box"><strong>Al escuchar</strong> Las sensaciones que siguen son sugerencias. El ritmo, los instrumentos y la intensidad también influyen en lo que sientes. ¿Qué palabras elegirías tú?</div>';
  html += '<div class="nom-tonos">';
  const tonos = [
    { k: 'Do mayor (C major)', mood: 'Luminoso, puro, solemne', ej: 'Mozart: Sinfonía n.°41 Júpiter' },
    { k: 'Do menor (C minor)', mood: 'Oscuro, dramático, trágico', ej: 'Beethoven: Sinfonía n.°5' },
    { k: 'Re mayor (D major)', mood: 'Brillante, heroico, festivo', ej: 'Brahms: Concierto para violín' },
    { k: 'Re menor (D minor)', mood: 'Solemne, grave, fúnebre', ej: 'Mozart: Réquiem K.626' },
    {
      k: 'Mi mayor (E major)',
      mood: 'Apasionado, cálido, luminoso',
      ej: 'Chopin, segundo movimiento del Concierto para piano n.º 1',
    },
    {
      k: 'Mi menor (E minor)',
      mood: 'Melancólico, íntimo, nostálgico',
      ej: 'Dvořák: Sinfonía Del Nuevo Mundo',
    },
    { k: 'Fa mayor (F major)', mood: 'Pastoral, tranquilo, natural', ej: 'Beethoven: Sinfonía n.°6 Pastoral' },
    { k: 'Sol mayor (G major)', mood: 'Alegre, sencillo, campestre', ej: 'Bach: Suite para cello n.°1' },
    { k: 'La mayor (A major)', mood: 'Lírico, sereno, equilibrado', ej: 'Schubert: Quinteto La trucha' },
    { k: 'La menor (A minor)', mood: 'Íntimo, sombrío, reflexivo', ej: 'Grieg: Concierto para piano' },
    { k: 'Si bemol mayor (B♭ major)', mood: 'Noble, grandioso, orquestal', ej: 'Mozart: Sinfonía n.°39' },
    { k: 'Si menor (B minor)', mood: 'Apasionado, inquieto, trágico', ej: 'Schubert: Sinfonía Incompleta' },
  ];
  tonos.forEach(function (t) {
    html +=
      '<div class="nom-tono"><div class="nom-tono-key">' +
      t.k +
      '</div><div class="nom-tono-mood">' +
      t.mood +
      '</div><div class="nom-tono-ej">Ej: ' +
      t.ej +
      '</div></div>';
  });
  html += '</div></details>';

  // APODOS
  html +=
    '<details class="nom-section"><summary>5. De dónde vienen los apodos</summary><div class="nom-section-sub">Algunos nombres los eligió el compositor. Otros surgieron entre el público, los editores o la crítica. Si dos grabaciones usan nombres distintos, compara sus números de catálogo.</div>';
  html += '<div class="nom-cards">';
  const apodos = [
    {
      badge: 'Apodo de la crítica',
      title: 'Claro de luna · Beethoven',
      desc: 'Beethoven llamó a esta sonata solo Op. 27 n.°2. El apodo Claro de luna lo inventó el crítico Ludwig Rellstab en 1832, 5 años después de la muerte de Beethoven, comparando el 1er movimiento con el reflejo de la luna en el lago de Lucerna.',
    },
    {
      badge: 'Apodo descriptivo',
      title: 'La Trucha · Schubert',
      desc: 'El Quinteto en la mayor D.667 recibe este nombre porque el 4to movimiento usa el tema de un lied que Schubert había compuesto antes: Die Forelle (La trucha). El apodo es completamente descriptivo y correcto.',
    },
    {
      badge: 'Apodo del público',
      title: 'La Sorpresa · Haydn',
      desc: 'El público inglés llamó Sorpresa a la Sinfonía n.º 94. Escucha cómo, en el segundo movimiento, la orquesta y los timbales interrumpen de golpe una frase suave.',
    },
    {
      badge: 'Apodo geográfico',
      title: 'Italiana y Escocesa · Mendelssohn',
      desc: 'Mendelssohn viajó por Europa y sus sinfonías llevan apodos de los lugares que lo inspiraron: la n.°4 es la Italiana (por Roma), la n.°3 la Escocesa (por Edimburgo). Él los aprobó parcialmente.',
    },
    {
      badge: 'Apodo narrativo',
      title: 'La muerte y la doncella · Schubert',
      desc: 'El Cuarteto D.810 toma su nombre del lied Der Tod und das Mädchen que Schubert había compuesto antes. El 2do movimiento usa ese tema como base para sus variaciones. El título describe perfectamente el carácter de la obra.',
    },
    {
      badge: 'Título expresivo',
      title: 'Patética · Beethoven',
      desc: 'A diferencia de otros casos, Beethoven SÍ eligió el título Patética (Gran Sonata Patética Op.13), usando patético en su sentido original griego: que despierta emociones y pasión, no lástima. Pero hoy mucha gente lo malinterpreta.',
    },
  ];
  apodos.forEach(function (a) {
    html +=
      '<div class="nom-card"><div class="nom-card-head"><span class="nom-badge">' +
      a.badge +
      '</span><div class="nom-card-title">' +
      a.title +
      '</div></div><div class="nom-card-body"><div class="nom-card-desc">' +
      a.desc +
      '</div></div></div>';
  });
  html += '</div></details>';

  // GUÍA RÁPIDA
  html += '<details class="nom-section"><summary>6. Guía rápida para leer cualquier título</summary>';
  html +=
    '<div class="tip-box"><strong>Paso 1. La forma:</strong> Busca el tipo de obra y, si se indica, el instrumento.</div>';
  html +=
    '<div class="tip-box"><strong>Paso 2. El número:</strong> Fíjate en qué se está contando. ¿Son sinfonías, sonatas o piezas dentro de un mismo opus?</div>';
  html +=
    '<div class="tip-box"><strong>Paso 3. La tonalidad:</strong> Identifica la nota central y el modo. En sol mayor, por ejemplo, la nota central es sol.</div>';
  html +=
    '<div class="tip-box"><strong>Paso 4. El catálogo:</strong> Anota las letras junto al número para encontrar otras grabaciones de la misma obra.</div>';
  html +=
    '<div class="tip-box"><strong>Paso 5. El apodo:</strong> El apodo te ayuda a reconocer la pieza. Por último, busca el número romano o el nombre del movimiento para elegir la pista.</div>';
  html += '</details>';

  return html;
}
