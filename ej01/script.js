// Caso principal del taller
const nombre = "Laura";
const peso = 62;
const estatura = 1.65;

if (peso > 0 && estatura > 0) {
  const imc = peso / (estatura ** 2);
  console.log(`${nombre}, tu IMC es ${imc.toFixed(2)}`);
} else {
  console.log("Error: el peso y la estatura deben ser mayores a 0.");
}

// Función para probar casos adicionales propios
function probarIMC(nombrePersona, pesoKg, estaturaM) {
  if (pesoKg <= 0 || estaturaM <= 0) {
    console.log(`${nombrePersona}: datos inválidos (peso y estatura deben ser > 0).`);
    return;
  }
  const imc = pesoKg / (estaturaM ** 2);
  console.log(`${nombrePersona}, tu IMC es ${imc.toFixed(2)}`);
}

// Casos de prueba adicionales
probarIMC("Alejandro", 75, 1.78);
probarIMC("Sofía", 54, 1.60);
probarIMC("Caso inválido", 70, 0);