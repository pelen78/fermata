const tracks=[
 {id:'beethoven',name:'Ludwig van Beethoven',title:'Sinfonía n.º 5',display:'Sinfonía <em>n.º 5</em>',stamp:'1808 · Op. 67 · Allegro con brio',
 text:'Tres notas cortas y una larga. ¿Reconoces ese ritmo cuando la orquesta lo repite un poco más grave?',
 intro:'Marca el comienzo con la mano. Da tres golpes rápidos y mantén la palma en el aire en el cuarto. Acabas de aprender el ritmo que pone en marcha la Quinta de Beethoven.',
 notes:[[0,'Cuatro notas','Cuenta las tres notas del mismo sonido y escucha cómo la última cae y se alarga.'],[3,'La respuesta','Vuelve el mismo gesto, esta vez un poco más abajo. Fíjate en el silencio que queda al final.'],[9,'El ritmo viaja','Las cuerdas se pasan esas cuatro notas. Intenta seguir el ritmo aunque cambie la altura.'],[19,'Otra vez juntos','Escucha el contraste entre los golpes de toda la orquesta y las entradas más suaves que les siguen.']],
 read:'La Quinta se estrenó en Viena en 1808. Si escuchas el primer movimiento completo, intenta seguir solo la duración de las notas. A veces el ritmo que abría la obra pasa al fondo mientras otro instrumento canta una melodía nueva.',
 query:'Beethoven Symphony No. 5 in C minor Op. 67'},
 {id:'bach',name:'Johann Sebastian Bach',title:'Suite para violonchelo n.º 1',display:'Suite para<br>violonchelo <em>n.º 1</em>',stamp:'Hacia 1720 · BWV 1007 · Preludio',
 text:'Un solo violonchelo parece tocar dos voces. Sigue la nota grave mientras las demás suben y bajan.',
 intro:'Escucha los primeros segundos dos veces. La primera, sigue las notas que suben. La segunda, espera el regreso del sonido más grave. El instrumento es el mismo, pero quizá escuches dos líneas distintas.',
 notes:[[0,'El punto de partida','Retén la primera nota grave y espera a que vuelva.'],[7,'La misma figura','Se mantiene el vaivén de la mano que toca el arco, pero cambia el color de los acordes.'],[16,'Dos alturas','Sigue solo los sonidos del fondo. Luego centra tu atención en la línea más aguda.'],[23,'En movimiento','Intenta tararear una nota larga sobre todas esas notas rápidas. ¿Cuándo deja de encajar?']],
 read:'El preludio abre la primera de las seis suites que Bach escribió para violonchelo solo. Después llegan cinco partes más, todas con nombres de danzas. Una buena pareja para comparar es la sarabanda, mucho más reposada, seguida de los minuetos.',
 query:'Bach cello suite no. 1 BWV 1007'},
 {id:'mozart',name:'Wolfgang Amadeus Mozart',title:'Pequeña serenata nocturna',display:'Pequeña serenata<br><em>nocturna</em>',stamp:'1787 · K. 525 · Allegro',
 text:'Las cuerdas empiezan al unísono. Escucha cómo una frase decidida recibe una respuesta juguetona.',
 intro:'Imagina a dos personas que se saludan desde extremos opuestos de un salón. La primera hace un gesto amplio. La segunda recoge la idea y le da un giro.',
 notes:[[0,'El saludo','Escucha el salto hacia arriba y los pequeños espacios entre las notas.'],[6,'La respuesta','Compara esta segunda frase con la anterior. ¿Hacia dónde se dirige ahora la música?'],[12,'Un paso más ligero','Sigue las notas rápidas de los violines y localiza por debajo la pulsación de las cuerdas graves.'],[21,'Un cambio de peso','Intenta marcar un pulso constante aunque haya más notas dentro de cada tiempo.']],
 read:'Mozart escribió esta serenata en 1787 para instrumentos de cuerda. Su nombre en alemán es Eine kleine Nachtmusik. La palabra Allegro, junto al título del primer movimiento, le indica al intérprete que toque con ánimo y rapidez.',
 query:'Mozart Eine kleine Nachtmusik K.525'}
];
const guideItems=[
 ['era','clock','Épocas musicales'],['composers','pen','Compositores'],['form','notes','Formas musicales'],['map','globe','Mapa musical'],['decode','book','Cómo leer una obra'],['stories','pages','Historias para escuchar']
];
const stories=[
 {name:'El pas de deux de El cascanueces',title:'¿Por qué emociona tanto el <em>Pas de deux</em>?',subtitle:'Tchaikovsky · El cascanueces',category:'Ballet',image:'degas',artist:'tchaikovsky',query:'Tchaikovsky The Nutcracker Pas de Deux Andante maestoso',href:'https://www.youtube.com/watch?v=RusC5iqkXMo',
 paragraphs:['Si te sabes de memoria la Danza del Hada de Azúcar y aun así nunca habías oído esta melodía, hay una buena razón. En la suite de concierto de <em>El cascanueces</em> falta uno de los momentos más conmovedores del ballet.','En el segundo acto, el Hada de Azúcar y su compañero bailan un <em>pas de deux</em>. En francés, la expresión significa «paso a dos». La melodía que abre el baile corresponde a la primera parte, el <em>Andante maestoso</em>.','Escucha a los violonchelos. Debajo del brillo del arpa, recorren una escala hacia abajo, paso a paso. Si la tocaras a solas en el piano, quizá te sonaría a ejercicio. Aquí, mientras la melodía desciende, la orquesta crece.','Prueba a escucharla otra vez siguiendo únicamente el arpa. En cuanto entren las cuerdas, fíjate en cuánto cambia el peso de esas mismas notas. ¿En qué momento se te enchina la piel?'],
 more:'https://www.rbo.org.uk/ballet-essentials-the-nutcracker',source:'Royal Ballet and Opera'},
 {name:'Reflejos en el agua',title:'¿Cómo se pinta el agua con un piano?',subtitle:'Debussy · Reflets dans l’eau',category:'Piano',image:'monet',artist:'debussy',query:'Debussy Images Book I Reflets dans l’eau',
 paragraphs:['Imagina un árbol reflejado en un estanque. Una gota cae en mitad de la imagen y las ramas se doblan sin que el árbol se mueva. Intenta escuchar ese instante en <em>Reflets dans l’eau</em>, de Claude Debussy.','Al principio hay tres notas que descienden. Deja que tu oído las separe de los acordes que las rodean. Al poco tiempo aparecen otras notas mucho más rápidas y el dibujo se vuelve difícil de seguir.','En el piano, una tecla que ya soltaste puede seguir sonando gracias al pedal. Prueba a seguir el final de un sonido en vez del inicio del siguiente. ¿Alcanzas a distinguir dónde termina uno y empieza el otro?','Debussy colocó esta pieza al principio de su primer cuaderno de <em>Images</em>. Cuando vuelvas a oírla, busca aquellas tres notas en medio de todo el movimiento.'],
 more:'https://www.barenreiter.co.uk/images-first-series-piano.html',source:'Bärenreiter'}
];
const eras=[
 ['Edad Media','500–1400','Empieza con el canto gregoriano. Varias voces pueden cantar juntas la misma melodía. Compara luego una pieza en la que cada voz lleva su propio camino.','Hildegard von Bingen · O vis aeternitatis'],
 ['Renacimiento','1400–1600','Piensa en un coro. Una voz propone una frase y las otras entran poco a poco, imitándola. Intenta reconocer el inicio de la frase en cada voz.','Josquin des Prez · Ave Maria … virgo serena'],
 ['Barroco','1600–1750','Sigue la línea grave aunque arriba haya un violín lleno de adornos. En muchos conjuntos, un instrumento de teclado y uno de cuerda sostienen juntos el bajo.','Bach · Suite para violonchelo n.º 1'],
 ['Clasicismo','1750–1820','Prueba a tratar las frases como preguntas y respuestas. Escucha sus pausas. ¿Puedes adivinar cuándo va a terminar la siguiente?','Mozart · Pequeña serenata nocturna'],
 ['Romanticismo','1820–1900','Un solo piano puede sonar íntimo en un instante y ocupar toda la sala al siguiente. Escucha qué ocurre cuando el intérprete estira apenas el tiempo antes de llegar a una nota.','Chopin · Nocturno en mi bemol mayor, Op. 9 n.º 2'],
 ['Siglo XX','1900–2000','Compara el agua de Debussy con los acentos irregulares de Stravinsky. En una obra puedes seguir el color del sonido, en la otra es todo un reto llevar el pulso.','Stravinsky · La consagración de la primavera'],
 ['Actualidad','Siglo XXI','El piano y las cuerdas conviven con sonidos electrónicos y grabaciones de ambiente. Escoge un patrón que se repita y escucha las pequeñas diferencias entre una vuelta y la siguiente.','Ólafur Arnalds · Near Light']
];
const forms=[
 ['Sinfonía','Una obra para orquesta dividida, por lo general, en varios movimientos. Escucha cómo una idea breve puede volver con otra forma.','Beethoven · Sinfonía n.º 5'],
 ['Concierto','Uno o varios solistas dialogan con el conjunto. Fíjate en cuándo el violín se adelanta al resto y cuándo regresa a la orquesta.','Vivaldi · La primavera'],
 ['Sonata','En muchas sonatas clásicas, uno o dos instrumentos exploran ideas contrastantes en varios movimientos. Escucha el cambio de carácter entre el primero y el último.','Beethoven · Sonata Claro de luna'],
 ['Ópera','Una historia contada en escena con voces, instrumentos y actuación. Escucha cómo el acompañamiento revela lo que está sintiendo un personaje.','Mozart · La flauta mágica'],
 ['Cuarteto de cuerdas','Dos violines, una viola y un violonchelo. Prueba a seguir al instrumento que se queda con la melodía después del primer violín.','Schubert · La muerte y la doncella'],
 ['Suite','Un conjunto de piezas que pueden contrastar en ritmo y carácter. En las suites barrocas es frecuente encontrar una sucesión de danzas.','Bach · Suite para violonchelo n.º 1'],
 ['Réquiem','Una composición sobre el texto de la misa de difuntos, o inspirada en esa tradición. Presta atención a cómo se combinan coro y solistas.','Mozart · Réquiem en re menor'],
 ['Serenata','Música asociada a veladas y celebraciones. Puede tener varios movimientos y estar escrita para distintos conjuntos instrumentales.','Mozart · Pequeña serenata nocturna']
];
const keys=[
 ['Sinfonía','La forma.','Es una obra para orquesta dividida en partes llamadas movimientos. La Quinta de Beethoven tiene cuatro.'],
 ['n.º 5','El número.','Es la quinta de las nueve sinfonías numeradas de Beethoven. El número vuelve a empezar para otros géneros, como las sonatas.'],
 ['do menor','La tonalidad.','El do es la nota central. El modo menor describe cómo se organizan las otras notas a su alrededor.'],
 ['Op. 67','El catálogo.','Op. significa «obra». Busca «Beethoven Op. 67» y encontrarás esta sinfonía aunque el título esté en otro idioma.']
];
const stations=[
 ['Opus 94','México','https://s2.mexside.net/8016/stream','https://www.imer.mx/opus/'],
 ['WQXR','Estados Unidos','https://stream.wqxr.org/wqxr','https://www.wqxr.org/'],
 ['Nacional Clásica','Argentina','https://sa.mp3.icecast.magma.edge-access.net/sc_rad37','https://www.radionacional.com.ar/'],
 ['Radio Clásica','España','https://dispatcher.rndfnk.com/crtve/rnerc/main/mp3/high','https://www.rtve.es/play/radio/radio-clasica/'],
 ['France Musique','Francia','https://icecast.radiofrance.fr/francemusique-midfi.mp3?id=openapi','https://www.radiofrance.fr/francemusique'],
 ['Classic FM','Reino Unido','https://media-ice.musicradio.com/ClassicFMMP3','https://www.classicfm.com/']
];
const quiz=[
 ['¿De quién son las cuatro notas que abren esta sinfonía?',['Bach','Mozart','Beethoven'],2,'Es el comienzo de la Quinta de Beethoven. Las mismas tres notas cortas y una larga van pasando de instrumento en instrumento.',0],
 ['¿Qué instrumento lleva toda la melodía en este preludio?',['Un violonchelo','Un piano','Una flauta'],0,'Es la primera suite para violonchelo solo de Bach. Las notas graves y agudas vienen del mismo instrumento.',1],
 ['¿Qué obra de Mozart estás escuchando?',['La flauta mágica','Pequeña serenata nocturna','Réquiem'],1,'Es el Allegro inicial de la Pequeña serenata nocturna. El comienzo tiene el carácter de una llamada.',2],
 ['¿Qué significa «Op.» en el título de una obra?',['Ópera','Opus','Orquesta principal'],1,'Opus significa obra en latín. Junto con su número ayuda a identificar una composición.'],
 ['¿Para cuántos bailarines está escrito un pas de deux?',['Uno','Cuatro','Dos'],2,'Deux significa dos en francés. En El cascanueces, el Hada de Azúcar y su compañero bailan uno en el segundo acto.']
];

