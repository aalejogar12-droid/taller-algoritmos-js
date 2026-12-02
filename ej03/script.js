const IVA = 0.19;

// Función auxiliar para formatear en pesos colombianos
function formatear(valor) {
  return valor.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  });
}

function generarFactura(producto, precioUnitario, cantidad) {
  if (precioUnitario <= 0 || cantidad <= 0 || !Number.isInteger(cantidad)) {
    console.log("Error: precio y cantidad deben ser válidos y mayores a 0.");
    return;
  }

  const subtotal = precioUnitario * cantidad;
  const valorIva = subtotal * IVA;
  const total = subtotal + valorIva;

  console.log(`Producto: ${producto} x ${cantidad}`);
  console.log(`Subtotal: ${formatear(subtotal)}`);
  console.log(`IVA (19%): ${formatear(valorIva)}`);
  console.log(`Total: ${formatear(total)}`);
  console.log("-------------------------");
}

// Ejemplo del taller
generarFactura("Cuaderno", 5000, 3);

// Casos adicionales
generarFactura("Lapicero", 2500, 5);
generarFactura("Morral", 120000, 1);