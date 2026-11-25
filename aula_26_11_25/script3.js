let imagem = document.getElementById("image");

function mudar_img(e) { 
    let caminho = imagem.getAttribute("src");

    if (caminho == "img/hunter_350.webp") {
        imagem.setAttribute("src", "img/meteor_350.webp");
        imagem.setAttribute("width", "100px")
    } 
    else {
        imagem.setAttribute("src", "img/hunter_350.webp");
    }
}