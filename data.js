const vocabData = [
    { span: "abrigo", art: "el", eng: "the coat", gender: "Masculine" },
    { span: "libro", art: "el", eng: "the book", gender: "Masculine" },
    { span: "hermano", art: "el", eng: "the brother", gender: "Masculine" },
    { span: "piano", art: "el", eng: "the piano", gender: "Masculine" },
    { span: "muchacho", art: "el", eng: "the boy", gender: "Masculine" },
    { span: "restaurante", art: "el", eng: "the restaurant", gender: "Masculine" },
    { span: "cine", art: "el", eng: "the movies", gender: "Masculine" },
    { span: "hotel", art: "el", eng: "the hotel", gender: "Masculine" },
    { span: "pasaporte", art: "el", eng: "the passport", gender: "Masculine" },
    { span: "problema", art: "el", eng: "the problem", gender: "Masculine (Exception ending in -ma)" },
    { span: "clima", art: "el", eng: "the climate", gender: "Masculine (Exception ending in -ma)" },
    { span: "blusa", art: "la", eng: "the blouse", gender: "Feminine" },
    { span: "palabra", art: "la", eng: "the word", gender: "Feminine" },
    { span: "muchacha", art: "la", eng: "the girl", gender: "Feminine" },
    { span: "biblioteca", art: "la", eng: "the library", gender: "Feminine" },
    { span: "estación", art: "la", eng: "the station", gender: "Feminine (ends in -ción)" },
    { span: "ciudad", art: "la", eng: "the city", gender: "Feminine (ends in -dad)" },
    { span: "libertad", art: "la", eng: "the liberty", gender: "Feminine (ends in -tad)" }
];

const adjectiveData = [
    { noun: "vestido", art: "un", translate: "(A red dress)", correct: "rojo", options: ["rojo", "roja", "rojos", "rojas"] },
    { noun: "blusa", art: "una", translate: "(A red blouse)", correct: "roja", options: ["rojo", "roja", "rojos", "rojas"] },
    { noun: "libro", art: "un", translate: "(A pretty book)", correct: "bonito", options: ["bonito", "bonita", "bonitos", "bonitas"] },
    { noun: "palabra", art: "una", translate: "(A pretty word)", correct: "bonita", options: ["bonito", "bonita", "bonitos", "bonitas"] },
    { noun: "muchachos", art: "unos", translate: "(Some tall boys)", correct: "altos", options: ["alto", "alta", "altos", "altas"] },
    { noun: "ciudades", art: "unas", translate: "(Some big cities)", correct: "grandes", options: ["grande", "grandes", "granda", "grandas"] }
];

// --- CHAPTER 2 DATA ---

const pronounData = [
    { prompt: "I", hint: "Talking about yourself", correct: "yo", options: ["yo", "tú", "él", "ella", "nosotros", "ellos"] },
    { prompt: "You", hint: "Informal singular", correct: "tú", options: ["yo", "tú", "él", "Ud.", "nosotros", "vosotros"] },
    { prompt: "He", hint: "Talking about a male", correct: "él", options: ["él", "ella", "yo", "tú", "ellos", "Uds."] },
    { prompt: "She", hint: "Talking about a female", correct: "ella", options: ["él", "ella", "yo", "tú", "ellas", "nosotros"] },
    { prompt: "You", hint: "Formal singular", correct: "Ud.", options: ["tú", "Ud.", "él", "ella", "Uds.", "vosotros"] },
    { prompt: "We", hint: "Masculine or mixed group", correct: "nosotros", options: ["nosotros", "nosotras", "ellos", "ellas", "Uds.", "vosotros"] },
    { prompt: "We", hint: "All female group", correct: "nosotras", options: ["nosotros", "nosotras", "ellos", "ellas", "Uds.", "yo"] },
    { prompt: "They", hint: "Masculine or mixed group", correct: "ellos", options: ["ellos", "ellas", "nosotros", "Uds.", "vosotros", "él"] },
    { prompt: "They", hint: "All female group", correct: "ellas", options: ["ellos", "ellas", "nosotras", "Uds.", "ella", "tú"] },
    { prompt: "You all", hint: "Plural formal (or plural throughout Latin America)", correct: "Uds.", options: ["Uds.", "ellos", "ellas", "nosotros", "Ud.", "tú"] }
];

