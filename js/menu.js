// ===================================================
// ALUMNO 4 - Menú interactivo (menu.html)
// Rama: alumno4-menu   |   Solo modificar ESTE archivo
// ===================================================

// TODO 1: si no hay sesión, volver a index.html (proteger la página)
const usuario = BD.usuarioActual();
if (!usuario) {
    window.location.href = "index.html"; // Expulsa al login si no hay sesión
} else {
    iniciarMenu();
}

function iniciarMenu() {
    // Capturamos los elementos principales
    const menuLateral = document.getElementById("menuLateral");
    const btnMenu = document.getElementById("btnMenu");
    const nombreUsuario = document.getElementById("nombreUsuario");
    const btnSalir = document.getElementById("btnSalir");

    // TODO 2: mostrar los datos del usuario y del perfil
    nombreUsuario.textContent = usuario.nombre;
    document.getElementById("perfilNombre").textContent = usuario.nombre;
    document.getElementById("perfilUsuario").textContent = usuario.usuario;
    document.getElementById("perfilCorreo").textContent = usuario.correo;
    
    // Datos de la sección Inicio
    document.getElementById("totalUsuarios").textContent = BD.obtenerUsuarios().length;
    // Formatear fecha como DD/MM/AAAA (ej: 30/11/2026)
    const hoy = new Date();
    document.getElementById("fechaHoy").textContent = hoy.toLocaleDateString("es-PE");

    // TODO 3: btnMenu abre/cierra el menú (clase "abierto")
    btnMenu.addEventListener("click", () => {
        menuLateral.classList.toggle("abierto");
    });

    // TODO 4: al hacer clic en un .menu-item mostrar su sección (clases "activo" y "visible")
    const menuItems = document.querySelectorAll(".menu-item");
    const secciones = document.querySelectorAll(".seccion");

    menuItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault(); // Evita que la página salte al inicio por el href="#"
            
            // Quitar 'activo' de todos y 'visible' de todas las secciones
            menuItems.forEach(i => i.classList.remove("activo"));
            secciones.forEach(s => s.classList.remove("visible"));

            // Poner 'activo' al clickeado
            item.classList.add("activo");

            // Poner 'visible' a la sección correspondiente
            const idSeccion = "sec-" + item.dataset.seccion;
            document.getElementById(idSeccion).classList.add("visible");

            // En celular: cerrar el menú automáticamente al hacer clic en una opción
            menuLateral.classList.remove("abierto");
        });
    });

    // TODO 5: llenar la lista de cursos y la tabla de notas (Aprobado si nota >= 11)
    // 5.1 Lista de Cursos
    const cursos = ["HTML y CSS", "JavaScript", "Git y GitHub", "Base de datos", "Java"];
    const listaCursos = document.getElementById("listaCursos");
    // Usamos map para crear un <li> por cada curso y join para unirlos en un solo string
    listaCursos.innerHTML = cursos.map(curso => `<li>${curso}</li>`).join("");

    // 5.2 Tabla de Notas
    const notas = [
        { curso: "HTML y CSS", nota: 16 },
        { curso: "JavaScript", nota: 14 },
        { curso: "Git y GitHub", nota: 18 },
        { curso: "Base de datos", nota: 10 },
        { curso: "Java", nota: 13 }
    ];
    const tablaNotas = document.getElementById("tablaNotas");
    // Creamos las filas dinámicamente, validando si aprobó o desaprobó
    tablaNotas.innerHTML = notas.map(n => {
        const estado = n.nota >= 11 ? "Aprobado" : "Desaprobado";
        const claseEstado = n.nota >= 11 ? "aprobado" : "desaprobado";
        return `<tr>
                    <td>${n.curso}</td>
                    <td>${n.nota}</td>
                    <td class="${claseEstado}">${estado}</td>
                </tr>`;
    }).join("");

    // TODO 6: modo oscuro con chkOscuro (clase "oscuro" en body, recordarlo en localStorage)
    const chkOscuro = document.getElementById("chkOscuro");
    // Revisar si el usuario ya tenía activado el modo oscuro en su localStorage
    const modoOscuroGuardado = localStorage.getItem("modoOscuro") === "si";
    chkOscuro.checked = modoOscuroGuardado;
    
    // Aplicar el modo oscuro al cargar la página si estaba guardado
    if (modoOscuroGuardado) {
        document.body.classList.add("oscuro");
    }

    chkOscuro.addEventListener("change", () => {
        document.body.classList.toggle("oscuro", chkOscuro.checked);
        // Guardar preferencia
        localStorage.setItem("modoOscuro", chkOscuro.checked ? "si" : "no");
    });

    // TODO 7: btnSalir cierra la sesión y vuelve a index.html
    btnSalir.addEventListener("click", () => {
        BD.cerrarSesion();
        window.location.href = "index.html";
    });
}