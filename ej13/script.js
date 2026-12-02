function analizarTemperaturas(temps, dias) {
  if (temps.length === 0 || temps.length !== dias.length) {
    console.log("Error: los vectores deben tener datos y la misma longitud.");
    return;
  }

  let max = temps[0];
  let min = temps[0];
  let indiceMax = 0;
  let indiceMin = 0;
  let suma = 0;

  // Primer recorrido: máximo, mínimo y suma
  for (let i = 0; i < temps.length; i++) {
    const tempActual = temps[i];
    suma += tempActual;

    if (tempActual > max) {
      max = tempActual;
      indiceMax = i;
    }

    if (tempActual < min) {
      min = tempActual;
      indiceMin = i;
    }
  }

  const promedio = suma / temps.length;

  // Segundo recorrido: contar días sobre el promedio
  let diasSobrePromedio = 0;
  for (const temp of temps) {
    if (temp > promedio) {
      diasSobrePromedio++;
    }
  }

  console.log(`Máxima: ${max} °C (${dias[indiceMax]})`);
  console.log(`Mínima: ${min} °C (${dias[indiceMin]})`);
  console.log(`Promedio: ${promedio.toFixed(2)} °C`);
  console.log(`Días sobre el promedio: ${diasSobrePromedio}`);
  console.log("-------------------------");
}

const diasSemana = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

// Ejemplo del taller
analizarTemperaturas([18, 22, 25, 19, 30, 27, 21], diasSemana);

// Caso adicional propio
analizarTemperaturas([15, 16, 14, 20, 22, 19, 18], diasSemana);