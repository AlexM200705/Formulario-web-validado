const form = document.getElementById("formulario");


form.addEventListener("submit", function(e) {


  e.preventDefault();

  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  document.getElementById("mensajeExito").textContent = "";

  let valido = true;

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value;
  const telefono = document.getElementById("telefono").value;
  const fecha = document.getElementById("fecha").value;
  const tipo = document.getElementById("tipo").value;
  const mensaje = document.getElementById("mensaje").value.trim();
  const condiciones = document.getElementById("condiciones").checked;


  // El nombre no puede contener números
  if (/\d/.test(nombre)) {
    document.getElementById("errorNombre").textContent =
      "El nombre no puede contener números.";
    valido = false;
  }

  // Ha de tener @
  if (!email.includes("@")) {
    document.getElementById("errorEmail").textContent =
      "Introduce un email válido.";
    valido = false;
  }

  // A de ser de 9 dígitos
  if (!/^[0-9]{9}$/.test(telefono)) {
    document.getElementById("errorTelefono").textContent =
      "El teléfono debe tener 9 dígitos.";
    valido = false;
  }

  // La fecha debe ser posterior a hoy
  const hoy = new Date();
  const fechaSel = new Date(fecha);

  if (fechaSel <= hoy) {
    document.getElementById("errorFecha").textContent =
      "Selecciona una fecha futura.";
    valido = false;
  }

  // Se debe seleccionar un tipo de mensaje
  if (tipo === "") {
    document.getElementById("errorTipo").textContent =
      "Selecciona un tipo de mensaje.";
    valido = false;
  }

  // El mensaje debe tener mínimo 10 caracteres
  if (mensaje.length < 10) {
    document.getElementById("errorMensaje").textContent =
      "El mensaje debe tener al menos 10 caracteres.";
    valido = false;
  }

  // Es obligatorio
  if (!condiciones) {
    document.getElementById("errorCondiciones").textContent =
      "Debes aceptar las condiciones.";
    valido = false;
  }

  if (valido) {
    document.getElementById("mensajeExito").textContent =
      "Formulario enviado correctamente.";

    form.reset();
  }

});