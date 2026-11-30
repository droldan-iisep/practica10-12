// ===================================================
// ALUMNO 1 - Almacenamiento y sesión (localStorage)
// Rama: alumno1-storage   |   Solo modificar ESTE archivo
// ===================================================
const BD = {
  CLAVE_USUARIOS: "usuarios",
  CLAVE_SESION: "sesion",

  // Devuelve la lista de usuarios (o [] si todavía no hay nada)
  obtenerUsuarios() {
    const crudo = localStorage.getItem(this.CLAVE_USUARIOS);
    if (!crudo) {
      return [];
    }
    try {
      const lista = JSON.parse(crudo);
      return Array.isArray(lista) ? lista : [];
    } catch (e) {
      // Si el JSON está corrupto, mejor empezar limpio
      return [];
    }
  },

  // Guarda la lista como texto JSON
  guardarUsuarios(lista) {
    const texto = JSON.stringify(lista);
    localStorage.setItem(this.CLAVE_USUARIOS, texto);
  },

  // Busca por nombre de usuario sin distinguir mayúsculas/minúsculas
  buscarUsuario(usuario) {
    const objetivo = String(usuario).trim().toLowerCase();
    const lista = this.obtenerUsuarios();
    for (let i = 0; i < lista.length; i++) {
      if (String(lista[i].usuario).toLowerCase() === objetivo) {
        return lista[i];
      }
    }
    return undefined;
  },

  // Registra un usuario nuevo si el nombre no está ocupado
  registrarUsuario(datos) {
    if (!datos || !datos.usuario) {
      return { ok: false, mensaje: "Datos de registro incompletos." };
    }

    const yaExiste = this.buscarUsuario(datos.usuario);
    if (yaExiste) {
      return { ok: false, mensaje: "El usuario ya existe." };
    }

    const lista = this.obtenerUsuarios();
    lista.push(datos);
    this.guardarUsuarios(lista);

    return { ok: true, mensaje: "Registro exitoso." };
  },

  // Comprueba credenciales y deja la sesión abierta
  iniciarSesion(usuario, clave) {
    const encontrado = this.buscarUsuario(usuario);

    if (!encontrado || encontrado.clave !== clave) {
      return { ok: false, mensaje: "Usuario o contraseña incorrectos." };
    }

    // En la sesión guardamos solo el nombre de usuario (string)
    localStorage.setItem(this.CLAVE_SESION, encontrado.usuario);

    return { ok: true, mensaje: "Bienvenido, " + encontrado.nombre };
  },

  // Devuelve el objeto del usuario logueado, o null si no hay sesión
  usuarioActual() {
    const nombreSesion = localStorage.getItem(this.CLAVE_SESION);
    if (!nombreSesion) {
      return null;
    }
    const usuario = this.buscarUsuario(nombreSesion);
    return usuario || null;
  },

  // Elimina la sesión
  cerrarSesion() {
    localStorage.removeItem(this.CLAVE_SESION);
  }
};