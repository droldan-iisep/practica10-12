# Práctica 10-12: Login, Registro y Menú interactivo

Proyecto web (HTML, CSS y JavaScript) dividido entre 5 alumnos. Cada alumno trabaja **solo su archivo** en **su propia rama**, así no hay conflictos al unir todo en `main`.

| Alumno | Rama | Archivo | Tarea |
|---|---|---|---|
| 1 | `alumno1-storage` | `js/storage.js` | Guardar usuarios y sesión con localStorage |
| 2 | `alumno2-login` | `js/login.js` | Inicio de sesión |
| 3 | `alumno3-registro` | `js/registro.js` | Registro con validaciones |
| 4 | `alumno4-menu` | `js/menu.js` | Menú interactivo |
| 5 | `alumno5-estilos` | `css/estilos.css` | Diseño y responsive |

Los HTML (`index.html`, `registro.html`, `menu.html`) **no se modifican**: tienen los IDs y clases que todos usan.

## Pasos para cada alumno
```bash
git clone https://github.com/droldan-iisep/practica10-12.git
cd practica10-12
git checkout -b alumno1-storage        # usa el nombre de tu rama
# ... completar los TODO de tu archivo ...
git add js/storage.js
git commit -m "Alumno 1: storage terminado"
git push -u origin alumno1-storage
```
Luego crear el **Pull Request** hacia `main` en GitHub.

## Para el profesor
Aceptar los Pull Requests (o `git merge origin/alumnoX-...` en main) y abrir `index.html` en el navegador (o con Live Server).
Orden recomendado: 1 → 5 → 3 → 2 → 4.
