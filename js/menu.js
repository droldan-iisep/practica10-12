// ===================================================
// INTEGRACIÓN FINAL - FUNCIONAL (ALUMNO 4 + ALUMNO 2)
// ===================================================

// 1. PROTECCIÓN DE RUTA
const usuario = BD.usuarioActual();
if (!usuario) {
    window.location.href = "index.html"; 
} else {
    document.addEventListener("DOMContentLoaded", iniciarMenu);
}

let miGrafico = null;
let datosNotas = JSON.parse(localStorage.getItem("notasAlumno")) || [
    { curso: "HTML y CSS", nota: 16 },
    { curso: "JavaScript", nota: 14 },
    { curso: "Git y GitHub", nota: 18 },
    { curso: "Base de datos", nota: 10 },
    { curso: "Java", nota: 13 }
];

function iniciarMenu() {
    try {
        // --- A. NAVEGACIÓN BÁSICA ---
        const menuLateral = document.getElementById("menuLateral");
        const btnMenu = document.getElementById("btnMenu");
        const nombreUsuario = document.getElementById("nombreUsuario");
        const btnSalir = document.getElementById("btnSalir");

        if (nombreUsuario) nombreUsuario.textContent = usuario.nombre;
        if (document.getElementById("totalUsuarios")) document.getElementById("totalUsuarios").textContent = BD.obtenerUsuarios().length;
        
        const hora = new Date().getHours();
        let saludo = hora < 12 ? "Buenos días ☀️" : (hora < 19 ? "Buenas tardes 🌤️" : "Buenas noches 🌙");
        if (document.getElementById("saludoHora")) document.getElementById("saludoHora").textContent = saludo;
        if (document.getElementById("nombreBanner")) document.getElementById("nombreBanner").textContent = usuario.nombre;
        if (document.getElementById("fechaHoy")) document.getElementById("fechaHoy").textContent = new Date().toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        if (document.getElementById("fraseMotivacional")) {
            const frases = ["Cada día es una oportunidad...", "El éxito es la suma...", "Aprender hoy es invertir...", "La constancia vence..."];
            document.getElementById("fraseMotivacional").textContent = frases[Math.floor(Math.random() * frases.length)];
        }

        if (btnMenu && menuLateral) {
            btnMenu.addEventListener("click", (e) => {
                e.stopPropagation();
                menuLateral.classList.toggle("abierto");
            });
        }

        const menuItems = document.querySelectorAll(".menu-item");
        const secciones = document.querySelectorAll(".seccion");

        menuItems.forEach(item => {
            item.addEventListener("click", (e) => {
                e.preventDefault(); 
                menuItems.forEach(i => i.classList.remove("activo"));
                secciones.forEach(s => s.classList.remove("visible"));
                item.classList.add("activo");
                const secId = "sec-" + item.dataset.seccion;
                if (document.getElementById(secId)) document.getElementById(secId).classList.add("visible");
                if (menuLateral) menuLateral.classList.remove("abierto");
                
                if(item.dataset.seccion === "notas") setTimeout(() => dibujarGrafico(miGrafico?.config.type || 'bar'), 100);
            });
        });

        // --- B. CURSOS (ACORDEÓN CON EVENTOS ASIGNADOS) ---
        if (document.getElementById("listaCursos")) {
            const cursosInfo = [
                { nombre: "HTML y CSS", info: "Aprende a estructurar y dar estilo a páginas web modernas." },
                { nombre: "JavaScript", info: "Lenguaje esencial para crear interactividad y dinamismo." },
                { nombre: "Git y GitHub", info: "Domina el control de versiones y colabora en proyectos." },
                { nombre: "Base de datos", info: "Diseño y gestión de bases de datos relacionales." },
                { nombre: "Java", info: "Programación orientada a objetos para aplicaciones robustas." }
            ];
            
            const listaCursos = document.getElementById("listaCursos");
            listaCursos.innerHTML = cursosInfo.map(c => `
                <li class="curso-acordeon">
                    <div class="curso-cabecera">
                        <span>${c.nombre}</span><span class="flecha">&#9660;</span>
                    </div>
                    <div class="curso-info"><p>${c.info}</p></div>
                </li>
            `).join("");

            // Asignar el evento click a cada cabecera
            document.querySelectorAll(".curso-cabecera").forEach(cabecera => {
                cabecera.addEventListener("click", () => {
                    cabecera.parentElement.classList.toggle("abierto");
                });
            });
        }

        // --- C. ESTADÍSTICAS DEL INICIO ---
        const aprobados = datosNotas.filter(n => n.nota >= 11).length;
        const promedio = (datosNotas.reduce((s, n) => s + n.nota, 0) / datosNotas.length).toFixed(1);
        if (document.getElementById("totalCursos")) document.getElementById("totalCursos").textContent = datosNotas.length;
        if (document.getElementById("totalAprobados")) document.getElementById("totalAprobados").textContent = aprobados;
        if (document.getElementById("promedioNotas")) document.getElementById("promedioNotas").textContent = promedio;

        const porcentaje = Math.round((aprobados / datosNotas.length) * 100);
        if (document.getElementById("porcentajeProgreso")) document.getElementById("porcentajeProgreso").textContent = porcentaje + "%";
        if (document.getElementById("barraProgreso")) document.getElementById("barraProgreso").style.width = porcentaje + "%";
        
        const mejor = [...datosNotas].sort((a, b) => b.nota - a.nota)[0];
        const peor = [...datosNotas].sort((a, b) => a.nota - b.nota)[0];
        if (document.getElementById("mejorCurso")) document.getElementById("mejorCurso").textContent = mejor.curso;
        if (document.getElementById("mejorCursoNota")) document.getElementById("mejorCursoNota").textContent = "Nota: " + mejor.nota;
        if (document.getElementById("cursoReforzar")) document.getElementById("cursoReforzar").textContent = peor.curso;
        if (document.getElementById("cursoReforzarNota")) document.getElementById("cursoReforzarNota").textContent = "Nota: " + peor.nota;

        // --- D. ACCESOS RÁPIDOS ---
        document.querySelectorAll(".btn-rapido").forEach(btn => {
            btn.addEventListener("click", () => {
                const itemMenu = document.querySelector(`.menu-item[data-seccion="${btn.dataset.ir}"]`);
                if (itemMenu) itemMenu.click();
            });
        });

        // --- E. FORMULARIO DE PERFIL ---
        const formPerfil = document.getElementById("formPerfil");
        if (formPerfil) {
            const inputNombre = document.getElementById("inputNombre");
            const inputUsuario = document.getElementById("inputUsuario");
            const inputCorreo = document.getElementById("inputCorreo");
            const inputTelefono = document.getElementById("inputTelefono");
            const inputCarrera = document.getElementById("inputCarrera");
            const mensajePerfil = document.getElementById("mensajePerfil");
            const avatar = document.getElementById("avatarInicial");

            if(inputNombre) inputNombre.value = usuario.nombre || "";
            if(inputUsuario) inputUsuario.value = usuario.usuario || "";
            if(inputCorreo) inputCorreo.value = usuario.correo || "";
            if(inputTelefono) inputTelefono.value = usuario.telefono || "";
            if(inputCarrera) inputCarrera.value = usuario.carrera || "";
            if(avatar) avatar.textContent = (usuario.nombre || "U").charAt(0).toUpperCase();

            formPerfil.addEventListener("submit", (e) => {
                e.preventDefault();
                if (inputNombre.value.trim().length < 3) {
                    if(mensajePerfil) {
                        mensajePerfil.textContent = "El nombre debe tener al menos 3 caracteres.";
                        mensajePerfil.className = "mensaje error";
                    }
                    return;
                }
                usuario.nombre = inputNombre.value.trim();
                usuario.correo = inputCorreo.value.trim();
                usuario.telefono = inputTelefono.value.trim();
                usuario.carrera = inputCarrera.value.trim();
                
                if (BD.guardarUsuarios) {
                    const usuarios = BD.obtenerUsuarios();
                    const index = usuarios.findIndex(u => u.usuario === usuario.usuario);
                    if (index !== -1) {
                        usuarios[index] = usuario;
                        BD.guardarUsuarios(usuarios);
                    }
                }
                if(mensajePerfil) {
                    mensajePerfil.textContent = "Perfil actualizado correctamente.";
                    mensajePerfil.className = "mensaje exito";
                }
                if (avatar) avatar.textContent = usuario.nombre.charAt(0).toUpperCase();
                if (document.getElementById("nombreUsuario")) document.getElementById("nombreUsuario").textContent = usuario.nombre;
            });
        }

        // --- F. GRÁFICO DE NOTAS ---
        if (document.getElementById("graficoNotas")) {
            setTimeout(() => {
                calcularResumen();
                dibujarGrafico('bar');
                inicializarAdmin();
            }, 150);

            document.getElementById("btnGraficoBarras").addEventListener("click", () => dibujarGrafico('bar'));
            document.getElementById("btnGraficoTorta").addEventListener("click", () => dibujarGrafico('doughnut'));
            document.getElementById("btnDescargar").addEventListener("click", descargarReporte);
        }

        // --- G. CONFIGURACIÓN (MODO OSCURO, FUENTE, COLOR) ---
        const chkOscuro = document.getElementById("chkOscuro");
        if (chkOscuro) {
            const modoOscuroGuardado = localStorage.getItem("modoOscuro") === "si";
            chkOscuro.checked = modoOscuroGuardado;
            if (modoOscuroGuardado) document.body.classList.add("oscuro");
            chkOscuro.addEventListener("change", () => {
                document.body.classList.toggle("oscuro", chkOscuro.checked);
                localStorage.setItem("modoOscuro", chkOscuro.checked ? "si" : "no");
            });
        }

        const selectFuente = document.getElementById("selectFuente");
        if (selectFuente) {
            const fuenteGuardada = localStorage.getItem("tamanoFuente") || "normal";
            selectFuente.value = fuenteGuardada;
            aplicarFuente(fuenteGuardada);
            selectFuente.addEventListener("change", (e) => {
                aplicarFuente(e.target.value);
                localStorage.setItem("tamanoFuente", e.target.value);
            });
        }

        const colorGuardado = localStorage.getItem("colorAcento") || "#4f46e5";
        document.documentElement.style.setProperty('--primario', colorGuardado);
        actualizarBotonColor(colorGuardado);
        document.querySelectorAll(".color-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const color = btn.dataset.color;
                document.documentElement.style.setProperty('--primario', color);
                localStorage.setItem("colorAcento", color);
                actualizarBotonColor(color);
                if(miGrafico) dibujarGrafico(miGrafico.config.type);
            });
        });

        const btnPreview = document.getElementById("btnPreview");
        if (btnPreview) {
            btnPreview.addEventListener("click", () => {
                alert("¡Este es un botón de ejemplo! Así se verán los botones en la plataforma.");
            });
        }

        const btnReset = document.getElementById("btnReset");
        if (btnReset) {
            btnReset.addEventListener("click", () => {
                if (confirm("⚠️ ¿Estás seguro de que quieres borrar TODOS los datos?")) {
                    localStorage.clear();
                    window.location.href = "index.html";
                }
            });
        }

        if (btnSalir) {
            btnSalir.addEventListener("click", () => {
                BD.cerrarSesion();
                window.location.href = "index.html";
            });
        }

    } catch (error) {
        console.error("Error en el menú:", error);
    }
}

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function calcularResumen() {
    let suma = 0, aprobados = 0, maxima = 0;
    datosNotas.forEach(n => { 
        suma += n.nota; 
        if (n.nota >= 11) aprobados++; 
        if (n.nota > maxima) maxima = n.nota;
    });
    if (document.getElementById("promedioGeneral")) document.getElementById("promedioGeneral").textContent = (suma / datosNotas.length).toFixed(1);
    if (document.getElementById("cursosAprobados")) document.getElementById("cursosAprobados").textContent = aprobados;
    if (document.getElementById("notaMaxima")) document.getElementById("notaMaxima").textContent = maxima;
}

