// 1.3 Funciones Puras - JavaScript

function calcularDiasRetraso(fechaPrestamo, fechaDevolucion, diasPermitidos) {
  const diaPrestamo = Number(fechaPrestamo.split("-")[2]);
  const diaDevolucion = Number(fechaDevolucion.split("-")[2]);

  const diferencia = diaDevolucion - diaPrestamo;
  const retraso = diferencia - diasPermitidos;

  return retraso > 0 ? retraso : 0;
}

function calcularMulta(diasRetraso) {
  return diasRetraso * 0.50;
}


function imprimirResultados() {
  const prestamo = "2024-01-01";
  const devolucion = "2024-01-20";
  const diasPermitidos = 14;

  const diasRetraso = calcularDiasRetraso(prestamo, devolucion, diasPermitidos);
  const multa = calcularMulta(diasRetraso);

  console.log("Cálculo de Retraso y Multa");
  console.log("--------------------------------");
  console.log(`Fecha de préstamo:  ${prestamo}`);
  console.log(`Fecha de devolución: ${devolucion}`);
  console.log(`Días permitidos:     ${diasPermitidos}`);
  console.log(`Días de retraso:     ${diasRetraso}`);
  console.log(`Multa generada:      $${multa.toFixed(2)}`);
}

imprimirResultados();

// Comentarios:

/**
 * ¿Por qué estas funciones son puras?
 * → Porque siempre devuelven el mismo resultado para los mismos parámetros
 *   y no generan efectos secundarios.
 *
 * ¿Qué pasaría si usaras Date.now() dentro?
 * → La función dejaría de ser pura, porque Date.now() cambia cada milisegundo,
 *   lo que significa que la misma entrada produciría resultados distintos.
 *
 * Ventaja de funciones puras para testing:
 * → Son más fáciles de probar porque siempre producen la misma salida 
 *   con los mismos datos, sin depender del estado del sistema.
 */