const serEstarData = [
    { start: "Daniel", end: "muy cansado hoy.", hint: "Health/Condition (He is very tired today)", correct: "está", options: ["es", "está", "son", "están"] },
    { start: "El teléfono y el libro", end: "en la mesa.", hint: "Location (The phone and book are on the table)", correct: "están", options: ["son", "están", "es", "está"] },
    { start: "La mujer", end: "bien.", hint: "Health (The woman is well)", correct: "está", options: ["es", "está", "estoy", "somos"] },
    { start: "¿Dónde", end: "ellos?", hint: "Location (Where are they?)", correct: "están", options: ["son", "están", "es", "está"] },
    { start: "Nosotros", end: "contentos.", hint: "Changing mood (We are glad/happy)", correct: "estamos", options: ["somos", "estamos", "son", "están"] },
    { start: "El carro", end: "rojo.", hint: "Description (The car is red)", correct: "es", options: ["es", "está", "son", "están"] },
    { start: "Nosotros", end: "médicos.", hint: "Profession (We are doctors)", correct: "somos", options: ["somos", "estamos", "son", "están"] },
    { start: "El hombre", end: "de Nueva York.", hint: "Point of origin (The man is from New York)", correct: "es", options: ["es", "está", "son", "están"] },
    { start: "Ellas", end: "mis hermanas.", hint: "Identification/Relationship (They are my sisters)", correct: "son", options: ["son", "están", "es", "está"] },
    { start: "El abrigo", end: "de lana.", hint: "Material (The coat is of wool)", correct: "es", options: ["es", "está", "son", "están"] },
    { start: "La fiesta", end: "en la casa de José.", hint: "Event Location (The party takes place at Joe's house)", correct: "es", options: ["es", "está", "son", "están"] },
    { start: "Yo", end: "enfermo.", hint: "Health/Condition (I am sick)", correct: "estoy", options: ["soy", "estoy", "eres", "estás"] }
];

// --- CHAPTER 3 DATA ---

const intData = [
    { sentence: "es la bolsa de María?", hint: "Which/What (is María's bag?)", correct: "Cuál", options: ["Qué", "Cuál", "Dónde", "Quién"] },
    { sentence: "día es hoy?", hint: "What (day is today?)", correct: "Qué", options: ["Qué", "Cómo", "Por qué", "Cuándo"] },
    { sentence: "están los estudiantes?", hint: "Where (are the students?)", correct: "Dónde", options: ["Dónde", "Cuándo", "Cómo", "Quiénes"] },
    { sentence: "no hay espejos en el baño?", hint: "Why (are there no mirrors in the bathroom?)", correct: "Por qué", options: ["Por qué", "Quién", "Qué", "Cuándo"] },
    { sentence: "libros hay en la librería?", hint: "How many (books are in the bookstore?)", correct: "Cuántos", options: ["Cuántos", "Cuántas", "Qué", "Cuáles"] },
    { sentence: "es la mujer?", hint: "Who (is the woman?)", correct: "Quién", options: ["Quién", "Qué", "Cómo", "Cuál"] },
    { sentence: "están Uds.?", hint: "How (are you all?)", correct: "Cómo", options: ["Cómo", "Dónde", "Qué", "Quiénes"] }
];

const calendarVocabData = [
    { span: "lunes", art: "el", eng: "Monday", category: "Day of the Week" },
    { span: "martes", art: "el", eng: "Tuesday", category: "Day of the Week" },
    { span: "miércoles", art: "el", eng: "Wednesday", category: "Day of the Week" },
    { span: "jueves", art: "el", eng: "Thursday", category: "Day of the Week" },
    { span: "viernes", art: "el", eng: "Friday", category: "Day of the Week" },
    { span: "sábado", art: "el", eng: "Saturday", category: "Day of the Week" },
    { span: "domingo", art: "el", eng: "Sunday", category: "Day of the Week" },
    { span: "enero", art: "el", eng: "January", category: "Month" },
    { span: "febrero", art: "el", eng: "February", category: "Month" },
    { span: "marzo", art: "el", eng: "March", category: "Month" },
    { span: "abril", art: "el", eng: "April", category: "Month" },
    { span: "invierno", art: "el", eng: "winter", category: "Season" },
    { span: "primavera", art: "la", eng: "spring", category: "Season" },
    { span: "verano", art: "el", eng: "summer", category: "Season" },
    { span: "otoño", art: "el", eng: "autumn/fall", category: "Season" }
];

