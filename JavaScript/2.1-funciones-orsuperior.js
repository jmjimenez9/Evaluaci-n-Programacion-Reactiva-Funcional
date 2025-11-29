// 2.2- Funciones de Orden Superior

// Requisito A
function crearFiltrador(criterio) {
  return function(libro) {
    if (criterio.categoria) return libro.categoria === criterio.categoria;

    if (criterio.anio && criterio.operador) {
      if (criterio.operador === "mayor") return libro.anio > criterio.anio;
      if (criterio.operador === "menor") return libro.anio < criterio.anio;
      if (criterio.operador === "igual") return libro.anio === criterio.anio;
    }

    return true;
  };
}

const libros = [
  { titulo: "Clean Code", categoria: "Programacion", anio: 2018 },
  { titulo: "Refactoring", categoria: "Programacion", anio: 2019 },
  { titulo: "1984", categoria: "Novela", anio: 2021 },
  { titulo: "El Principito", categoria: "Infantil", anio: 2020 }
];

const filtrarProgramacion = crearFiltrador({ categoria: "Programacion" });
const librosProgramacion = libros.filter(filtrarProgramacion);
console.log("Libros de Programación:");
librosProgramacion.forEach(libro =>
  console.log(`- ${libro.titulo} (${libro.categoria}, ${libro.anio})`)
);

const filtrarRecientes = crearFiltrador({ anio: 2020, operador: "mayor" });
const librosRecientes = libros.filter(filtrarRecientes);
console.log("\nLibros recientes (anio > 2020):");
librosRecientes.forEach(libro =>
  console.log(`- ${libro.titulo} (${libro.categoria}, ${libro.anio})`)
);

// Requisito B
function procesarPrestamos(prestamos, estrategia) {
  return prestamos.map(prestamo => estrategia(prestamo));
}

const prestamos = [
  { id: 1, usuario: "Ana", libro: "Clean Code", diasRetraso: 2 },
  { id: 2, usuario: "Luis", libro: "1984", diasRetraso: 5 }
];

const calcularMultas = (prestamo) => {
  const multa = prestamo.diasRetraso * 0.5;
  return { ...prestamo, multa };
};

const enviarRecordatorios = (prestamo) => {
  console.log(`Recordatorio enviado a ${prestamo.usuario} por el libro ${prestamo.libro}`);
  return prestamo;
};

const prestamosConMulta = procesarPrestamos(prestamos, calcularMultas);
console.log("\nPréstamos con multa:");
prestamosConMulta.forEach(prestamo =>
  console.log(`- ${prestamo.usuario} debe pagar $${prestamo.multa} por el libro "${prestamo.libro}"`)
);

procesarPrestamos(prestamos, enviarRecordatorios);
