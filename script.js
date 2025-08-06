function obtenerValores() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    return { num1, num2 };
}

function mostrarResultado(resultado) {
    document.getElementById('resultadoCalculadora').innerText = "Resultado: " + resultado;
}

function sumar() {
    const { num1, num2 } = obtenerValores();
    if (isNaN(num1) || isNaN(num2)) {
        mostrarResultado("Ingrese ambos números.");
        return;
    }
    mostrarResultado(num1 + num2);
}

function restar() {
    const { num1, num2 } = obtenerValores();
    if (isNaN(num1) || isNaN(num2)) {
        mostrarResultado("Ingrese ambos números.");
        return;
    }
    mostrarResultado(num1 - num2);
}

function multiplicar() {
    const { num1, num2 } = obtenerValores();
    if (isNaN(num1) || isNaN(num2)) {
        mostrarResultado("Ingrese ambos números.");
        return;
    }
    mostrarResultado(num1 * num2);
}

function dividir() {
    const { num1, num2 } = obtenerValores();
    if (isNaN(num1) || isNaN(num2)) {
        mostrarResultado("Ingrese ambos números.");
        return;
    }
    if (num2 === 0) {
        mostrarResultado("No se puede dividir por cero.");
        return;
    }
    mostrarResultado(num1 / num2);
}
