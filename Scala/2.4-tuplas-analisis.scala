
case class Prestamo(
  id: Int,
  libroId: Int,
  usuarioId: Int,
  fechaPrestamo: String, 
  activo: Boolean
)

def obtenerEstadisticasUsuario(
  prestamos: List[Prestamo],
  usuarioId: Int
): (Int, Int, Double) = {

  val prestamosUsuario = prestamos.filter(_.usuarioId == usuarioId)

  val totalPrestamos = prestamosUsuario.length

  val prestamosActivos = prestamosUsuario.count(_.activo)

  val meses = prestamosUsuario.map(p => p.fechaPrestamo.take(7)) 
  val mesesDistintos = meses.distinct.length
  val promedioLibrosPorMes = if (mesesDistintos > 0) totalPrestamos.toDouble / mesesDistintos else 0.0

  (totalPrestamos, prestamosActivos, BigDecimal(promedioLibrosPorMes).setScale(2, BigDecimal.RoundingMode.HALF_UP).toDouble)
}


val prestamos = List(
  Prestamo(1, 101, 1, "2024-01-15", false),
  Prestamo(2, 102, 1, "2024-02-10", true),
  Prestamo(3, 103, 1, "2024-03-05", true),
  Prestamo(4, 104, 2, "2024-01-20", true) 
)


val (total, activos, promedio) = obtenerEstadisticasUsuario(prestamos, 1)

println(s"Total: $total, Activos: $activos, Promedio por mes: $promedio")
