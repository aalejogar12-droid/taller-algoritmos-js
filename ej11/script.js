const numeroSecreto = Math.floor(Math.random() * 50) + 1;
const MAX_INTENTOS = 7;

let intentos = 0;
let adivino = false;
let cancelado = false;

while (!adivino && intentos < MAX_INTENTOS) {
  const entrada = prompt(
    `Intento ${intentos + 1} de ${MAX_INTENTOS}. Adivina el número (1 a 50):`
  );

  if (entrada === null) {
    cancelado = true;
    break;
  }

  const numeroUsuario = Number(entrada);

  if (
    entrada.trim() === "" ||
    isNaN(numeroUsuario) ||
    !Number.isInteger(numeroUsuario) ||
    numeroUsuario < 1 ||
    numeroUsuario > 50
  ) {
    alert("Por favor, ingrese un número entero válido entre 1 y 50.");
    continue;
  }

  intentos++;

  if (numeroUsuario === numeroSecreto) {
    adivino = true;
    const mensaje = `¡Ganaste en ${intentos} intentos!`;
    console.log(`Intento ${intentos}: ${numeroUsuario} -> "${mensaje}"`);
    alert(mensaje);
  } else if (numeroUsuario < numeroSecreto) {
    console.log(`Intento ${intentos}: ${numeroUsuario} -> "El número es mayor"`);
    alert("El número es mayor");
  } else {
    console.log(`Intento ${intentos}: ${numeroUsuario} -> "El número es menor"`);
    alert("El número es menor");
  }
}

if (cancelado) {
  console.log("Juego cancelado por el usuario.");
} else if (!adivino) {
  const mensajeDerrota = `Se acabaron los ${MAX_INTENTOS} intentos. El número secreto era ${numeroSecreto}.`;
  console.log(mensajeDerrota);
  alert(mensajeDerrota);
}