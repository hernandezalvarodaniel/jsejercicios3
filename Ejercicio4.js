function Carrito() {
  this.productos = [];

  this.total = 0;

  this.agregarProducto = function(nombre, precio) {
    this.productos.push({ nombre, precio });
    this.total += precio;
    console.log(`Producto agregado: ${nombre} ($${precio})`);
  };

  this.calcularDescuento = function() {
    if (this.total > 100) {
      let descuento = this.total * 0.10;
      console.log(`Total: $${this.total} - 10% de descuento = $${this.total - descuento}`);
    } else if (this.total > 50) {
      let descuento = this.total * 0.05;
      console.log(`Total: $${this.total} - 5% de descuento = $${this.total - descuento}`);
    } else {
      console.log(`Total: $${this.total} (sin descuento)`);
    }
  };
}

// Prueba
let carrito = new Carrito();
carrito.agregarProducto("Jabon", 30);
carrito.agregarProducto("Pan", 40);
carrito.agregarProducto("Papel", 60);
carrito.calcularDescuento();
