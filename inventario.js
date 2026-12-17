const inventarioLibros = [
  { titulo: "Cien años de soledad", autor: "Gabriel García Márquez", disponible: false },
  { titulo: "La vorágine", autor: "José Eustasio Rivera", disponible: true },
  { titulo: "María", autor: "Jorge Isaacs", disponible: true },
];

inventarioLibros.push({
  titulo: "Delirio",
  autor: "Laura Restrepo",
  disponible: true,
});

const librosDisponibles = inventarioLibros.filter((libro) => libro.disponible);

const [primerLibro] = librosDisponibles;
const { titulo, autor } = primerLibro;

console.log(`Te recomendamos leer "${titulo}", de ${autor}.`);
