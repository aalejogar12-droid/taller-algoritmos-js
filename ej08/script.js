const entrada = prompt("Ingrese un número para generar su tabla de multiplicar:");

if (entrada === null || entrada.trim() === "" || isNaN(Number(entrada))) {
  console.log("Entrada inválida. Debe ingresar un número.");
} else {
  const numero = Number(entrada);
  let suma = 0;
  let tabla = "";

  for (let i = 1; i <= 10; i++) {
    const resultado = numero * i;
    suma += resultado;
    tabla += `${numero} x ${i} = ${resultado}\n`;
  }

  tabla += `Suma de resultados: ${suma}`;
  console.log(tabla);
}