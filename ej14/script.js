function invertir(vector) {
  const resultado = [];

  for (let i = vector.length - 1; i >= 0; i--) {
    resultado.push(vector[i]);
  }

  return resultado;
}

function esPalindromo(texto) {
  if (typeof texto !== "string" || texto.trim() === "") {
    return false;
  }

  // Normalizamos: minúsculas y sin espacios
  const textoLimpio = texto.toLowerCase().replaceAll(" ", "");
  const arregloCaracteres = textoLimpio.split("");
  const arregloInvertido = invertir(arregloCaracteres);
  const textoInvertido = arregloInvertido.join("");

  return textoLimpio === textoInvertido;
}

// Prueba de invertir sin modificar el original
const original = [1, 2, 3, 4];
const invertido = invertir(original);
console.log("Original:", original);
console.log("Invertido:", invertido);

// Pruebas obligatorias del taller
console.log('esPalindromo("Anita lava la tina") ->', esPalindromo("Anita lava la tina"));
console.log('esPalindromo("JavaScript") ->', esPalindromo("JavaScript"));
console.log('esPalindromo("Reconocer") ->', esPalindromo("Reconocer"));

// Pruebas adicionales propias
console.log('esPalindromo("La ruta natural") ->', esPalindromo("La ruta natural"));
console.log('esPalindromo("") ->', esPalindromo(""));