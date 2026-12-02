class Aprendiz {
  constructor(nombre, documento, ficha) {
    this.nombre = nombre;
    this.documento = documento;
    this.ficha = ficha;
    this.notas = [];
  }

  agregarNota(nota) {
    if (typeof nota !== "number" || isNaN(nota) || nota < 0 || nota > 5) {
      return false;
    }
    this.notas.push(nota);
    return true;
  }

  calcularPromedio() {
    if (this.notas.length === 0) {
      return 0;
    }

    let suma = 0;
    for (const nota of this.notas) {
      suma += nota;
    }
    return suma / this.notas.length;
  }

  obtenerEstado() {
    return this.calcularPromedio() >= 3.0 ? "Aprobado" : "Reprobado";
  }

  mostrarInfo() {
    const promedio = this.calcularPromedio().toFixed(2);
    const listaNotas = this.notas.length > 0 ? this.notas.join(", ") : "Sin notas";

    console.log(`Aprendiz: ${this.nombre} | Ficha: ${this.ficha}`);
    console.log(`Documento: ${this.documento}`);
    console.log(`Notas: ${listaNotas}`);
    console.log(`Promedio: ${promedio} - ${this.obtenerEstado()}`);
    console.log("-----------------------------------");
  }
}

// Instancia 1 (ejemplo del taller)
const aprendiz1 = new Aprendiz("Carlos Pérez", "1020304050", "2901234");
console.log("Agregando 4.5:", aprendiz1.agregarNota(4.5));
console.log("Agregando 3.8:", aprendiz1.agregarNota(3.8));
console.log("Agregando 2.9:", aprendiz1.agregarNota(2.9));
console.log("Agregando 6.5 (inválida):", aprendiz1.agregarNota(6.5));
aprendiz1.mostrarInfo();

// Instancia 2 (prueba sin notas y luego reprobado)
const aprendiz2 = new Aprendiz("María Gómez", "1098765432", "3410534");
console.log("Promedio sin notas:", aprendiz2.calcularPromedio());
aprendiz2.agregarNota(2.1);
aprendiz2.agregarNota(2.8);
aprendiz2.mostrarInfo();