/**
 * ============================================================================
 * PROYECTO: Práctica 10-12 - Web con Login, Registro y Menú
 * MÓDULO: Autenticación (Login)
 * AUTOR: Alumno 2
 * DESCRIPCIÓN: Controlador de inicio de sesión con validaciones avanzadas,
 *              protección contra fuerza bruta y patrón de diseño POO.
 * ============================================================================
 */

class LoginManager {
    constructor() {
        // 1. Referencias al DOM (Cacheadas)
        this.form = document.getElementById("formLogin");
        this.inputUser = document.getElementById("loginUsuario");
        this.inputPass = document.getElementById("loginClave");
        this.btnTogglePass = document.getElementById("btnVerClave");
        this.messageBox = document.getElementById("loginMensaje");
        this.btnSubmit = this.form ? this.form.querySelector('button[type="submit"]') : null;

        // 2. Estado de la aplicación (Seguridad)
        this.intentosFallidos = parseInt(localStorage.getItem("login_intentos") || "0");
        this.tiempoBloqueo = parseInt(localStorage.getItem("login_bloqueo_hasta") || "0");
        this.isProcessing = false;

        // 3. Inicializar
        this.init();
    }

    init() {
        // Si ya hay sesión activa, redirigir al menú
        if (typeof BD !== "undefined" && BD.usuarioActual()) {
            window.location.replace("menu.html");
            return;
        }

        // Verificar si el usuario está bloqueado por intentos fallidos
        this.verificarBloqueo();

        // Eventos del formulario
        if (this.form) this.form.addEventListener("submit", (e) => this.handleSubmit(e));
        if (this.btnTogglePass) this.btnTogglePass.addEventListener("click", () => this.togglePassword());

        // UX: Limpiar errores visuales al escribir
        if (this.inputUser) this.inputUser.addEventListener("input", () => this.clearError(this.inputUser));
        if (this.inputPass) this.inputPass.addEventListener("input", () => this.clearError(this.inputPass));

        // Recuperar nombre de usuario si se guardó previamente
        const savedUser = localStorage.getItem("login_usuario_recordado");
        if (savedUser && this.inputUser) {
            this.inputUser.value = savedUser;
            if (this.inputPass) this.inputPass.focus();
        } else if (this.inputUser) {
            this.inputUser.focus();
        }
    }

    async handleSubmit(event) {
        event.preventDefault();
        if (this.isProcessing) return; // Evitar doble clic

        this.showMessage("", "");
        const user = this.inputUser.value.trim();
        const pass = this.inputPass.value;

        // --- VALIDACIONES ESTRICTAS ---
        if (!user || !pass) {
            return this.showMessage("⚠️ Completa todos los campos.", "error");
        }

        if (user.length < 4) {
            this.inputUser.classList.add("input-error");
            return this.showMessage("⚠️ El usuario debe tener al menos 4 caracteres.", "error");
        }

        if (pass.length < 6) {
            this.inputPass.classList.add("input-error");
            return this.showMessage("⚠️ La contraseña debe tener al menos 6 caracteres.", "error");
        }

        // --- ESTADO DE CARGA ---
        this.setLoadingState(true);

        try {
            // Simulamos un delay de red para dar sensación de procesamiento real
            await new Promise(resolve => setTimeout(resolve, 600));

            // Verificar que el Alumno 1 haya cargado el storage
            if (typeof BD === "undefined") {
                throw new Error("Error crítico: La base de datos (storage.js) no está cargada.");
            }

            // --- CONEXIÓN CON BD (Alumno 1) ---
            const response = BD.iniciarSesion(user, pass);

            if (response.ok) {
                // Éxito: Reiniciar contadores de seguridad
                this.intentosFallidos = 0;
                localStorage.removeItem("login_intentos");
                localStorage.setItem("login_usuario_recordado", user); // Recordar usuario
                
                this.showMessage("✅ " + response.mensaje, "exito");
                this.form.reset();
                
                // Redirigir al menú
                setTimeout(() => {
                    window.location.href = "menu.html";
                }, 1000);

            } else {
                // Fallo: Registrar intento y lanzar error
                this.registrarIntentoFallido();
                throw new Error(response.mensaje);
            }

        } catch (error) {
            this.showMessage("❌ " + error.message, "error");
            this.inputPass.value = ""; // Limpiar contraseña por seguridad
            this.inputPass.classList.add("input-error");
            this.inputPass.focus();
            this.setLoadingState(false);
        }
    }

    // --- SISTEMA DE SEGURIDAD (RATE LIMITING) ---
    registrarIntentoFallido() {
        this.intentosFallidos++;
        localStorage.setItem("login_intentos", this.intentosFallidos);

        if (this.intentosFallidos >= 3) {
            const hasta = Date.now() + 30000; // Bloquear 30 segundos
            localStorage.setItem("login_bloqueo_hasta", hasta);
            this.bloquearFormulario(30);
            this.showMessage("🚫 Demasiados intentos. Espera 30 segundos.", "error");
        }
    }

    verificarBloqueo() {
        const ahora = Date.now();
        if (this.tiempoBloqueo > ahora) {
            const segundosRestantes = Math.ceil((this.tiempoBloqueo - ahora) / 1000);
            this.bloquearFormulario(segundosRestantes);
        }
    }

    bloquearFormulario(segundos) {
        if (this.btnSubmit) {
            this.btnSubmit.disabled = true;
            let tiempo = segundos;
            const interval = setInterval(() => {
                tiempo--;
                if (this.btnSubmit) this.btnSubmit.textContent = `Bloqueado (${tiempo}s)`;
                if (tiempo <= 0) {
                    clearInterval(interval);
                    this.btnSubmit.disabled = false;
                    this.btnSubmit.textContent = "Ingresar";
                    localStorage.removeItem("login_intentos");
                    localStorage.removeItem("login_bloqueo_hasta");
                }
            }, 1000);
        }
    }

    // --- HELPERS (Funciones auxiliares) ---
    togglePassword() {
        const isPassword = this.inputPass.type === "password";
        this.inputPass.type = isPassword ? "text" : "password";
        this.btnTogglePass.textContent = isPassword ? "Ocultar" : "Ver";
        this.btnTogglePass.setAttribute("aria-label", isPassword ? "Ocultar contraseña" : "Mostrar contraseña");
    }

    showMessage(text, type) {
        if (!this.messageBox) return;
        this.messageBox.textContent = text;
        this.messageBox.className = `mensaje ${type}`;
    }

    clearError(element) {
        element.classList.remove("input-error");
        if (this.messageBox.textContent !== "") this.showMessage("", "");
    }

    setLoadingState(isLoading) {
        this.isProcessing = isLoading;
        if (this.btnSubmit) {
            this.btnSubmit.disabled = isLoading;
            this.btnSubmit.textContent = isLoading ? "Ingresando..." : "Ingresar";
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
    new LoginManager();
});