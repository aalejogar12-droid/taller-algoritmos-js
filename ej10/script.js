let cantidadPares = 0;
let cantidadImpares = 0;
let multiplos3y5 = 0;
let sumaPares = 0;
let sumaImpares = 0;

for (let n = 1; n <= 100; n++) {
  if (n % 2 === 0) {
    cantidadPares++;
    sumaPares += n;
  } else {
    cantidadImpares++;
    sumaImpares += n;
  }

  // Condicional independiente porque un múltiplo de 15 también es par o impar
  if (n % 15 === 0) {
    multiplos3y5++;
  }
}

console.log(`Pares: ${cantidadPares} (suma ${sumaPares})`);
console.log(`Impares: ${cantidadImpares} (suma ${sumaImpares})`);
console.log(`Múltiplos de 3 y 5: ${multiplos3y5}`);