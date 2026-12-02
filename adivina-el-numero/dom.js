function numeroEnviado() {
    const numero = Number(document.getElementById("numeroInput").value)
    const mensaje = document.getElementById("mensaje");

    // Número elegido
    const numeroAleatorio = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };
    const numeroSecreto = numeroAleatorio(1, 10);

    console.log(numero)
    console.log(numeroSecreto)

    // Validación
    // 1. Debe haber número
    if (!numero) {
        mensaje.innerHTML = "El campo está vacío"
        return
    }

    // 2. El número debe estar dentro del rango
    if (numero < 1 || numero > 10 ) {
        mensaje.innerHTML = "Ingrese un número dentro del rango correspondiente (1 a 10)"
        return
    }

    if (numero === numeroSecreto) {
        mensaje.innerHTML = "🟢 ¡Acertaste! Lo has hecho excelente"
    } else {
        mensaje.innerHTML = `🔴 Incorrecto, el número que elegí era el ${numeroSecreto}`
    }
} 