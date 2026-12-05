const elementoPontosA = document.getElementById("pontosA");
const elementoPontosB = document.getElementById("pontosB");

const botaoA = document.getElementById("diminuirA");
const botaoB = document.getElementById("diminuirB");

const botaoZerar = document.getElementById("zerar");

const mensagem = document.getElementById("mensagem");

let pontosA = Number(elementoPontosA.textContent);
let pontosB = Number(elementoPontosB.textContent);

function diminuir_pontos(e){

    if (e === "A"){
        if (pontosA === 0){
            alert(`${document.getElementById("nomeA").textContent} já está com 0 pontos`);
        }
        else{
            elementoPontosA.textContent = --pontosA;
            atualizar_mensagem();
        }
    }
    else{
        if (pontosB === 0){
            alert(`${document.getElementById("nomeB").textContent} já está com 0 pontos`);
        }
        else{
            elementoPontosB.textContent = --pontosB;
            atualizar_mensagem();
        }
    }
}

function aumentar_pontos(e){

    if (e === "A"){
        elementoPontosA.textContent = ++pontosA;
        atualizar_mensagem();
    }
    else{
        elementoPontosB.textContent = ++pontosB;
        atualizar_mensagem();
    }
}

function zerar_placar(){

    if (pontosA === 0 && pontosB === 0){
        alert("O placar já está zerado");
    }
    else{
        pontosA = 0;
        pontosB = 0;
        elementoPontosA.textContent = "0";
        elementoPontosB.textContent = "0";
        atualizar_mensagem();
    }
}

function atualizar_mensagem(){

    if (pontosA === pontosB) {
        mensagem.textContent = "Empate!";

        elementoPontosA.style.color = "white";
        elementoPontosB.style.color = "white";
    }
    else if (pontosA > pontosB) {
        mensagem.textContent = "Equipe A está ganhando";

        elementoPontosA.style.color = "#2ecc71";
        elementoPontosB.style.color = "#e74c3c";
    }
    else {
        mensagem.textContent = "Equipe B está ganhando";

        elementoPontosA.style.color = "#e74c3c";
        elementoPontosB.style.color = "#2ecc71";
    }
}