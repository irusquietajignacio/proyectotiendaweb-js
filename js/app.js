// Simulador Tienda Online - Entrega 1 - Irusquieta

// Constantes y arrays de productos //
const productos = ["Auriculares", "Teclado", "Mouse", "Monitor", "Notebook"];
const precios = [15000, 20000, 8000, 50000, 250000];

// Variables para el carrito
let carrito = [];
let total = 0;

// Funciones principales //

// Mostrar productos disponibles //
function mostrarProductos() {
  let lista = "Catálogo de productos:\n";
  for (let i = 0; i < productos.length; i++) {
    lista += `${i + 1}. ${productos[i]} - $${precios[i]}\n`;
  }
  return lista;
}

// Agregar producto al carrito //
function agregarProducto(indice) {
  carrito.push(productos[indice]);
  total += precios[indice];
  alert(`✅ Agregaste: ${productos[indice]} ($${precios[indice]})`);
}

// Finalizar compra //
function finalizarCompra() {
  if (carrito.length > 0) {
    alert(
      "🛍️ Gracias por tu compra!\n" +
        "Productos: " +
        carrito.join(", ") +
        "\n" +
        "Total a pagar: $" +
        total
    );
  } else {
    alert("No compraste ningún producto.");
  }
  console.log("Carrito final:", carrito);
  console.log("Total:", total);
}

// Programa principal //

alert("Bienvenido a la Tienda Online!");

// Bucle principal //
let continuar = true;

while (continuar) {
  let opcion = prompt(
    mostrarProductos() +
      "\nElige un producto con su número (o escribe SALIR para terminar)"
  );

  if (opcion === null || opcion.toUpperCase() === "SALIR") {
    continuar = false;
    break;
  }

  opcion = parseInt(opcion);

  if (!isNaN(opcion) && opcion >= 1 && opcion <= productos.length) {
    agregarProducto(opcion - 1);
  } else {
    alert("❌ Opción inválida. Intenta de nuevo.");
  }

  continuar = confirm("¿Quieres seguir comprando?");
}

// Mostrar resumen //
finalizarCompra();
