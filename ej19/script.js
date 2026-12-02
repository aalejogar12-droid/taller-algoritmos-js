const IVA = 0.19;

function formatearCOP(valor) {
  return valor.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  });
}

class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }

  calcularPrecioFinal() {
    return this.precio * (1 + IVA);
  }

  descripcion() {
    return this.nombre;
  }
}

class ProductoFisico extends Producto {
  constructor(nombre, precio, pesoKg) {
    super(nombre, precio);
    this.pesoKg = pesoKg;
  }

  calcularPrecioFinal() {
    const envio = this.pesoKg * 5000;
    return super.calcularPrecioFinal() + envio;
  }

  descripcion() {
    return `${super.descripcion()} (físico, ${this.pesoKg} kg)`;
  }
}

class ProductoDigital extends Producto {
  constructor(nombre, precio, tamanoMB) {
    super(nombre, precio);
    this.tamanoMB = tamanoMB;
  }

  calcularPrecioFinal() {
    // No paga IVA si cuesta menos de $50.000
    if (this.precio < 50000) {
      return this.precio;
    }
    return super.calcularPrecioFinal();
  }

  descripcion() {
    return `${super.descripcion()} (digital, ${this.tamanoMB} MB)`;
  }
}

function mostrarCatalogo(productos) {
  let totalCatalogo = 0;

  for (const producto of productos) {
    const precioFinal = producto.calcularPrecioFinal();
    totalCatalogo += precioFinal;
    console.log(`${producto.descripcion()}: ${formatearCOP(precioFinal)}`);
  }

  console.log(`Total catálogo: ${formatearCOP(totalCatalogo)}`);
  console.log("-----------------------------------");
}

// Ejemplo exacto del taller
const catalogoPrincipal = [
  new ProductoFisico("Audífonos", 100000, 1),
  new ProductoDigital("Curso HTML", 40000, 300)
];
mostrarCatalogo(catalogoPrincipal);

// Caso adicional (incluye producto digital >= $50.000 que sí paga IVA)
const catalogoExtra = [
  new ProductoFisico("Teclado mecánico", 150000, 2),
  new ProductoDigital("Licencia IDE Pro", 100000, 500)
];
mostrarCatalogo(catalogoExtra);