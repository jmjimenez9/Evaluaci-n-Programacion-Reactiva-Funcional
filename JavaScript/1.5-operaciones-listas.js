//1.5-operaciones-listas

function generarReporteCompleto(libros, prestamos, usuarios) {
  return {


    librosPorCategoria: libros.reduce((acc, libro) => {
      acc[libro.categoria] = (acc[libro.categoria] || 0) + 1;
      return acc;
    },{}),

  
    usuariosMasActivos: usuarios
      .map(usuario => ({
        nombre: usuario.nombre,
        cantidadPrestamos: prestamos.filter(p => p.usuarioId === usuario.id).length
      }))
      .sort((a, b) => b.cantidadPrestamos - a.cantidadPrestamos)
      .slice(0, 5),

  
    librosMasPrestados: Object.entries(
      prestamos.reduce((acc, prestamo) => {
        acc[prestamo.libroId] = (acc[prestamo.libroId] || 0) + 1;
        return acc;
      }, {})
    ).map(([libroId, veces]) => ({
      libroId: Number(libroId),
      veces
    })).sort((a, b) => b.veces - a.veces),

  
    tasaPrestamosActivos:
      (prestamos.filter(p => p.activo).length / prestamos.length * 100).toFixed(2) + "%"
  };
}

const libros = [
  { id: 1, titulo: "Clean Code", categoria: "Programacion" },
  { id: 2, titulo: "Refactoring", categoria: "Programacion" },
  { id: 3, titulo: "1984", categoria: "Novela" }
];

const usuarios = [
  { id: 101, nombre: "Ana" },
  { id: 102, nombre: "Luis" },
  { id: 103, nombre: "Carlos" }
];

const prestamos = [
  { usuarioId: 101, libroId: 1, activo: true },
  { usuarioId: 101, libroId: 2, activo: false },
  { usuarioId: 102, libroId: 1, activo: true },
  { usuarioId: 103, libroId: 3, activo: false }
];

function imprimirReporte(reporte) {
  console.log("REPORTE COMPLETO DE LA BIBLIOTECA");
  console.log("--------------------------------------");

  console.log("\nLibros por categoría:");
  console.log(reporte.librosPorCategoria);

  console.log("\nUsuarios más activos:");
  reporte.usuariosMasActivos.forEach(u =>
    console.log(` - ${u.nombre}: ${u.cantidadPrestamos} préstamos`)
  );

  console.log("\nLibros más prestados:");
  reporte.librosMasPrestados.forEach(l =>
    console.log(` - Libro ID ${l.libroId}: ${l.veces} veces`)
  );

  console.log("\nTasa de préstamos activos:");
  console.log(reporte.tasaPrestamosActivos);
}

const reporte = generarReporteCompleto(libros, prestamos, usuarios);
imprimirReporte(reporte);
