const imagem = document.querySelector("#imagem");
const legenda = document.querySelector("#legenda");

let larguraInicial = 600;
let larguraAtual = larguraInicial;

function imagem_anterior(){
    let caminho = imagem.getAttribute("src");

    if (caminho === "img/classica.jpeg") {
        imagem.setAttribute("src", "img/esportiva.jpeg");
        legenda.textContent = "Moto Esportiva";
    }
    else if (caminho === "img/cruiser_classica.jpeg") {
        imagem.setAttribute("src", "img/classica.jpeg");
        legenda.textContent = "Moto Clássica";
    }
    else {
        imagem.setAttribute("src", "img/cruiser_classica.jpeg");
        legenda.textContent = "Cruiser Clássica";
    }
}

function proxima_imagem(){
    let caminho = imagem.getAttribute("src");

    if (caminho === "img/classica.jpeg") {
        imagem.setAttribute("src", "img/cruiser_classica.jpeg");
        legenda.textContent = "Cruiser Clássica";
    }
    else if (caminho === "img/cruiser_classica.jpeg") {
        imagem.setAttribute("src", "img/esportiva.jpeg");
        legenda.textContent = "Moto Esportiva";
    }
    else {
        imagem.setAttribute("src", "img/classica.jpeg");
        legenda.textContent = "Moto Clássica";
    }
}

function aumentar_largura() {
    larguraAtual += 50;
    imagem.style.width = larguraAtual + "px";
}

function diminuir_largura() {
    if (larguraAtual > 100) {
        larguraAtual -= 50;
        imagem.style.width = larguraAtual + "px";
    }
}

function restaurar(){
    larguraAtual = larguraInicial;

    imagem.style.width = larguraInicial + "px";

    imagem.setAttribute("src", "img/classica.jpeg");
    legenda.textContent = "Moto Clássica";
}