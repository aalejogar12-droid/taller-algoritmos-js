function formatearCOP(valor) {
  return valor.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  });
}

function calcularCompra(valorCompra, esMiembro) {
  if (typeof valorCompra !== "number" || isNaN(valorCompra) || valorCompra <= 0) {
    console.log("Error: el valor de la compra debe ser mayor a $0.");
    return;
  }

  let porcentaje = 0;

  if (valorCompra >= 300000) {
    porcentaje = 20;
  } else if (valorCompra >= 100000) {
    porcentaje = 10;
  }

  // 5% adicional si es miembro
  if (esMiembro) {
    porcentaje += 5;
  }

  const valorDescuento = valorCompra * (porcentaje / 100);
  const totalConDescuento = valorCompra - valorDescuento;
  const envio = totalConDescuento > 150000 ? 0 : 12000;
  const totalFinal = totalConDescuento + envio;

  console.log(`Compra: ${formatearCOP(valorCompra)}, miembro: ${esMiembro ? "sí" : "no"}`);
  console.log(`Descuento: ${porcentaje}% (-${formatearCOP(valorDescuento)})`);
  console.log(`Envío: ${formatearCOP(envio)}`);
  console.log(`Total: ${formatearCOP(totalFinal)}`);
  console.log("-------------------------");
}

// Ejemplo del taller
calcularCompra(320000, true);

// Casos adicionales
calcularCompra(180000, false);
calcularCompra(80000, true);