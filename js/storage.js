// ===================================================
// ALUMNO 1 - Almacenamiento y sesión (localStorage)
// Rama: alumno1-storage   |   Solo modificar ESTE archivo
// ===================================================
// Los demás archivos usan el objeto BD. NO cambies los nombres
// de las funciones; solo completa su contenido.
const BD = {
  CLAVE_USUARIOS: "usuarios",
  CLAVE_SESION: "sesion",

  // TODO: devolver la lista de usuarios guardada en localStorage (o [] si no hay)
  obtenerUsuarios() { return []; },

  // TODO: guardar la lista en localStorage (JSON.stringify)
  guardarUsuarios(lista) {},

  // TODO: buscar un usuario por nombre de usuario (sin importar mayúsculas)
  buscarUsuario(usuario) { return null; },

  // TODO: validar que no exista y agregarlo. Devolver { ok, mensaje }
  registrarUsuario(datos) { return { ok: false, mensaje: "Pendiente: Alumno 1 (storage.js)" }; },

  // TODO: comprobar usuario y clave, guardar la sesión. Devolver { ok, mensaje }
  iniciarSesion(usuario, clave) { return { ok: false, mensaje: "Pendiente: Alumno 1 (storage.js)" }; },

  // TODO: devolver el usuario con sesión activa (o null)
  usuarioActual() { return null; },

  // TODO: borrar la sesión de localStorage
  cerrarSesion() {}
};
