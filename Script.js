const formulario = document.getElementById("miFormulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();

    const errorNombre = document.getElementById("errorNombre");
    const errorCorreo = document.getElementById("errorCorreo");

    let valido = true;

    // validar nombre
    if (nombre === "") {
        errorNombre.textContent = "El nombre es obligatorio";
        valido = false;
     } else {
            errorNombre.textContent = "";
         } 

    //validar correo
    if (correo == "") {
        errorCorreo.textContent = "El correo es obligatorio";
        valido = false;
    } else if (!correo.includes("@") || !correo.includes(".")) {
        errorCorreo.textContent = "El correo no es valido";
        valido = false;
    } else {
        errorCorreo.textContent = "";
    }
        //decision final
    const mensajeEstado = document.getElementById("mensajeEstado");

    if (valido) {
        mensajeEstado.textContent = "Enviando...";
        
        new Promise(function(resolve) {
            setTimeout(function() {
                resolve("Enviado correctamente");
            }, 2000);
        }).then(function(mensaje) {
            mensajeEstado.textContent = mensaje;
        });
        
        console.log("formulario enviado correctamente");

    new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Enviado correctamente");
        }, 2000);
    }).then(function(mensaje) {
        console.log(mensaje);

    });
}
});

