class Vehiculo {
  constructor(placa, nombre, marca) {
    this.placa = placa;
    this.nombre = nombre;
    this.marca = marca;
    this.velocidad = 0;
  }

  acelerar() {
    this.velocidad += 5;
  }

  frenar() {
    if (this.velocidad >= 5) {
      this.velocidad -= 5;
    }
  }
}

class SistemaVehiculos {
  constructor() {
    this.vehiculos = [];
  }

  registrarVehiculo(placa, nombre, marca) {
    let vehiculo = new Vehiculo(placa, nombre, marca);
    this.vehiculos.push(vehiculo);
    return vehiculo;
  }
}

let sistema = new SistemaVehiculos();

function agregarVehiculo() {
  let placa = document.getElementById("placaVehiculo").value;
  let nombre = document.getElementById("nombreVehiculo").value;
  let marca = document.getElementById("marcaVehiculo").value;

  let vehiculo = sistema.registrarVehiculo(placa, nombre, marca);

  let contenedor = document.getElementById("listaVehiculos");

  let tarjeta = document.createElement("div");

  let titulo = document.createElement("h4");
  titulo.textContent = nombre + " Marca: " + marca + "  Placa: " + placa;

  let velocidadTexto = document.createElement("p");
  velocidadTexto.textContent = "Velocidad: 0 km/h";

  let botonAcelerar = document.createElement("button");
  botonAcelerar.textContent = "Acelerar";

  let botonFrenar = document.createElement("button");
  botonFrenar.textContent = "Frenar";

  botonAcelerar.onclick = function () {
    vehiculo.acelerar();
    velocidadTexto.textContent = "Velocidad: " + vehiculo.velocidad + " km/h";
  };

  botonFrenar.onclick = function () {
    vehiculo.frenar();
    velocidadTexto.textContent = "Velocidad: " + vehiculo.velocidad + " km/h";
  };

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(velocidadTexto);
  tarjeta.appendChild(botonAcelerar);
  tarjeta.appendChild(botonFrenar);

  contenedor.appendChild(tarjeta);

  document.getElementById("placaVehiculo").value = "";
  document.getElementById("nombreVehiculo").value = "";
  document.getElementById("marcaVehiculo").value = "";
}
