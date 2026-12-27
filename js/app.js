document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formRegistro");

    if (formulario) {

        const nombre = document.getElementById("nombre");
        const password = document.getElementById("password");
        const confirmar = document.getElementById("confirmar");
        const mensaje = document.getElementById("mensajeRegistro");

        // Habilitar el botón cuando JavaScript está disponible
        formulario.querySelector(
            'button[type="submit"]'
        ).disabled = false;

        // Función de validación
        function validar() {

            if (nombre.value.trim().length < 3) {

                nombre.setCustomValidity(
                    "Introduce un nombre válido."
                );

            } else {

                nombre.setCustomValidity("");

            }

            if (confirmar.value !== password.value) {

                confirmar.setCustomValidity(
                    "Las contraseñas deben coincidir."
                );

            } else {

                confirmar.setCustomValidity("");

            }

        }

        // Validar mientras el usuario escribe
        formulario.addEventListener("input", function () {

            validar();

            mensaje.hidden = true;

        });

        // Validar al presionar el botón
        formulario.addEventListener("submit", function (evento) {

            evento.preventDefault();

            validar();

            if (!formulario.checkValidity()) {

                formulario.reportValidity();
                return;

            }

            formulario.reset();

            mensaje.textContent =
                "Validación correcta. No se guardaron los datos.";

            mensaje.hidden = false;

        });

        // Restablecer validaciones
        formulario.addEventListener("reset", function () {

            nombre.setCustomValidity("");
            confirmar.setCustomValidity("");
            mensaje.hidden = true;

        });

    }

});

document.addEventListener("DOMContentLoaded", function () {

    const buscador = document.getElementById("buscar");

    if (buscador) {

        const filas = document.querySelectorAll(
            "#tablaProductos tbody tr"
        );

        buscador.addEventListener("input", function () {

            const consulta = buscador.value.toLowerCase();

            let cantidad = 0;

            filas.forEach(function (fila) {

                const contenido =
                    fila.textContent.toLowerCase();

                const visible = contenido.includes(consulta);

                fila.hidden = !visible;

                if (visible) {
                    cantidad++;
                }

            });

            document.getElementById(
                "resultadoBusqueda"
            ).textContent = cantidad + " productos";

        });

    }

});
