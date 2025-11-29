// 2.3-Map-filter-reduce

function recomendarLibros(libros, usuario, historialPrestamos) {
  return libros
    .filter(libro => usuario.categoriasFavoritas.includes(libro.categoria))
    .map(libro => {
      const prestamo = historialPrestamos.find(p => p.libroId === libro.id);
      const puntosPopularidad = prestamo ? Math.floor(prestamo.cantidad / 10) : 0;
      const puntosRecencia = libro.anio >= 2020 ? 2 : 0;
      const puntosRating = libro.rating ? libro.rating * 10 : 0;
      const score = puntosPopularidad + puntosRecencia + puntosRating;
      return { ...libro, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}

const libros = [
  { id: 1, titulo: "Clean Code", categoria: "Programacion", anio: 2018, rating: 4.5 },
  { id: 2, titulo: "Refactoring", categoria: "Programacion", anio: 2019, rating: 4.7 },
  { id: 3, titulo: "Algebra Lineal", categoria: "Matematicas", anio: 2021, rating: 4.2 },
  { id: 4, titulo: "Historia de Roma", categoria: "Historia", anio: 2015, rating: 4.0 },
  { id: 5, titulo: "Matematicas Avanzadas", categoria: "Matematicas", anio: 2020, rating: 4.8 }
];

const usuario = {
  id: 1,
  categoriasFavoritas: ["Programacion", "Matematicas"]
};

const historialPrestamos = [
  { libroId: 1, cantidad: 45 },
  { libroId: 2, cantidad: 23 },
  { libroId: 3, cantidad: 12 },
  { libroId: 5, cantidad: 8 }
];

const recomendados = recomendarLibros(libros, usuario, historialPrestamos);


console.log(
  "Top libros recomendados:\n" +
  recomendados
    .map(libro => `${libro.titulo} (${libro.categoria}, ${libro.anio}), Score: ${libro.score}`)
    .join("\n")
);
