const entrada = prompt("Ingrese un número entero:");

if (entrada === null || entrada.trim() === "") {
  console.log("No se ingresó ningún número.");
} else {
  const numero = Number(entrada);

  if (isNaN(numero) || !Number.isInteger(numero)) {
    console.log("Error: debe ingresar un número entero válido.");
  } else {
    // Signo con if / else if / else
    let signo;
    if (numero > 0) {
      signo = "positivo";
    } else if (numero < 0) {
      signo = "negativo";
    } else {
      signo = "cero";
    }

    // Paridad con operador módulo y operador ternario
    const paridad = numero % 2 === 0 ? "par" : "impar";

    console.log(`El número ${numero} es ${signo} y ${paridad}`);
  }
}