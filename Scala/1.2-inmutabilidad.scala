case class Prestamo(
  id: Int,
  usuarioId: Int,
  libroId: Int,
  activo: Boolean,
  fechaPrestamo: String
)

def devolverLibro(prestamos: List[Prestamo], prestamoId: Int): List[Prestamo] = {
  prestamos.map(p =>
    if (p.id == prestamoId) p.copy(activo = false)
    else p
  )
}

val prestamos = List(
  Prestamo(1, 101, 201, true, "2024-01-15"),
  Prestamo(2, 102, 202, true, "2024-01-20")
)

val prestamosActualizados = devolverLibro(prestamos, 1)

println("Préstamos originales:")
prestamos.map { p =>
  println(s" - ID: ${p.id} , Usuario: ${p.usuarioId} , Libro: ${p.libroId} , Activo: ${p.activo} , Fecha: ${p.fechaPrestamo}")
}

println("\nPréstamos actualizados:")
prestamosActualizados.map { p =>
  println(s" - ID: ${p.id} , Usuario: ${p.usuarioId} , Libro: ${p.libroId} , Activo: ${p.activo} , Fecha: ${p.fechaPrestamo}")
}
