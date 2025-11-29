// 1.4 Funciones vs Métodos - Scala


case class Libro(id: Int, titulo: String, autor: String, categoria: String)


class Biblioteca(libros: List[Libro]) {

  def buscarPorAutor(autor: String): List[Libro] = {
    libros.filter(l => l.autor == autor)
  }
}


object FuncionesBiblioteca {

  def buscarPorAutor(libros: List[Libro], autor: String): List[Libro] = {
    libros.filter(l => l.autor == autor)
  }
}

val libros = List(
  Libro(1, "Clean Code", "Robert Martin", "Programacion"),
  Libro(2, "Refactoring", "Martin Fowler", "Programacion")
)

val biblioteca = new Biblioteca(libros)
val resultado1 = biblioteca.buscarPorAutor("Robert Martin")

val resultado2 = FuncionesBiblioteca.buscarPorAutor(libros, "Robert Martin")

def imprimir(titulo: String, lista: List[Libro]): Unit = {
  println(s"\n$titulo")
  lista.foreach(l => println(s" - ${l.titulo} (${l.autor})"))
}

imprimir("Resultado usando MÉTODO:", resultado1)
imprimir("Resultado usando FUNCIÓN PURA:", resultado2)

// Comentarios 


/**
 * ¿Cuál es la diferencia conceptual?
 *  Un metodo pertenece a una clase y puede usar su estado interno.
 *   Una funcion pura no depende de ningún estado, solo de sus parámetros.
 *
 * ¿Cuándo usar métodos vs funciones puras?
 * Métodos: cuando necesitas trabajar con datos internos de un objeto.
 *   Funciones puras: cuando quieres lógica independiente, reutilizable y predecible.
 *
 * ¿Cuál facilita más el testing y por qué?
 *  Las funciones puras facilitan más el testing porque:
 *    - siempre dan el mismo resultado con la misma entrada
 *    - no dependen de objetos ni estados internos
 *    - no producen efectos secundarios
 */