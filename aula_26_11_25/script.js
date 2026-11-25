// COMO ACESSAR ELEMENTOS
// getElementById = Pega o elemento pelo ID

let elemento1 = document.getElementById("meuDiv")

console.log(`Elemento 1: ${elemento1}`);

let texto = elemento1.textContent;
console.log(`Texto do elemento 1: ${texto}`);

// getElementsByClassName = Seleciona os elementos pelo nome Classe

let elementos = document.getElementsByClassName("minhaClasse")
console.log("Elementos");
console.log(elementos)

let texto1 = elementos[0].textContent;
let texto2 = elementos[1].textContent;

console.log(`Texto do elemento 1: ${texto1}`);
console.log(`Texto do elemento 1: ${texto2}`);
