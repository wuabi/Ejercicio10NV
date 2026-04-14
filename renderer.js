const txtNombre = document.getElementById('txtNombre');
const txtCarrera = document.getElementById('txtCarrera');
const txtClases = document.getElementById('txtClases');
const txtCosto = document.getElementById('txtCosto');
const btnAgregar = document.getElementById('btnAgregar');
const detalleMatricula = document.getElementById('detalleMatricula');
const lblTotalE = document.getElementById('lblTotalE');
const lblTotalR = document.getElementById('lblTotalR');
const lblCarrera = document.getElementById('lblCarrera');
const mensaje = document.getElementById('mensaje');

let contador = 0;
let totalRecaudado = 0;
let ing = 0;
let der = 0;
let med = 0;

btnAgregar.addEventListener('click', agregarMatricula);

function agregarMatricula(){

    const nombre = txtNombre.value.trim();
    const carrera = txtCarrera.value;
    const clasesA = txtClases.value.trim();
    const costoA = txtCosto.value.trim();

    if(nombre === '' || carrera === '' || clasesA === '' || costoA === ''){
        mensaje.textContent = "Por favor, complete todos los campos.";
        return;
    }

    const clases = parseInt(clasesA);
    const costo = parseFloat(costoA);

    if(isNaN(clases) || isNaN(costo) || clases <= 0 || costo <= 0){
        mensaje.textContent = "Datos no validos.";
        return;
    }

    mensaje.textContent = "";

    let subtotal = clases * costo;
    let descuento = 0;

    if(clases > 5){
        descuento = subtotal * 0.10;
    }

    let total = subtotal - descuento;

    contador++;
    totalRecaudado += total;

    if(carrera === "Ingeniería"){
        ing++;
    } else if(carrera === "Derecho"){
        der++;
    } else if(carrera === "Medicina"){
        med++;
    }

    const fila = document.createElement('tr');

    fila.innerHTML = `
        <td>${contador}</td>
        <td>${nombre}</td>
        <td>${carrera}</td>
        <td>${clases}</td>
        <td>${costo.toFixed(2)}</td>
        <td>${subtotal.toFixed(2)}</td>
        <td>${total.toFixed(2)}</td>
    `;

    detalleMatricula.appendChild(fila);

    let carreraMayor = "";

    if(ing > der && ing > med){
        carreraMayor = "Ingeniería";
    } else if(der > ing && der > med){
        carreraMayor = "Derecho";
    } else if(med > ing && med > der){
        carreraMayor = "Medicina";
    } else if(ing === der && ing > med){
        carreraMayor = "Ingeniería y Derecho";
    } else if(ing === med && ing > der){
        carreraMayor = "Ingeniería y Medicina";
    } else if(der === med && der > ing){
        carreraMayor = "Derecho y Medicina";
    } else{
        carreraMayor = "Todas iguales";
    }

    lblTotalE.textContent = contador;
    lblTotalR.textContent = totalRecaudado.toFixed(2);
    lblCarrera.textContent = carreraMayor;

    limpiar();
}

function limpiar(){
    txtNombre.value = "";
    txtCarrera.value = "";
    txtClases.value = "";
    txtCosto.value = "";
    txtNombre.focus();
}