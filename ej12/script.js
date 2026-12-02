const entrada = prompt("Ingrese un número entero n (entre 1 y 20):");
const n = Number(entrada);

if (
  entrada === null ||
  entrada.trim() === "" ||
  isNaN(n) ||
  !Number.isInteger(n) ||
  n < 1 ||
  n > 20
) {
  console.log("Error: debe ingresar un número entero entre 1 y 20.");
} else {
  // (a) Factorial con ciclo for y acumulador multiplicativo en 1
  let factorial = 1;
  for (let i = 1; i <= n; i++) {
    factorial *= i;
  }

  // (b) Fibonacci con ciclo while y variables auxiliares (a, b, siguiente)
  let a = 0;
  let b = 1;
  let contador = 0;
  const serieFibonacci = [];

  while (contador < n) {
    serieFibonacci.push(a);
    const siguiente = a + b;
    a = b;
    b = siguiente;
    contador++;
  }

  console.log(`${n}! = ${factorial}`);
  console.log(`Fibonacci: ${serieFibonacci.join(", ")}`);
}