function dibujarGrafico(tipo) {
    const canvas = document.getElementById('graficoNotas');
    if (!canvas) return;
    if (miGrafico) miGrafico.destroy();

    const colorPrimario = getComputedStyle(document.documentElement).getPropertyValue('--primario').trim() || '#4f46e5';
    const colores = datosNotas.map(n => n.nota >= 11 ? colorPrimario : '#ef4444');
    
    miGrafico = new Chart(canvas.getContext('2d'), {
        type: tipo,
        data: {
            labels: datosNotas.map(n => n.curso),
            datasets: [{
                label: 'Calificación',
                data: datosNotas.map(n => n.nota),
                backgroundColor: colores,
                borderRadius: tipo === 'bar' ? 8 : 0,
                barThickness: 50
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { 
                legend: { display: tipo === 'doughnut', position: 'bottom' },
                tooltip: { callbacks: { label: (c) => `${c.label}: ${c.raw} (${c.raw >= 11 ? '✅ Aprobado' : '❌ Desaprobado'})` } }
            },
            scales: tipo === 'bar' ? { y: { beginAtZero: true, max: 20, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } } : {}
        }
    });
}

function descargarReporte() {
    let contenido = "REPORTE DE NOTAS - PRÁCTICA 10-12\n";
    contenido += "Alumno: " + usuario.nombre + "\n";
    contenido += "Fecha: " + new Date().toLocaleDateString() + "\n\n";
    contenido += "Curso\t\tNota\tEstado\n";
    contenido += "-----------------------------------\n";
    datosNotas.forEach(n => {
        contenido += `${n.curso}\t\t${n.nota}\t${n.nota >= 11 ? "Aprobado" : "Desaprobado"}\n`;
    });

    const blob = new Blob([contenido], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Reporte_Notas_${usuario.usuario}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
}

function aplicarFuente(tamano) {
    document.body.classList.remove("fuente-grande", "fuente-muy-grande");
    if (tamano === "grande") document.body.classList.add("fuente-grande");
    if (tamano === "muy-grande") document.body.classList.add("fuente-muy-grande");
}

function actualizarBotonColor(color) {
    document.querySelectorAll(".color-btn").forEach(btn => {
        btn.classList.toggle("seleccionado", btn.dataset.color === color);
    });
}

function inicializarAdmin() {
    const panel = document.getElementById("panelAdmin");
    const selectAlumno = document.getElementById("adminSelectAlumno");
    const selectCurso = document.getElementById("adminSelectCurso");
    const inputNota = document.getElementById("adminInputNota");
    const btnGuardar = document.getElementById("adminBtnGuardar");

    if (!panel) return;

    if (usuario.usuario === "admin" || usuario.usuario === "profesor" || usuario.usuario === "waton") {
        panel.style.display = "block";
    } else {
        panel.style.display = "none";
        return; 
    }

    if (selectAlumno) {
        const usuarios = BD.obtenerUsuarios();
        selectAlumno.innerHTML = usuarios.map(u => `<option value="${u.usuario}">${u.nombre}</option>`).join("");
    }
    if (selectCurso) {
        selectCurso.innerHTML = datosNotas.map(n => `<option value="${n.curso}">${n.curso}</option>`).join("");
    }

    if (btnGuardar) {
        btnGuardar.addEventListener("click", () => {
            const alumnoSeleccionado = selectAlumno.value;
            const cursoSeleccionado = selectCurso.value;
            const nuevaNota = parseFloat(inputNota.value);

            if (isNaN(nuevaNota) || nuevaNota < 0 || nuevaNota > 20) {
                alert("Por favor, ingresa una nota válida entre 0 y 20.");
                return;
            }

            const notaExistente = datosNotas.find(n => n.curso === cursoSeleccionado);
            if (notaExistente) {
                notaExistente.nota = nuevaNota;
                localStorage.setItem("notasAlumno", JSON.stringify(datosNotas));
                calcularResumen();
                dibujarGrafico(miGrafico?.config.type || 'bar');
                alert(`Nota de ${alumnoSeleccionado} en ${cursoSeleccionado} actualizada a ${nuevaNota}.`);
                inputNota.value = "";
            }
        });
    }
}