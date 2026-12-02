const carrito = [
  { nombre: "Mouse", precio: 45000, cantidad: 2, categoria: "tecnologia" },
  { nombre: "Teclado", precio: 95000, cantidad: 1, categoria: "tecnologia" },
  { nombre: "Cuaderno", precio: 12000, cantidad: 6, categoria: "papeleria" },
  { nombre: "Monitor", precio: 850000, cantidad: 1, categoria: "tecnologia" }
];

const formatearCOP = (valor) =>
  valor.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  });

// (a) Listar cada producto con su subtotal (forEach)
console.log("--- Detalle del carrito ---");
carrito.forEach((p) => {
  const subtotal = p.precio * p.cantidad;
  console.log(`${p.nombre} x ${p.cantidad} -> Subtotal: ${formatearCOP(subtotal)}`);
});

// (b) Calcular el total a pagar (reduce)
const totalPagar = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

// (c) Obtener solo los productos de categoría "tecnologia" (filter)
const productosTecnologia = carrito.filter((p) => p.categoria === "tecnologia");

// (d) Crear un arreglo con los nombres en mayúscula (map)
const nombresMayuscula = carrito.map((p) => p.nombre.toUpperCase());

// (e) Buscar el primer producto con precio mayor a $100.000 (find)
const primerMayor100k = carrito.find((p) => p.precio > 100000);

console.log("---------------------------");
console.log(`Total: ${formatearCOP(totalPagar)}`);
console.log(`Tecnología: ${productosTecnologia.map((p) => p.nombre).join(", ")}`);
console.log("Nombres en mayúscula:", nombresMayuscula);
console.log(
  `Primer producto > $100.000: ${primerMayor100k ? primerMayor100k.nombre : "Ninguno"}`
);