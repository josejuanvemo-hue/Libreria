// ============================================================
//  CATÁLOGO DE LA LIBRERÍA — Círculo y Creación Literaria
//  Edita este archivo para actualizar libros y eventos.
//  No necesitas saber programar, solo sigue el formato.
// ============================================================

// ── INFORMACIÓN DE LA LIBRERÍA ──────────────────────────────
const INFO = {
  nombre: "Círculo y Creación Literaria",
  slogan: "Un espacio para leer, crear y encontrarse",
  whatsapp: "526441234567", // ← Cambia este número (con código de país, sin + ni espacios)
  mensaje_whatsapp: "Hola, me interesa el libro: ", // Se agrega el título automáticamente
  facebook: "https://www.facebook.com/circuloycreacion",
  instagram: "https://www.instagram.com/circuloycreacionliteraria",
  direccion: "Hermosillo, Sonora", // ← Actualiza con la dirección real
  horario: "Lunes a Viernes 10:00 – 20:00 · Sábado 10:00 – 14:00",
};

// ── LIBROS ──────────────────────────────────────────────────
// Para agregar un libro, copia un bloque { } y pégalo al final de la lista (antes del ] )
// disponible: true = en existencia | false = agotado
const LIBROS = [
  {
    titulo: "Pedro Páramo",
    autor: "Juan Rulfo",
    genero: "Narrativa mexicana",
    precio: 180,
    disponible: true,
    portada: "https://covers.openlibrary.org/b/isbn/9789681603434-L.jpg",
    descripcion: "Una de las obras cumbre de la literatura latinoamericana. Un hijo viaja al pueblo fantasma de su padre.",
  },
  {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    genero: "Realismo mágico",
    precio: 250,
    disponible: true,
    portada: "https://covers.openlibrary.org/b/isbn/9780060883287-L.jpg",
    descripcion: "La saga de la familia Buendía en el mítico Macondo. Premio Nobel de Literatura.",
  },
  {
    titulo: "Ficciones",
    autor: "Jorge Luis Borges",
    genero: "Cuentos",
    precio: 195,
    disponible: true,
    portada: "https://covers.openlibrary.org/b/isbn/9788420633138-L.jpg",
    descripcion: "Laberintos, espejos, bibliotecas infinitas. El universo borgeano en su máxima expresión.",
  },
  {
    titulo: "La casa de los espíritus",
    autor: "Isabel Allende",
    genero: "Narrativa latinoamericana",
    precio: 220,
    disponible: false,
    portada: "https://covers.openlibrary.org/b/isbn/9788401242472-L.jpg",
    descripcion: "Una saga familiar que entreteje amor, política y magia en América Latina.",
  },
  {
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    genero: "Clásico universal",
    precio: 150,
    disponible: true,
    portada: "https://covers.openlibrary.org/b/isbn/9788498381498-L.jpg",
    descripcion: "Un pequeño príncipe que viaja por planetas buscando la esencia de las cosas.",
  },
  {
    titulo: "Rayuela",
    autor: "Julio Cortázar",
    genero: "Narrativa latinoamericana",
    precio: 240,
    disponible: true,
    portada: "https://covers.openlibrary.org/b/isbn/9788437604572-L.jpg",
    descripcion: "Una novela que puede leerse en múltiples órdenes. El juego, el amor, París y Buenos Aires.",
  },
];

// ── EVENTOS ─────────────────────────────────────────────────
// Para agregar un evento, copia un bloque { } y pégalo al final de la lista
// tipo: "taller" | "curso" | "platica" | "lectura" | "otro"
const EVENTOS = [
  {
    titulo: "Taller de escritura creativa",
    tipo: "taller",
    fecha: "Sábados de mayo",
    hora: "11:00 – 13:00",
    descripcion: "Exploramos técnicas narrativas para encontrar tu voz como escritor. Abierto a todos los niveles.",
    cupo: "12 personas",
    costo: "Consultar",
  },
  {
    titulo: "Club de lectura — Pedro Páramo",
    tipo: "lectura",
    fecha: "15 de mayo, 2025",
    hora: "18:00 – 20:00",
    descripcion: "Lectura comentada y discusión de la obra de Juan Rulfo. Trae tu ejemplar o adquiérelo aquí.",
    cupo: "Abierto",
    costo: "Gratis",
  },
  {
    titulo: "Plática: La poesía como herramienta",
    tipo: "platica",
    fecha: "22 de mayo, 2025",
    hora: "17:00 – 18:30",
    descripcion: "Una conversación sobre el lenguaje poético y cómo puede transformar nuestra escritura cotidiana.",
    cupo: "Abierto",
    costo: "Gratis",
  },
  {
    titulo: "Curso: Introducción a la narrativa",
    tipo: "curso",
    fecha: "Junio 2025 — 4 sesiones",
    hora: "Viernes 18:00 – 20:00",
    descripcion: "Fundamentos del cuento y la novela corta. Estructura, personajes, tiempo y espacio narrativo.",
    cupo: "10 personas",
    costo: "Consultar",
  },
];