// --- CHAPTER 4 DATA ---

const numbersData = [
    { num: "0", correct: "cero", options: ["cero", "uno", "diez", "nada"] },
    { num: "15", correct: "quince", options: ["quince", "diez y cinco", "cinco", "catorce"] },
    { num: "16", correct: "dieciséis", options: ["dieciséis", "quince y uno", "diez y seis", "seis"] },
    { num: "22", correct: "veintidós", options: ["veinte y dos", "veintidós", "doce", "doscientos"] },
    { num: "34", correct: "treinta y cuatro", options: ["treinticuatro", "treinta y cuatro", "cuarenta y tres", "tres y cuatro"] },
    { num: "100", correct: "cien", options: ["ciento", "mil", "cien", "cincos"] },
    { num: "110", correct: "ciento diez", options: ["ciento y diez", "cien diez", "ciento diez", "mil diez"] },
    { num: "200", correct: "doscientos", options: ["docientos", "dos cientos", "doscientos", "doscientas"] },
    { num: "1000", correct: "mil", options: ["un mil", "cien", "mil", "miles"] },
    { num: "1992", correct: "mil novecientos noventa y dos", options: ["diecinueve noventa y dos", "mil novecientos noventa y dos", "mil nueve noventa y dos", "un mil novecientos"] },
    { num: "21", correct: "veintiuno", options: ["veinte y uno", "veintiuno", "veintiun", "doce y nueve"] }
];

// --- CHAPTERS 5 - 7 DATA (Verbs) ---

const ch5Data = [
    { pronoun: "Yo", hint: "(hablar - to speak)", correct: "hablo", options: ["hablo", "hablas", "habla", "hablamos"] },
    { pronoun: "Tú", hint: "(comer - to eat)", correct: "comes", options: ["como", "comes", "come", "comen"] },
    { pronoun: "Él", hint: "(vivir - to live)", correct: "vive", options: ["vivo", "vives", "vive", "viven"] },
    { pronoun: "Nosotros", hint: "(cantar - to sing)", correct: "cantamos", options: ["canto", "cantan", "cantáis", "cantamos"] },
    { pronoun: "Ellos", hint: "(aprender - to learn)", correct: "aprenden", options: ["aprendo", "aprenden", "aprende", "aprendemos"] },
    { pronoun: "Uds.", hint: "(escribir - to write)", correct: "escriben", options: ["escribes", "escribo", "escriben", "escribimos"] }
];

const ch6Data = [
    { pronoun: "Yo", hint: "(tener - to have)", correct: "tengo", options: ["teno", "tengo", "tienes", "tiene"] },
    { pronoun: "Tú", hint: "(hacer - to do/make)", correct: "haces", options: ["hago", "haces", "hace", "hacemos"] },
    { pronoun: "Yo", hint: "(salir - to leave/go out)", correct: "salgo", options: ["salo", "sales", "sale", "salgo"] },
    { pronoun: "Ellos", hint: "(poder - to be able to)", correct: "pueden", options: ["poden", "pueden", "puedo", "podemos"] },
    { pronoun: "Nosotros", hint: "(querer - to want)", correct: "queremos", options: ["queremos", "quremos", "quieremos", "quiero"] },
    { pronoun: "Ella", hint: "(jugar - to play)", correct: "juega", options: ["juega", "juga", "juego", "jugan"] },
    { pronoun: "Yo", hint: "(saber - to know facts)", correct: "sé", options: ["sabo", "se", "sé", "sabe"] }
];

