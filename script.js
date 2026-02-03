/**
 * 
 */

const mensajes = [
	"Te he dicho que no tocarassss(no vuelvas a tocar eh)",
    "Te quiero más que a dormir hasta tarde ❤️",
    "Spoiler: esto es para siempre 😏",
    "Gracias por estos dos años increíbles",
    "Eres mi sitio seguro",
    "Contigo, todo es mejor"
];

let i = 0;
let musicaOn = false;

function mensajeDivertido() {
    document.getElementById("mensaje").textContent = mensajes[i];
    i = (i + 1) % mensajes.length;
}

function toggleMusica() {
    const musica = document.getElementById("musica");

    musica.volume = 0.5; // volumen al 50%

    if (musica.paused) {
        musica.play().catch(error => {
            alert("Pulsa primero cualquier botón y vuelve a intentar la música 🎵");
            console.error(error);
        });
    } else {
        musica.pause();
    }
}

const textoCarta = "Gracias por elegirnos cada día. Por las risas, las tonterías, los abrazos y los planes futuros. Te quiero más de lo que sé explicar. Cada día me doy cuenta de todo lo que me ayudas, soy como soy gracias a ti. Gracias por ayudarme con todos mis problemas, este inicio de año no me está yendo muy bien, pero sin ti no sé que haría, gracias por ayudarme siempre a seguir adelante. Te amo mi peque";
let pos = 0;

function mostrarCarta() {
    if (pos < textoCarta.length) {
        document.getElementById("carta").textContent += textoCarta.charAt(pos);
        pos++;
        setTimeout(mostrarCarta, 40);
    }
}

function respuesta() {
    document.getElementById("resultado").textContent =
        "Respuesta correcta: Obviamente yo jiji";
}

