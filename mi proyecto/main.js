/* --- LÓGICA DE DATOS --- */
const database = {
    historia: "* Hace mucho tiempo, dos razas gobernaban la Tierra: HUMANOS y MONSTRUOS.\n\n* Tras una guerra devastadora, los humanos ganaron y sellaron a los monstruos bajo tierra.\n\n* El juego comienza cuando caes por el Monte Ebott y descubres este mundo perdido.",
    jugabilidad: "* A diferencia de otros RPG, aquí nadie tiene que morir.\n\n* Puedes usar 'ACTUAR' para resolver conflictos de forma pacífica.\n\n* En el turno enemigo, debes mover tu ALMA para esquivar ataques mágicos en tiempo real.",
    curiosidades: "* Fue desarrollado casi por completo por Toby Fox usando GameMaker.\n\n* El juego recuerda tus acciones incluso si reinicias la partida.\n\n* La banda sonora cuenta con 101 canciones icónicas como 'Megalovania'."
};

let isTyping = false;

/**
 * Actualiza el contenido de la caja de diálogo
 * @param {Event} event - El evento del click
 * @param {string} key - La clave del contenido en la base de datos
 */
function updateContent(event, key) {
    if (isTyping) return;
    
    // Actualizar estilo de botones
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Iniciar efecto Typewriter
    typeWriter(database[key]);
}

/**
 * Crea el efecto de escritura carácter por carácter
 * @param {string} text - El texto a mostrar
 */
function typeWriter(text) {
    const container = document.getElementById('text-output');
    container.innerHTML = "";
    isTyping = true;
    let i = 0;

    function speedType() {
        if (i < text.length) {
            const char = text.charAt(i);
            container.innerHTML += char === "\n" ? "<br>" : char;
            i++;
            setTimeout(speedType, 30);
        } else {
            isTyping = false;
        }
    }
    speedType();
}