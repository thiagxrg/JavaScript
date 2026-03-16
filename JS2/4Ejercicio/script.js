class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }
}

class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    this.productos.push(producto);
  }

  eliminarProducto(nombre) {
    for (let i = 0; i < this.productos.length; i++) {
      if (this.productos[i].nombre === nombre) {
        this.productos.splice(i, 1);
        return true;
      }
    }

    return false;
  }

  totalCompra() {
    let total = 0;

    for (let i = 0; i < this.productos.length; i++) {
      total += this.productos[i].precio;
    }

    return total;
  }
}

let carrito = new Carrito();

function agregarAlCarrito(nombre, precio) {
  let producto = new Producto(nombre, precio);

  carrito.agregarProducto(producto);

  let lista = document.getElementById("listaCarrito");

  let item = document.createElement("div");

  item.textContent = nombre + " - $" + precio + " ";

  let botonEliminar = document.createElement("button");

  botonEliminar.textContent = "Eliminar";

  botonEliminar.onclick = function () {
    carrito.eliminarProducto(nombre);

    item.remove();

    actualizarTotal();
  };

  item.appendChild(botonEliminar);

  lista.appendChild(item);

  actualizarTotal();
}

function actualizarTotal() {
  let total = carrito.totalCompra();

  document.getElementById("total").textContent = "Total: $" + total;
}
