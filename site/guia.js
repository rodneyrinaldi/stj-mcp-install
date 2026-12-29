// Botões "Copiar" dos comandos do guia. Sem área de transferência, ficam ocultos.
(function () {
  "use strict";
  if (!navigator.clipboard) return;
  document.querySelectorAll(".comando").forEach(function (bloco) {
    var botao = bloco.querySelector(".copiar");
    var texto = bloco.querySelector("pre");
    if (!botao || !texto) return;
    botao.hidden = false;
    botao.addEventListener("click", function () {
      navigator.clipboard.writeText(texto.textContent).then(function () {
        botao.textContent = "Copiado";
        setTimeout(function () { botao.textContent = "Copiar"; }, 2000);
      });
    });
  });
})();