const ch7Data = [
    { start: "Nosotros", end: "viajar mañana.", hint: "(We are going to travel tomorrow)", correct: "vamos a", options: ["vamos a", "vamos", "ir a", "van a"] },
    { start: "Yo", end: "la escuela.", hint: "(I'm going to the school)", correct: "voy a", options: ["voy a", "vengo a", "fui", "voy"] },
    { start: "¿Tú", end: "estudiar hoy?", hint: "(Are you going to study today?)", correct: "vas a", options: ["vas a", "va a", "vamos a", "vas"] },
    { start: "Ellos", end: "razón.", hint: "Idiom: (They are right / They have reason)", correct: "tienen", options: ["son", "están", "tienen", "hacen"] },
    { start: "Yo", end: "mucho frío.", hint: "Idiom: (I am very cold / I have much cold)", correct: "tengo", options: ["estoy", "soy", "hago", "tengo"] },
    { start: "Ella", end: "que trabajar.", hint: "Idiom: (She has to work)", correct: "tiene", options: ["tiene", "va", "es", "está"] }
];

// --- CHAPTERS 8 - 10 DATA ---

const ch8Data = [
    { start: "Este es", end: "libro.", hint: "Possessive Adjective: (This is my book)", correct: "mi", options: ["mí", "mi", "mío", "mis"] },
    { start: "Prefiero", end: "carro.", hint: "Demonstrative: (I prefer that car [farther away])", correct: "ese", options: ["esto", "este", "ese", "eso"] },
    { start: "Juan es", end: "alto que yo.", hint: "Comparative: (Juan is taller than me)", correct: "más", options: ["más", "menos", "tan", "mejor"] },
    { start: "Ella canta", end: ".", hint: "Adverb: (She sings beautifully/beautifulmente)", correct: "hermosamente", options: ["hermosa", "hermosamente", "hermoso", "hermosamenta"] },
    { start: "¿Dónde están", end: "llaves?", hint: "Possessive Adjective: (Where are your keys? - informal)", correct: "tus", options: ["tu", "tus", "su", "sus"] },
    { start: "Es el", end: "día de mi vida.", hint: "Superlative: (It's the best day of my life)", correct: "mejor", options: ["más bueno", "mejor", "buenísimo", "mayor"] }
];

const ch9Data = [
    { start: "No veo a", end: "aquí.", hint: "Negative: (I don't see anyone here)", correct: "nadie", options: ["nada", "nadie", "nunca", "ningún"] },
    { start: "Yo", end: "como carne.", hint: "Negative: (I never eat meat)", correct: "nunca", options: ["nada", "nunca", "tampoco", "nadie"] },
    { start: "No tengo", end: "que decir.", hint: "Negative: (I have nothing to say)", correct: "nada", options: ["nada", "ningún", "nadie", "tampoco"] },
    { start: "Lo hago", end: "ti.", hint: "Preposition: (I do it for you [recipient])", correct: "para", options: ["por", "para", "de", "a"] },
    { start: "Caminamos", end: "el parque.", hint: "Preposition: (We walk through the park)", correct: "por", options: ["por", "para", "en", "a"] },
    { start: "Estudio", end: "ser médico.", hint: "Preposition: (I study [in order] to be a doctor)", correct: "para", options: ["por", "para", "de", "con"] }
];

const ch10Data = [
    { start: "(A mí)", end: "gusta leer.", hint: "Indirect Object Pronoun: (I like to read)", correct: "me", options: ["me", "te", "le", "nos"] },
    { start: "(A ella)", end: "gustan los gatos.", hint: "Indirect Object Pronoun: (She likes cats)", correct: "le", options: ["me", "te", "le", "les"] },
    { start: "(A nosotros)", end: "gusta la música.", hint: "Indirect Object Pronoun: (We like the music)", correct: "nos", options: ["nos", "os", "les", "le"] },
    { start: "¿A ti", end: "gusta el libro?", hint: "Indirect Object Pronoun: (Do you like the book?)", correct: "te", options: ["me", "te", "le", "les"] },
    { start: "Yo", end: "doy el libro a él.", hint: "Indirect Object Pronoun: (I give the book to him)", correct: "le", options: ["lo", "le", "se", "la"] },
    { start: "A los turistas", end: "gustan las playas.", hint: "Indirect Object Pronoun: (The tourists like the beaches)", correct: "les", options: ["nos", "les", "le", "los"] }
];
