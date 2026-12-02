const entrada = prompt("Ingrese la temperatura en grados Celsius (°C):");

// Validamos cancelación, texto vacío o valor no numérico
if (entrada === null || entrada.trim() === "" || isNaN(Number(entrada))) {
  const mensajeError = "Entrada inválida. Debe ingresar un valor numérico.";
  console.log(mensajeError);
  alert(mensajeError);
} else {
  const celsius = Number(entrada);
  const fahrenheit = Number(((celsius * 9) / 5 + 32).toFixed(2));
  const kelvin = Number((celsius + 273.15).toFixed(2));

  const resultado = `${celsius} °C = ${fahrenheit} °F = ${kelvin} K`;
  console.log(resultado);
  alert(resultado);
}