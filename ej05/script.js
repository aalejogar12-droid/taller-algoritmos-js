function evaluarAprendiz(nota) {
  if (typeof nota !== "number" || isNaN(nota) || nota < 0 || nota > 5) {
    console.log(`Entrada: ${nota} -> "Nota inválida"`);
    return;
  }

  let desempeno;
  if (nota >= 4.6) {
    desempeno = "Superior";
  } else if (nota >= 4.0) {
    desempeno = "Alto";
  } else if (nota >= 3.0) {
    desempeno = "Básico";
  } else {
    desempeno = "Bajo";
  }

  const estado = nota >= 3.0 ? "APRUEBA" : "NO APRUEBA";
  console.log(`Entrada: ${nota} -> "Desempeño ${desempeno} - ${estado}"`);
}

// Ejemplos del taller
evaluarAprendiz(4.2);
evaluarAprendiz(2.5);

// Casos adicionales (incluye límites e inválidos)
evaluarAprendiz(4.8);
evaluarAprendiz(3.0);
evaluarAprendiz(5.5);
evaluarAprendiz(-0.5);