class Producto {
  constructor(nombre, precio, cantidad) {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
  }
  valorTotal() {
    return this.precio * this.cantidad;
  }
}

class SistemaInventario {
  constructor() {
    this.productos = [];
  }
  registrarProducto(nombre, precio, cantidad) {
    let nuevoProducto = new Producto(nombre, precio, cantidad);
    this.productos.push(nuevoProducto);
  }
  buscarProducto(nombre) {
    for (let i = 0; i < this.productos.length; i++) {
      if (this.productos[i].nombre === nombre) {
        return this.productos[i];
      }
    }
    return null;
  }

  valorInventario() {
    let total = 0;
    for (let i = 0; i < this.productos.length; i++) {
      total += this.productos[i].valorTotal();
    }
    return total;
  }
}

let sistema = new SistemaInventario();
function registrarProducto() {
  let nombre = document.getElementById("nombreProducto").value;
  let precio = parseInt(document.getElementById("precioProducto").value);
  let cantidad = parseInt(document.getElementById("cantidadProducto").value);

  sistema.registrarProducto(nombre, precio, cantidad);

  const mensaje = document.getElementById("mensajeRegistro");

  mensaje.innerText = "Producto registrado correctamente";

  document.getElementById("nombreProducto").value = "";
  document.getElementById("precioProducto").value = "";
  document.getElementById("cantidadProducto").value = "";
}

function consultarProducto() {
  let nombre = document.getElementById("buscarProducto").value;
  let producto = sistema.buscarProducto(nombre);
  const mensaje = document.getElementById("mensajeConsulta");
  if (producto != null) {
    mensaje.innerText =
      "Producto: " +
      producto.nombre +
      "\n" +
      "Precio: " +
      producto.precio +
      "\n" +
      "Cantidad: " +
      producto.cantidad;
  } else {
    mensaje.innerText = "Producto no encontrado";
  }
  document.getElementById("buscarProducto").value = "";
}

function verValorInventario() {
  let total = sistema.valorInventario();
  const mensaje = document.getElementById("valorInventario");
  mensaje.innerText = "Valor total del inventario: " + total;
}
