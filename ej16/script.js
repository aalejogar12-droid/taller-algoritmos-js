const notas = [3.5, 4.8, 2.1, 4.0, 3.9, 1.5, 5.0];
let intercambios = 0;

// Ordenamiento burbuja de mayor a menor
for (let i = 0; i < notas.length - 1; i++) {
  for (let j = 0; j < notas.length - 1 - i; j++) {
    if (notas[j] < notas[j + 1]) {
      [notas[j], notas[j + 1]] = [notas[j + 1], notas[j]];
      intercambios++;
    }
  }
}

// Búsqueda lineal en el vector ordenado
function buscar(vector, notaBuscada) {
  for (let i = 0; i < vector.length; i++) {
    if (vector[i] === notaBuscada) {
      return i;
    }
  }
  return -1;
}

console.log("Ordenado:", notas);
console.log(`Intercambios: ${intercambios}`);

// Casos del taller
console.log("buscar(3.9) ->", buscar(notas, 3.9));
console.log("buscar(2.5) ->", buscar(notas, 2.5));

// Casos adicionales
console.log("buscar(5.0) ->", buscar(notas, 5.0));
console.log("buscar(1.5) ->", buscar(notas, 1.5));