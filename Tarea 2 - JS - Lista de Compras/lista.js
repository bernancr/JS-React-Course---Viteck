/* Para prevenir que la tecla Enter haga Submit del Formulario */
document.getElementById("inputProducto").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
    }
});

const lista = [];

const inputProducto = document.getElementById("inputProducto");
const agregarButton = document.getElementById("agregarButton");
const buscarButton = document.getElementById("buscarButton");

agregarButton.addEventListener("click", agregarProducto);
buscarButton.addEventListener ("click", buscarProducto);

function agregarProducto() {
    const producto = inputProducto.value.trim();
    console.log ("Se ejecuta función de Agregar")
    console.log(producto);
    lista.push(producto);
    console.log(lista);
    inputProducto.value = "";
    actualizarLista();
}



const divLista = document.getElementById("listaProductos");
console.log (listaProductos);

function actualizarLista() {

    const html = lista.map(
        function(producto) {
            return `<li href="#" id="${producto}" class="list-group-item list-group-item-action py-3 lh-sm"><div class="d-flex w-100 align-items-center justify-content-between">
                            <strong class="mb-1">${producto}</strong> 
                        </div>
                    </li>`;
        }
    ).join("");

    divLista.innerHTML = html;

}

function buscarProducto() {
    const productoBuscado = inputProducto.value;
    const productoEncontrado = lista.find(
        function(producto){
            return producto.toLowerCase() === productoBuscado.toLowerCase();
        }
    );

    if(productoEncontrado) {
        alert (  productoEncontrado + " " + "Ya Se Encuentra en La Lista ")
    } else {
        alert ( "Producto No Encontrado");
    }

}
