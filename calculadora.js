
function insert(num) {
    document.getElementById('resultado').innerHTML += num;
}

function clean() {
    document.getElementById('resultado').innerHTML = "";
}

function back() {
    const resultado = document.getElementById('resultado').innerHTML;
    document.getElementById('resultado').innerHTML =
        resultado.substring(0, resultado.length - 1);
}

function calcular() {
    const visor = document.getElementById('resultado');
    const resultado = visor.innerHTML;

    if (!resultado) {
        visor.innerHTML = "Campo vazio";
        return;
    }

    try {
        if (!/^[0-9+\-*/().\s]+$/.test(resultado)) {
            throw new Error("Expressão inválida");
        }

        const valor = Function('"use strict"; return (' + resultado + ')')();

        if (!Number.isFinite(valor)) {
            throw new Error("Resultado inválido");
        }

        visor.innerHTML = valor;
    } catch {
        visor.innerHTML = "Erro";
    }
}

// Controle pelo teclado
document.addEventListener('keydown', function(event) {
    const tecla = event.key;

    if (/^[0-9+\-*/.]$/.test(tecla)) {
        insert(tecla);
    } else if (tecla === 'Enter' || tecla === '=') {
        event.preventDefault();
        calcular();
    } else if (tecla === 'Backspace') {
        back();
    } else if (tecla === 'Escape') {
        clean();
    }
});
