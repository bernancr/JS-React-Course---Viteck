/* Para prevenir que la tecla Enter haga Submit del Formulario */
document.getElementById("nota").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
    }
});

function evaluarNota() {
    const nota = document.getElementById("nota").value;
    const notaNumber = parseFloat(nota);
    console.log (nota);
    console.log (notaNumber);
    const estadoSpan = document.getElementById("estado");
    for (let i = 0; i < 3; i++) {
        if (nota >= 70) {
            estado = "Aprobado";
            estadoSpan.classList.remove("rojo");
            estadoSpan.classList.remove("naranja");
            estadoSpan.classList.add("azul");
        } else {
            estado = "Reprobado";
            estadoSpan.classList.remove("azul");
            estadoSpan.classList.remove("naranja");
            estadoSpan.classList.add("rojo");
        }
    }
    if (nota < 0 || nota > 100) {
        estado = "ERROR: Ingresa una nota entre 0 y 100";
        estadoSpan.classList.remove("azul");
        estadoSpan.classList.remove("rojo");
        estadoSpan.classList.add("naranja");
    }
    console.log (estado);
    estadoSpan.innerText = estado;
}