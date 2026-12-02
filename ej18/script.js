class CuentaBancaria {
  #saldo = 0;
  #historial = [];

  constructor(titular, numeroCuenta) {
    this.titular = titular;
    this.numeroCuenta = numeroCuenta;
  }

  get saldo() {
    return this.#saldo;
  }

  depositar(monto) {
    if (typeof monto !== "number" || isNaN(monto) || monto <= 0) {
      return "Monto inválido. Debe ser mayor a 0.";
    }

    this.#saldo += monto;
    this.#historial.push({
      tipo: "Depósito",
      monto,
      fecha: new Date().toLocaleString("es-CO")
    });

    return `Depósito exitoso. Saldo: ${this.#saldo}`;
  }

  retirar(monto) {
    if (typeof monto !== "number" || isNaN(monto) || monto <= 0) {
      return "Monto inválido. Debe ser mayor a 0.";
    }

    if (monto > this.#saldo) {
      return "Fondos insuficientes";
    }

    this.#saldo -= monto;
    this.#historial.push({
      tipo: "Retiro",
      monto,
      fecha: new Date().toLocaleString("es-CO")
    });

    return `Retiro exitoso. Saldo: ${this.#saldo}`;
  }

  verHistorial() {
    console.log(`--- Historial de ${this.titular} (Cuenta ${this.numeroCuenta}) ---`);
    if (this.#historial.length === 0) {
      console.log("No hay transacciones registradas.");
      return [];
    }
    console.table(this.#historial);
    // Retornamos una copia para proteger el arreglo privado
    return [...this.#historial];
  }
}

// Pruebas del taller + validaciones
const cuenta = new CuentaBancaria("Alejandro García", "001-458920");
console.log(cuenta.depositar(500000));
console.log(cuenta.retirar(800000));
console.log(cuenta.retirar(200000));
console.log(cuenta.depositar(-5000));
console.log("Saldo actual (getter):", cuenta.saldo);
cuenta.verHistorial();