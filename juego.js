const pantalla = document.getElementById('pantalla');
const canasta = document.getElementById('canasta');
const txtPuntos = document.getElementById('puntos');
const txtVidas = document.getElementById('vidas');

let puntos = 0;
let vidas = 3;
let canastaX = 170;
const velocidadCanasta = 20;

// Lista de emojis: unos suman, la bomba resta vida
const tiposObjetos = [
    { icono: '🍎', tipo: 'bueno' },
    { icono: '🍕', tipo: 'bueno' },
    { icono: '🍩', tipo: 'bueno' },
    { icono: '💣', tipo: 'malo' }
];

// Mover canasta con teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && canastaX > 0) {
        canastaX -= velocidadCanasta;
    } else if (e.key === 'ArrowRight' && canastaX < 340) {
        canastaX += velocidadCanasta;
    }
    canasta.style.left = canastaX + 'px';
});

// Función para crear un objeto que cae
function crearObjeto() {
    if (vidas <= 0) return;

    const objData = tiposObjetos[Math.floor(Math.random() * tiposObjetos.length)];
    const nuevoObj = document.createElement('div');
    nuevoObj.classList.add('objeto');
    nuevoObj.innerText = objData.icono;
    
    let objX = Math.floor(Math.random() * 370);
    let objY = -40;
    
    nuevoObj.style.left = objX + 'px';
    pantalla.appendChild(nuevoObj);

    // Caída del objeto
    let velocidadCaida = Math.random() * 3 + 2; // velocidad aleatoria entre 2 y 5
    
    let intervaloCaida = setInterval(() => {
        if (vidas <= 0) {
            clearInterval(intervaloCaida);
            nuevoObj.remove();
            return;
        }

        objY += velocidadCaida;
        nuevoObj.style.top = objY + 'px';

        // Detección de Colisión (Si toca la canasta)
        if (objY >= 440 && objY <= 460 && objX >= canastaX - 20 && objX <= canastaX + 50) {
            clearInterval(intervaloCaida);
            nuevoObj.remove();
            
            if (objData.tipo === 'bueno') {
                puntos += 10;
                txtPuntos.innerText = puntos;
            } else {
                vidas -= 1;
                txtVidas.innerText = vidas;
                chequearGameOver();
            }
        }

        // Si toca el suelo sin ser atrapado
        if (objY > 500) {
            clearInterval(intervaloCaida);
            nuevoObj.remove();
        }
    }, 20);
}

function chequearGameOver() {
    if (vidas <= 0) {
        alert("¡Game Over! Conseguiste " + puntos + " puntos.");
        location.reload(); // Reinicia el juego
    }
}

// Generar un objeto nuevo cada 1.5 segundos (1500 milisegundos)
setInterval(crearObjeto, 1500);