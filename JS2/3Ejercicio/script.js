class Estudiante {
  constructor(nombre, documento, nota) {
    this.nombre = nombre;
    this.documento = documento;
    this.nota = nota;
  }
  aprobo() {
    if (this.nota >= 3) {
      return true;
    } else {
      return false;
    }
  }
}

class SistemaEstudiantes {
  constructor() {
    this.estudiantes = [];
  }
  registrar(nombre, documento, nota) {
    let nuevoEstudiante = new Estudiante(nombre, documento, nota);
    this.estudiantes.push(nuevoEstudiante);
  }

  buscar(documento) {
    for (let i = 0; i < this.estudiantes.length; i++) {
      if (this.estudiantes[i].documento === documento) {
        return this.estudiantes[i];
      }
    }
    return null;
  }
}

let sistema = new SistemaEstudiantes();

function registrarEstudiante() {
  let nombre = document.getElementById("nombre").value;
  let documento = document.getElementById("documento").value;
  let nota = parseFloat(document.getElementById("nota").value);
  sistema.registrar(nombre, documento, nota);
  const mensaje = document.getElementById("mensajeRegistro");

  mensaje.innerText = "Estudiante registrado correctamente";

  document.getElementById("nombre").value = "";
  document.getElementById("documento").value = "";
  document.getElementById("nota").value = "";
}

function consultarEstudiante() {
  let documento = document.getElementById("buscarDocumento").value;

  let estudiante = sistema.buscar(documento);

  const mensaje = document.getElementById("mensajeConsulta");

  if (estudiante != null) {
    if (estudiante.aprobo()) {
      mensaje.innerText =
        "Nombre: " +
        estudiante.nombre +
        "\n" +
        " Nota: " +
        estudiante.nota +
        "\n" +
        " Estado: Aprobó";
    } else {
      mensaje.innerText =
        "Nombre: " +
        estudiante.nombre +
        "\n" +
        " Nota: " +
        estudiante.nota +
        "\n" +
        " Estado: No aprobó";
    }
  } else {
    mensaje.innerText = "Estudiante no encontrado";
  }
  document.getElementById("buscarDocumento").value = "";
}
