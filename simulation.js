let barras;
let porcentagem;
let statusText;

window.addEventListener("load", () => {
    barras = document.querySelectorAll(".barras span");
    porcentagem = document.querySelector(".porcentagem");
    statusText = document.querySelector(".status span");
});

// recebe áudio do audio.js
window.atualizarSimulacao = function (volume) {

    if (!porcentagem) return;

    porcentagem.innerText = Math.round(volume) + "%";

    // vibração visual nas barras
    barras.forEach((barra, index) => {

        let altura = 0;

        if (volume > index * 8) {
            altura = Math.random() * volume;
        }

        barra.style.height = altura + "px";
        barra.style.background = volume > 50 ? "#00ffcc" : "#3a3a3a";
    });

    // status da luva
    if (statusText) {
        statusText.innerText = volume > 10 ? "Ativo ●" : "Standby ●";
    }

    // vibração real (celular)
    if (navigator.vibrate) {
        if (volume > 70) {
            navigator.vibrate(100);
        }
    }
};