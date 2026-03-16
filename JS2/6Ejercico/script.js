class Libro {
  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = true;
  }

  prestar() {
    if (this.disponible) {
      this.disponible = false;
    }
  }

  devolver() {
    this.disponible = true;
  }
}

class SistemaBiblioteca {
  constructor() {
    this.libros = [];
  }

  registrarLibro(titulo, autor) {
    let libro = new Libro(titulo, autor);
    this.libros.push(libro);
    return libro;
  }
}

let sistema = new SistemaBiblioteca();

function agregarLibro() {
  let titulo = document.getElementById("tituloLibro").value;
  let autor = document.getElementById("autorLibro").value;

  let libro = sistema.registrarLibro(titulo, autor);

  let contenedor = document.getElementById("listaLibros");

  let tarjeta = document.createElement("div");

  let tituloLibro = document.createElement("h4");
  tituloLibro.textContent = titulo;

  let autorLibro = document.createElement("p");
  autorLibro.textContent = "Autor: " + autor;

  let estado = document.createElement("p");
  estado.textContent = "Estado: Disponible";

  let botonPrestar = document.createElement("button");
  botonPrestar.textContent = "Prestar";

  let botonDevolver = document.createElement("button");
  botonDevolver.textContent = "Devolver";

  botonPrestar.onclick = function () {
    if (libro.disponible) {
      libro.prestar();
      estado.textContent = "Estado: Prestado";
    }
  };

  botonDevolver.onclick = function () {
    libro.devolver();
    estado.textContent = "Estado: Disponible";
  };

  tarjeta.appendChild(tituloLibro);
  tarjeta.appendChild(autorLibro);
  tarjeta.appendChild(estado);
  tarjeta.appendChild(botonPrestar);
  tarjeta.appendChild(botonDevolver);

  contenedor.appendChild(tarjeta);

  document.getElementById("tituloLibro").value = "";
  document.getElementById("autorLibro").value = "";
}





