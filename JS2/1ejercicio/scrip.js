class Usuario {
  constructor(nombre, usuario, password) {
    this.nombre = nombre;
    this.usuario = usuario;
    this.password = password;
    this.saldo = 0;
  }

  depositar(cantidad) {
    this.saldo += cantidad;
  }

  retirar(cantidad) {
    if (cantidad <= this.saldo) {
      this.saldo -= cantidad;
      return true;
    } else {
      return false;
    }
  }
}

class SistemaBanco {
  constructor() {
    this.usuarios = [];
  }

  registrar(nombre, usuario, password) {
    let nuevoUsuario = new Usuario(nombre, usuario, password);
    this.usuarios.push(nuevoUsuario);
  }

  iniciarSesion(usuario, password) {
    for (let i = 0; i < this.usuarios.length; i++) {
      if (
        this.usuarios[i].usuario === usuario &&
        this.usuarios[i].password === password
      ) {
        return this.usuarios[i];
      }
    }

    return null;
  }
}

let sistema = new SistemaBanco();
let usuarioActual = null;

function crearCuenta() {
  let nombre = document.getElementById("nombre").value;
  let usuario = document.getElementById("usuario").value;
  let password = document.getElementById("password").value;

  sistema.registrar(nombre, usuario, password);

  const mensaje = document.getElementById("CrearCuenta");

  mensaje.textContent = "Usuario registrado correctamente";

  document.getElementById("nombre").value = "";
  document.getElementById("usuario").value = "";
  document.getElementById("password").value = "";
}

function login() {
  let usuario = document.getElementById("usuarioLogin").value;
  let password = document.getElementById("passwordLogin").value;

  usuarioActual = sistema.iniciarSesion(usuario, password);

  const IniciodeSesion = document.getElementById("IniciodeSesion");

  if (usuarioActual != null) {
    IniciodeSesion.textContent = "Bienvenido " + usuarioActual.nombre;

    document.getElementById("acceso").style.display = "none";

    document.getElementById("operacionesBanco").style.display = "block";
  } else {
    IniciodeSesion.textContent = "Usuario o contraseña incorrectos";
  }

  document.getElementById("usuarioLogin").value = "";
  document.getElementById("passwordLogin").value = "";
}

function depositar() {
  if (usuarioActual == null) {
    mostrarMensaje("Debe iniciar sesión primero");
    return;
  }

  let cantidad = parseInt(document.getElementById("cantidad").value);

  usuarioActual.depositar(cantidad);

  mostrarMensaje("Depósito realizado. Saldo actual: " + usuarioActual.saldo);
  document.getElementById("cantidad").value = "";
}

function retirar() {
  if (usuarioActual == null) {
    mostrarMensaje("Debe iniciar sesión primero");
    return;
  }

  let cantidad = parseInt(document.getElementById("cantidad").value);

  let retiro = usuarioActual.retirar(cantidad);

  if (retiro) {
    mostrarMensaje("Retiro realizado. Saldo actual: " + usuarioActual.saldo);
  } else {
    mostrarMensaje("No tiene saldo suficiente");
  }
  document.getElementById("cantidad").value = "";
}

function verSaldo() {
  if (usuarioActual == null) {
    mostrarMensaje("Debe iniciar sesión primero");
    return;
  }

  mostrarMensaje("Su saldo actual es: " + usuarioActual.saldo);
}

function cerrarSesion() {
  usuarioActual = null;

  document.getElementById("acceso").style.display = "block";
  document.getElementById("operacionesBanco").style.display = "none";

  mostrarMensaje("Sesión cerrada");
}

function mostrarMensaje(texto) {
  const operaciones = document.getElementById("Operaciones");

  operaciones.textContent = texto;
}
