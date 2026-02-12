let numTentativa = 5;                         // Define o número inicial de tentativas
let numSecreto = Math.floor(Math.random() * 100) + 1;    // Gera um número aleatório entre 1 e 100

function valorInvalido(chuteUser) {               // Função que valida o número digitado
    if (chuteUser < 1 || chuteUser > 100) {      // Verifica se o número está fora do intervalo válido
        document.getElementById("resultado").textContent =
            "O valor precisa ser entre 1 e 100.";    // Exibe mensagem de erro
        return true;                          // Retorna true indicando valor inválido, associasse com "if (valorInvalido(chuteUser)) return;".
    }
    return false;                             // Retorna false indicando valor válido, associasse com "if (valorInvalido(chuteUser)) return;".
}

function chutarNumero() {                                  // Função executada ao clicar no botão "Chutar"
    if (numTentativa <= 0) return;                         // Impede a execução se não houver mais tentativas

    let chuteUser = Number(document.getElementById("chute").value); // Captura o valor do input e converte para número
    console.log(numSecreto);                               // Exibe o número secreto no console (debug)

    if (valorInvalido(chuteUser)) return;                  // Encerra a função se o valor digitado for inválido

    if (chuteUser === numSecreto) {                              // Verifica se o chute é igual ao número secreto
        const resultado = document.getElementById("resultado"); // Obtém o elemento onde a mensagem é exibida

        resultado.textContent = "🎉 Parabéns! Você acertou!";   // Exibe a mensagem de vitória
        resultado.classList.remove("resultado-erro", "tentativas-finalizadas"); // Remove possíveis estados anteriores (erro ou derrota)
        resultado.classList.add("tentativa-acertada");          // Aplica o estado visual de acerto (piscar verde)
        return;                                                  // Encerra a função, pois o jogo foi vencido
    }

    numTentativa--;                                              // Decrementa o número de tentativas após um erro
    document.getElementById("tentativas").textContent = numTentativa; // Atualiza o contador de tentativas na interface

    if (numTentativa === 0) {                                    // Verifica se as tentativas chegaram a zero
        const resultado = document.getElementById("resultado"); // Obtém o elemento onde a mensagem é exibida

        resultado.textContent = "Suas tentativas acabaram! 😢"; // Exibe a mensagem de fim de jogo
        resultado.classList.remove("resultado-erro", "tentativa-acertada"); // Remove estados anteriores (erro ou vitória)
        resultado.classList.add("tentativas-finalizadas");      // Aplica o estado visual de derrota (piscar vermelho)

        document.getElementById("tentativas").classList.add("tentativas-zero"); // Aplica estilo visual para tentativas zeradas
        return;                                                  // Encerra a função, pois o jogo terminou
    }

    const resultado = document.getElementById("resultado");    // referência do elemento
    if (chuteUser > numSecreto) {                             // Verifica se o chute é maior que o número secreto
        document.getElementById("resultado").textContent = "O número secreto é MENOR.";    // Exibe dica informando que o número é menor
        resultado.classList.remove("resultado-erro");         // Remove a classe de erro, caso ela já tenha sido criada, associada ao elemento que foi criado.
        void resultado.offsetWidth;                          // Força reflow
        resultado.classList.add("resultado-erro");          // Reaplica a classe (tremer)

        
    } else {                                                // Caso o chute seja menor que o número secreto
        document.getElementById("resultado").textContent = "O número secreto é MAIOR.";   // Exibe dica informando que o número é maior
        resultado.classList.remove("resultado-erro");       // Remove a classe de erro, caso ela já tenha sido criada, associada ao elemento que foi criado.
        void resultado.offsetWidth;                        // Força reflow
        resultado.classList.add("resultado-erro");        // Reaplica a classe (tremer)

    }
}

function reiniciarJogo() {                                // Função chamada ao clicar em "Reiniciar"
    numSecreto = Math.floor(Math.random() * 100) + 1;    // Gera novo número secreto
    numTentativa = 5;                                   // Reseta as tentativas

    document.getElementById("tentativas").textContent = numTentativa; // Atualiza contador
    document.getElementById("resultado").textContent = "???";        // Reseta o texto do resultado
    document.getElementById("chute").value = "";                    // Limpa o campo de input

    document.getElementById("tentativas").classList.remove("tentativas-zero");            // Remove estilo de tentativas zeradas
    document.getElementById("resultado").classList.remove("tentativa-acertada", "tentativas-finalizadas" ,"resultado-erro"); // Remove TODOS os estados visuais
}