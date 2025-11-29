// 1.1- Paradigmas
const libros = [
  { id: 1, titulo: "Clean Code", categoria: "Programacion", anio: 2008, prestado: false },
  { id: 2, titulo: "Design Patterns", categoria: "Programacion", anio: 1994, prestado: true },
  { id: 3, titulo: "Refactoring", categoria: "Programacion", anio: 1999, prestado: false },
  { id: 4, titulo: "Calculus", categoria: "Matematicas", anio: 2010, prestado: false }
];


// Paradigma IMPERATIVO

function filtrarLibrosImperativo(libros, categoria) {
  const resul = []; 

  for (let i = 0; i < libros.length; i++) {
    if (libros[i].categoria === categoria && libros[i].prestado === false) {
      resul.push(libros[i]);
    }
  }

  for (let i = 0; i < resul.length - 1; i++) {
    for (let j = i + 1; j < resul.length; j++) {
      if (resul[i].anio > resul[j].anio) {
        const temp = resul[i];
        resul[i] = resul[j];
        resul[j] = temp;
      }
    }
  }

  return resul;
}


// Paradigma DECLARATIVO
function filtrarLibrosDeclarativo(libros, categoria) {
  return libros
    .filter(libro => libro.categoria === categoria && libro.prestado === false)
    .sort((a, b) => a.anio - b.anio);
}


console.log("=== Imperativo ===");
console.log(filtrarLibrosImperativo(libros, "Programacion"));

console.log("=== Declarativo ===");
console.log(filtrarLibrosDeclarativo(libros, "Programacion"));