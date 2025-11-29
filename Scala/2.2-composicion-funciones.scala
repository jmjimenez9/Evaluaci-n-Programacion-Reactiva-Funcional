case class Libro(
  id: Int,
  titulo: String,
  precio: Double,
  descuento: Double = 0,
  impuesto: Double = 0
)


val aplicarDescuento: Libro => Libro = libro => {
  val nuevoPrecio = libro.precio * 0.85   // 15% de descuento
  libro.copy(precio = nuevoPrecio, descuento = 0.15)
}

val aplicarImpuesto: Libro => Libro = libro => {
  val precioConIVA = libro.precio * 1.12  // Añade 12% de IVA
  libro.copy(precio = precioConIVA, impuesto = 0.12)
}

val redondearPrecio: Libro => Libro = libro => {
  val redondeado = Math.round(libro.precio * 100) / 100.0
  libro.copy(precio = redondeado)
}


val procesarPrecioFinal =
  aplicarDescuento andThen aplicarImpuesto andThen redondearPrecio


val libros = List(
  Libro(1, "Clean Code", 45.99),
  Libro(2, "Refactoring", 39.99)
)

val librosConPrecioFinal = libros.map(procesarPrecioFinal)


librosConPrecioFinal.foreach(println)

/*
Explicación solicitada:

1) ¿Qué ventaja tiene la composición frente a un solo método grande?

La composición permite dividir una transformación compleja en pasos pequeños,
claros y reutilizables. Cada función (`aplicarDescuento`, `aplicarImpuesto`,
`redondearPrecio`) cumple una única responsabilidad. Esto hace que el código
sea más fácil de leer, mantener y extender sin afectar a las otras partes.

Con un solo método grande sería más difícil entender la lógica, hacer cambios
sin romper algo o reutilizar partes individuales del proceso en otros lugares.

2) ¿Cómo facilita el testing?

Probar funciones pequeñas es mucho más sencillo:
- Puedes probar `aplicarDescuento` aislada.
- Luego probar `aplicarImpuesto`.
- Luego probar `redondearPrecio`.

Cada función es pura (siempre retorna lo mismo para la misma entrada), lo cual
facilita crear tests unitarios deterministas.

Además, si algo falla en la composición, es fácil identificar en qué paso ocurrió.
*/