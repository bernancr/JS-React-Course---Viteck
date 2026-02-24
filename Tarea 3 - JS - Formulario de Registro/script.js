const formulario = document.querySelector('#formulario');
const nombreInput = document.querySelector('#nombre');
const emailInput = document.querySelector('#email');
const edadInput = document.querySelector('#edad');
const azulInput = document.querySelector("#colorAzul");
const rojoInput = document.querySelector("#colorRojo");
const verdeInput = document.querySelector("#colorVerde");
const favColor = document.querySelector("#favColor");
const bodyItem = document.body;
const tipoPequena = document.querySelector("#pequena")
const tipoMediana = document.querySelector("#pequena")
const tipoGrande = document.querySelector("#pequena")
const tipoTamano = document.querySelector("#tamano")
console.log(tipoPequena);


const errorNombre = document.querySelector("#errorNombre");
const errorEmail = document.querySelector("errorEmail");
const errorEdad = document.querySelector("#errorEdad");

const mensaje = document.querySelector("#mensaje");
const jsonOutput = document.querySelector("#jsonOutput");


nombreInput.addEventListener("keyup", () => {
    if(nombreInput.value.lenght < 3) {
        errorNombre.textContent = "Mínimo 3 caracteres";
        nombreInput.classList.add("invalido");
        nombreInput.classList.remove("valido");
    } else 
    {
        errorNombre.textContent = "";
        nombreInput.classList.add("valido");
        nombreInput.classList.remove("invalido");        
    }
});

edadInput.addEventListener("blur", () => {
    if (edadInput.value < 18) {
        errorEdad.textContent = "Debe ser mayor de edad";
        edadInput.classList.add("invalido");
        edadInput.classList.remove("valido");
    }
    else {
        errorEdad.textContent = "";
        edadInput.classList.add("valido");
        edadInput.classList.remove("invalido");
    }
});

azulInput.addEventListener ("click", () => {
    favColor.textContent = "";
    favColor.textContent = "azul";
    bodyItem.classList.remove("verde-bg");
    bodyItem.classList.remove("rojo-bg");
    bodyItem.classList.add("azul-bg");
});

verdeInput.addEventListener ("click", () => {
    favColor.textContent = "";
    favColor.textContent = "verde";
    bodyItem.classList.remove("azul-bg");
    bodyItem.classList.remove("rojo-bg");
    bodyItem.classList.add("verde-bg");
});

rojoInput.addEventListener ("click", () => {
    favColor.textContent = "";
    favColor.textContent = "rojo";
    bodyItem.classList.remove("azul-bg");
    bodyItem.classList.remove("verde-bg");
    bodyItem.classList.add("rojo-bg");
});


tipoTamano.addEventListener("change", () => {
    if (tipoTamano.value  === "pequena"){
        bodyItem. classList.remove("md-text");
        bodyItem. classList.remove("xl-text");
        bodyItem. classList.add("sm-text");
    }
    else if (tipoTamano.value  === "mediana"){
        bodyItem. classList.remove("sm-text");
        bodyItem. classList.remove("xl-text");
        bodyItem. classList.add("md-text");
    }
    else if (tipoTamano.value  === "grande"){
        console.log("funciona grande");
        bodyItem. classList.remove("sm-text");
        bodyItem. classList.remove("md-text");
        bodyItem. classList.add("xl-text");
    }
});


if (tipoTamano.value  === "pequena"){
    console.log("funciona pequena");
} 


formulario.addEventListener("submit", (e) => {
    e.preventDefault ();
    
    if (nombreInput.value === "" || emailInput === "" || edadInput.value === "") {
        mensaje.textContent = "Todos los campos son obligatorios";
        mensaje.style.color = "red";
        return;
    }

    let usuario = {
        nombre: nombreInput.value,
        email: emailInput.value,
        edad: edadInput.value,
    };

    let usuarioJSON = JSON.stringify(usuario, null, 2);

    jsonOutput.textContent = usuarioJSON;

    mensaje.textContent = "Registro Exitoso!";
    mensaje.style.color = "green";
})

