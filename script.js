// ==========================
// ESTRELLAS
// ==========================

const contenedor = document.querySelector(".contenedor");

for(let i = 0; i < 150; i++){

    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    estrella.style.left = Math.random() * 100 + "%";
    estrella.style.top = Math.random() * 100 + "%";

    const tamaño = Math.random() * 3 + 1;

    estrella.style.width = tamaño + "px";
    estrella.style.height = tamaño + "px";

    estrella.style.animationDuration = (Math.random() * 3 + 2) + "s";

    contenedor.appendChild(estrella);

}

// ==========================
// ELEMENTOS
// ==========================

const boton = document.getElementById("abrirRegalo");

const pantallaInicial = document.querySelector(".pantalla-inicial");

const rosa = document.querySelector(".rosa");

const tallo = document.getElementById("tallo");

const hojaIzquierda = document.getElementById("hojaIzquierda");

const hojaDerecha = document.getElementById("hojaDerecha");

const flor = document.getElementById("flor");

const mensajeRosa = document.querySelector(".mensaje-rosa");

const pantallaFinal = document.querySelector(".pantalla-final");

const textoFinal = document.getElementById("textoFinal");

const reiniciar = document.getElementById("reiniciar");

const petalos = document.querySelector(".petalos");

// ==========================
// BOTÓN
// ==========================

boton.addEventListener("click", iniciarHistoria);

reiniciar.addEventListener("click", () => {

    location.reload();

});

// ==========================
// HISTORIA
// ==========================

function iniciarHistoria(){

    pantallaInicial.classList.add("ocultar");

    setTimeout(() => {

        rosa.classList.add("mostrarRosa");

        tallo.classList.add("animarTallo");

    },1200);

    setTimeout(() => {

        hojaIzquierda.classList.add("animarHoja");

    },3200);

    setTimeout(() => {

        hojaDerecha.classList.add("animarHoja");

    },3800);

    setTimeout(() => {

        flor.classList.add("animarFlor");

    },4500);

    setTimeout(() => {

        mensajeRosa.classList.add("mostrarMensaje");

    },6200);

    setTimeout(() => {

        crearPetalos();

    },12000);

    setTimeout(() => {

        mensajeRosa.classList.remove("mostrarMensaje");

        pantallaFinal.classList.add("mostrarFinal");

        mostrarMensajesFinales();

    },17000);

}

// ==========================
// PÉTALOS
// ==========================

function crearPetalos(){

    for(let i = 0; i < 35; i++){

        const petalo = document.createElement("div");

        petalo.classList.add("petalo");

        petalo.style.left = Math.random() * 100 + "%";

        petalo.style.animationDuration = (Math.random() * 3 + 4) + "s";

        petalo.style.animationDelay = (Math.random() * 2) + "s";

        petalos.appendChild(petalo);

    }

}

// ==========================
// MENSAJES FINALES
// ==========================

const mensajes = [

    "Las flores se marchitan con el tiempo...",

    "Pero los buenos momentos permanecen.",

    "Algunos regalos se compran...",

    "Este decidí construirlo,\ndetalle por detalle,\npensando en ti. 💘",

    "Feliz cumpleaños, Sarita. 💘\n\nCon cariño,\nAndrés. 💘"

];

let indice = 0;

function mostrarMensajesFinales(){

    textoFinal.textContent = mensajes[indice];

    indice++;

    if(indice < mensajes.length){

        setTimeout(() => {

            mostrarMensajesFinales();

        }, 5000);

    }else{

        setTimeout(() => {

            reiniciar.classList.add("mostrarBoton");

            reiniciar.textContent = "🌹 Ver nuevamente";

        }, 3000);

    }

}