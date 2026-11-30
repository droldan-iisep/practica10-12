// ALUMNO 3 - Registro de usuarios
const formRegistro = document.getElementById("formRegistro");
const regMensaje = document.getElementById("regMensaje");

function avisar(texto, tipo) {
    regMensaje.textContent = texto;
    regMensaje.className = "mensaje " + tipo;
}

function correoValido(correo) {
    // Expresión regular correcta para validar correos
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

formRegistro.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("regNombre").value.trim();
    const usuario = document.getElementById("regUsuario").value.trim();
    const correo = document.getElementById("regCorreo").value.trim();
    const clave = document.getElementById("regClave").value;
    const clave2 = document.getElementById("regClave2").value;

    if (!nombre || !usuario || !correo || !clave || !clave2) {
        return avisar("Todos los campos son obligatorios.", "error");
    }
    if (usuario.length < 4) {
        return avisar("El usuario debe tener al menos 4 caracteres.", "error");
    }
    if (!correoValido(correo)) {
        return avisar("El correo no es válido.", "error");
    }
    if (clave.length < 6) {
        return avisar("La contraseña debe tener al menos 6 caracteres.", "error");
    }
    if (clave != clave2) {
        return avisar("Las contraseñas no coinciden.", "error");
    }

    // Llamamos a la base de datos del Alumno 1
    const r = BD.registrarUsuario({ nombre, usuario, correo, clave });
    if (r.ok) {
        avisar(r.mensaje + " Redirigiendo al login...", "exito");
        formRegistro.reset();
        setTimeout(() => (window.location.href = "index.html"), 1200);
    } else {
        avisar(r.mensaje, "error");
    }
});