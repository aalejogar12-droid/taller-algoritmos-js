const entradaCantidad = prompt("¿Cuántos aprendices tiene la ficha?");
const cantidad = Number(entradaCantidad);

if (
  entradaCantidad === null ||
  entradaCantidad.trim() === "" ||
  isNaN(cantidad) ||
  !Number.isInteger(cantidad) ||
  cantidad <= 0
) {
  console.log("Cantidad inválida. Debe ingresar un entero mayor a 0.");
} else {
  let sumaNotas = 0;
  let aprobados = 0;
  let reprobados = 0;
  let cancelado = false;

  for (let i = 1; i <= cantidad; i++) {
    let notaValida = false;
    let nota = 0;

    // Si la nota está fuera de rango, se vuelve a pedir sin contarla
    while (!notaValida) {
      const entradaNota = prompt(`Ingrese la nota del aprendiz ${i} (0 a 5):`);

      if (entradaNota === null) {
        cancelado = true;
        break;
      }

      nota = Number(entradaNota);
      if (entradaNota.trim() !== "" && !isNaN(nota) && nota >= 0 && nota <= 5) {
        notaValida = true;
      } else {
        alert("Nota inválida. Ingrese un valor entre 0 y 5.");
      }
    }

    if (cancelado) {
      console.log("Proceso cancelado por el usuario.");
      break;
    }

    sumaNotas += nota;
    if (nota >= 3.0) {
      aprobados++;
    } else {
      reprobados++;
    }
  }

  if (!cancelado) {
    const promedio = sumaNotas / cantidad;
    console.log(
      `Promedio: ${promedio.toFixed(2)} | Aprobados: ${aprobados} | Reprobados: ${reprobados}`
    );
  }
}