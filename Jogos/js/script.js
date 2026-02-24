const numero = document.getElementById("numero");
const botao = document.getElementById("botao");
const jogos = ["jogo1", "jogo2", "jogo3", "jogo4", "jogo5"];

botao.addEventListener("click", ()=> {
    numero.textContent = jogos[3];
});


