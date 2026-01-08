const visor = document.getElementById("visor");
const botoes = document.querySelectorAll("button");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const valorDoBotao = botao.innerText;

    // 1. Lógica para o botão de LIMPAR
    // IMPORTANTE: Se no seu botão estiver escrito "Limpar" ou "AC", mude o 'C' abaixo para esse texto.
    if (valorDoBotao === "C") {
      visor.value = ""; // Apaga tudo do visor
    }

    // 2. Lógica para o botão de IGUAL
    else if (valorDoBotao === "=") {
      try {
        visor.value = eval(visor.value);
      } catch (erro) {
        visor.value = "Erro";
      }
    }

    // 3. Lógica para Números e Operações
    else {
      // Se tiver escrito "Erro", limpa antes de por o número novo
      if (visor.value === "Erro") {
        visor.value = valorDoBotao;
      } else {
        visor.value += valorDoBotao;
      }
    }
  });
});
