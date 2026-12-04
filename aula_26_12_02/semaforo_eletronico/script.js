const luzes = document.getElementsByClassName("luz");
const mensagem = document.getElementById("mensagem");

let estado = 0;

function acender(indice) {

    for (let i = 0; i < luzes.length; i++) {
        luzes[i].style.backgroundColor = "#45545e";
    }

    if (indice === 0) {
        luzes[0].style.backgroundColor = "#ef4444";
        mensagem.textContent = "PARE";
        mensagem.style.color = "#ef4444";
    }
    else if (indice === 1) {
        luzes[1].style.backgroundColor = "#22c55e";
        mensagem.textContent = "SIGA";
        mensagem.style.color = "#22c55e";
    }
    else if (indice === 2) {
        luzes[2].style.backgroundColor = "#eab308";
        mensagem.textContent = "ATENÇÃO";
        mensagem.style.color = "#eab308";
    }

}

function vermelho() {
    estado = 0;
    acender(estado);
}

function verde() {
    estado = 1;
    acender(estado);
}

function amarelo() {
    estado = 2;
    acender(estado);
}

function proximo_estado() {

    if (estado === 0) {
        estado = 1;
    }
    else if (estado === 1) {
        estado = 2;
    }
    else {
        estado = 0;
    }

    acender(estado);
}

function apagar_luzes() {
    for (let i = 0; i < luzes.length; i++) {
        luzes[i].style.backgroundColor = "#344451";
    }

    mensagem.textContent = "DESLIGADO";
    mensagem.style.color = "#e2eaf0";
}

acender(estado);