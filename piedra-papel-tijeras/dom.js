function enviarOpcion() {
    // Para tomar la opción seleccionada del jugador
    const jugadaJugador = document.querySelector('input[name="juego"]:checked').value;
    const mensaje = document.getElementById("mensaje");

    // Para crear la opción del sistema
    const posiblesOpciones = ["piedra", "papel", "tijera"];
    const indiceAleatorio = Math.floor(Math.random() * posiblesOpciones.length);
    const jugadaSistema = posiblesOpciones[indiceAleatorio];

    if (jugadaJugador === jugadaSistema) {
        mensaje.textContent = `¡Empate! Ambos eligieron ${jugadaJugador}.`;
    } else if (
        (jugadaJugador === "piedra" && jugadaSistema === "tijera") ||
        (jugadaJugador === "papel" && jugadaSistema === "piedra") ||
        (jugadaJugador === "tijera" && jugadaSistema === "papel")
    ) {
        mensaje.textContent = `¡Has ganado! Elegiste ${jugadaJugador} y la computadora eligió ${jugadaSistema}.`;
    } else {
        mensaje.textContent = `Has perdido. Elegiste ${jugadaJugador} y la computadora eligió ${jugadaSistema}.`;
    }
}