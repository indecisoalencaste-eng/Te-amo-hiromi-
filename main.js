// ==============================
// PARA HIROMI ❤️
// ==============================

const mensajes = [
    "Te amo, Hiromi ❤️",
    "Eres lo mejor de mi vida.",
    "Eres mi sueño.",
    "Eres lo que buscaba y nunca encontré... porque tú me encontraste.",
    "Eres tan necesaria como el aire que respiro.",
    "Gracias por existir. ❤️"
];

let indice = 0;

const texto = document.getElementById("texto");
const contador = document.getElementById("contador");
const boton = document.getElementById("abrir");
const inicio = document.getElementById("inicio");
const galeria = document.getElementById("galeria");

boton.addEventListener("click", iniciar);

function iniciar(){

    inicio.style.opacity="0";

    setTimeout(()=>{

        inicio.style.display="none";

    },1000);

    document.getElementById("mensajes").style.display="block";

    document.getElementById("galeria").style.display="flex";

    escribir();

    setInterval(escribir,6000);

    actualizarContador();

    setInterval(actualizarContador,1000);

}

function escribir(){

    texto.innerHTML="";

    let frase = mensajes[indice];

    let letra = 0;

    let maquina = setInterval(()=>{

        texto.innerHTML += frase.charAt(letra);

        letra++;

        if(letra >= frase.length){

            clearInterval(maquina);

        }

    },60);

    indice++;

    if(indice>=mensajes.length){

        indice=0;

    }

}

function actualizarContador(){

    const inicioRelacion = new Date("2026-06-22T00:00:00");

    const ahora = new Date();

    const diferencia = ahora - inicioRelacion;

    const dias = Math.floor(diferencia/86400000);

    const horas = Math.floor((diferencia/3600000)%24);

    const minutos = Math.floor((diferencia/60000)%60);

    const segundos = Math.floor((diferencia/1000)%60);

    contador.innerHTML =
    `❤️ ${dias} días ${horas} horas ${minutos} minutos ${segundos} segundos ❤️`;
const carta = document.getElementById("carta");

setTimeout(()=>{

    carta.classList.add("activa");

},35000);
}