const people=[
 {
  "id": "bach",
  "name": "Johann Sebastian Bach",
  "era": 2,
  "country": "Alemania",
  "life": "1685–1750, Eisenach, Alemania",
  "works": [
   "El clave bien temperado BWV 846-893",
   "Pasión según San Mateo BWV 244",
   "Suites para violonchelo solo BWV 1007-1012"
  ],
  "bio": "Bach fue organista y dirigió la música de varias iglesias de Leipzig. En sus fugas, una melodía entra sola y luego reaparece en otras voces. Prueba a seguirla como si reconocieras a alguien en una multitud."
 },
 {
  "id": "mozart",
  "name": "Wolfgang Amadeus Mozart",
  "era": 3,
  "country": "Austria",
  "life": "1756–1791, Salzburgo, Austria",
  "works": [
   "Don Giovanni K. 527",
   "Sinfonía n.º 40 en sol menor K. 550",
   "Réquiem en re menor K. 626"
  ],
  "bio": "Desde niño recorrió Europa tocando el teclado. Ya en Viena, Mozart escribió óperas y conciertos en los que los instrumentos parecen personajes. En Don Giovanni, escucha cómo cambia la música en cuanto aparece alguien nuevo."
 },
 {
  "id": "beethoven",
  "name": "Ludwig van Beethoven",
  "era": 3,
  "country": "Alemania",
  "life": "1770–1827, Bonn, Alemania",
  "works": [
   "Sinfonía n.º 9 en re menor Op. 125",
   "Sonata Claro de luna Op. 27 n.º 2",
   "Sinfonía n.º 5 en do menor Op. 67"
  ],
  "bio": "Nació en Bonn e hizo de Viena su hogar. Su pérdida de audición avanzó a lo largo de muchos años. En la Quinta te propone un juego que puedes seguir hasta sin saber leer música. Basta recordar el ritmo de cuatro notas."
 },
 {
  "id": "chopin",
  "name": "Frédéric Chopin",
  "era": 4,
  "country": "Polonia",
  "life": "1810–1849, Żelazowa Wola, Polonia",
  "works": [
   "Nocturnos (21 en total)",
   "Baladas para piano (Op. 23, 38, 47, 52)",
   "Estudios Op. 10 y Op. 25"
  ],
  "bio": "Dejó Polonia siendo muy joven y pasó buena parte de su vida en París. En sus nocturnos, la mano derecha del pianista canta sobre un acompañamiento que se balancea en la izquierda."
 },
 {
  "id": "vivaldi",
  "name": "Antonio Vivaldi",
  "era": 2,
  "country": "Italia",
  "life": "1678–1741, Venecia, Italia",
  "works": [
   "Las Cuatro Estaciones Op. 8 n.º 1-4",
   "Gloria en re mayor RV 589",
   "L'estro armonico Op. 3"
  ],
  "bio": "En Venecia enseñó violín en el Ospedale della Pietà. En Las cuatro estaciones le dio al instrumento más de un papel. Puede ser un pájaro, el viento o un viajero que tiembla de frío."
 },
 {
  "id": "debussy",
  "name": "Claude Debussy",
  "era": 5,
  "country": "Francia",
  "life": "1862–1918, Saint–Germain–en–Laye, Francia",
  "works": [
   "Reflets dans l’eau",
   "Preludio a la siesta de un fauno",
   "La mer (El mar)",
   "Preludios para piano (2 libros)"
  ],
  "bio": "Este compositor francés exploró todo lo que un piano puede sugerir. En sus preludios hay paisajes, huellas en la nieve y hasta una catedral que parece surgir del agua."
 },
 {
  "id": "handel",
  "name": "George Frideric Handel",
  "era": 2,
  "country": "Alemania",
  "life": "1685–1759, Halle, Alemania",
  "works": [
   "El Mesías HWV 56",
   "Música acuática HWV 348-350",
   "Rinaldo HWV 7"
  ],
  "bio": "Se formó en Alemania, viajó por Italia y se instaló en Londres. Escribió para el teatro y para grandes coros. En El Mesías, escucha cómo las voces se van sumando hasta llenar el espacio."
 },
 {
  "id": "schubert",
  "name": "Franz Schubert",
  "era": 4,
  "country": "Austria",
  "life": "1797–1828, Viena, Austria",
  "works": [
   "La bella molinera D.795",
   "El viaje de invierno D.911",
   "Sinfonía n.º 8 Incompleta D.759"
  ],
  "bio": "En Viena convirtió poemas en pequeñas escenas para voz y piano. En su canción La trucha, prueba a seguir lo que hace el piano con el movimiento del agua."
 },
 {
  "id": "wagner",
  "name": "Richard Wagner",
  "era": 4,
  "country": "Alemania",
  "life": "1813–1883, Leipzig, Alemania",
  "works": [
   "El anillo del nibelungo (4 óperas)",
   "Tristán e Isolda",
   "Los maestros cantores de Núremberg"
  ],
  "bio": "En sus óperas relacionó motivos musicales con personajes, objetos e ideas. A veces la orquesta te cuenta quién se acerca antes de que lo veas en el escenario."
 },
 {
  "id": "tchaikovsky",
  "name": "Piotr Tchaikovsky",
  "era": 4,
  "country": "Rusia",
  "life": "1840–1893, Votkinsk, Rusia",
  "works": [
   "Pas de deux · El cascanueces",
   "El lago de los cisnes Op. 20",
   "El cascanueces Op. 71",
   "Sinfonía n.º 6 Patética Op. 74"
  ],
  "bio": "El compositor ruso de El lago de los cisnes y El cascanueces sabía dar movimiento a una melodía. Escucha cómo cambia una frase al pasar de un solo instrumento al conjunto de la orquesta."
 },
 {
  "id": "haydn",
  "name": "Joseph Haydn",
  "era": 3,
  "country": "Austria",
  "life": "1732–1809, Rohrau, Austria",
  "works": [
   "Sinfonía n.º 94 Sorpresa",
   "Cuartetos rusos Op. 33",
   "La Creación Hob.XXI:2"
  ],
  "bio": "Durante décadas fue músico de la familia Esterházy. En la Sinfonía Sorpresa juega con lo que el público espera. Prueba el segundo movimiento sin subir demasiado el volumen."
 },
 {
  "id": "brahms",
  "name": "Johannes Brahms",
  "era": 4,
  "country": "Alemania",
  "life": "1833–1897, Hamburgo, Alemania",
  "works": [
   "Sinfonía n.º 1 en do menor Op. 68",
   "Concierto para violín Op. 77",
   "Réquiem Alemán Op. 45"
  ],
  "bio": "Nació en Hamburgo y trabajó en Viena. En sus intermezzos para piano, una melodía puede esconderse entre las notas más agudas y las más graves."
 },
 {
  "id": "stravinsky",
  "name": "Igor Stravinsky",
  "era": 5,
  "country": "Rusia",
  "life": "1882–1971, Oranienbaum, Rusia",
  "works": [
   "La Consagración de la Primavera",
   "El pájaro de fuego",
   "Petrushka"
  ],
  "bio": "Con sus ballets para los Ballets Rusos de Diáguilev puso el ritmo en primer plano. Intenta adivinar dónde vendrá el siguiente acento en La consagración de la primavera."
 },
 {
  "id": "einaudi",
  "name": "Ludovico Einaudi",
  "era": 6,
  "country": "Italia",
  "life": "1955, Turín, Italia",
  "works": [
   "Nuvole Bianche",
   "Experience",
   "Una Mattina"
  ],
  "bio": "Pianista y compositor italiano. En Nuvole Bianche una figura que se repite sostiene una melodía cada vez más intensa. Escucha qué cambia entre dos repeticiones."
 },
 {
  "id": "richter",
  "name": "Max Richter",
  "era": 6,
  "country": "Alemania",
  "life": "1966, Hameln, Alemania",
  "works": [
   "On the Nature of Daylight",
   "Sleep",
   "Recomposed: Las Cuatro Estaciones"
  ],
  "bio": "En su versión de Las cuatro estaciones trabaja con fragmentos de Vivaldi. Alterna las dos Primaveras e intenta localizar qué parte de la melodía original permanece."
 },
 {
  "id": "zimmer",
  "name": "Hans Zimmer",
  "era": 6,
  "country": "Alemania",
  "life": "1957, Frankfurt, Alemania",
  "works": [
   "Interstellar (BSO 2014)",
   "Time (Inception)",
   "Gladiador (BSO 2000)"
  ],
  "bio": "Combina instrumentos acústicos y electrónicos en sus partituras de cine. En Interstellar, escucha cómo la sonoridad del órgano cambia la sensación de espacio."
 },
 {
  "id": "arnalds",
  "name": "Ólafur Arnalds",
  "era": 6,
  "country": "Islandia",
  "life": "1986, Islandia",
  "works": [
   "Near Light",
   "Saman",
   "re:member"
  ],
  "bio": "El músico islandés mezcla pianos, cuerdas y electrónica. En Near Light, intenta distinguir qué sonido produce un instrumento acústico y cuál parece transformado."
 },
 {
  "id": "johannsson",
  "name": "Jóhann Jóhannsson",
  "era": 6,
  "country": "Islandia",
  "life": "1969–2018, Reikiavik, Islandia",
  "works": [
   "La llegada / Arrival (BSO 2016)",
   "La teoría del todo (BSO 2014)",
   "Orphée"
  ],
  "bio": "En sus partituras para cine, este compositor islandés exploró la frontera entre música y ambiente. Prueba a escuchar La llegada sin imágenes y sigue las voces."
 }
];
