const personagem = document.getElementById("personagem");

let posicaoX = 140;
let posicaoY = 90;

function atualizar_posicao() {
    personagem.style.left = posicaoX + "px";
    personagem.style.top = posicaoY + "px";
}

function mover_cima() {
    if (posicaoY > 0) {
        posicaoY -= 10;
    }

    atualizar_posicao();
}

function mover_baixo() {
    if (posicaoY < 180) {
        posicaoY += 10;
    }

    atualizar_posicao();
}

function mover_esquerda() {
    if (posicaoX > 0) {
        posicaoX -= 10;
    }

    atualizar_posicao();
}

function mover_direita() {
    if (posicaoX < 280) {
        posicaoX += 10;
    }

    atualizar_posicao();
}

function reiniciar() {
    posicaoX = 140;
    posicaoY = 90;

    atualizar_posicao();
}

atualizar_posicao();