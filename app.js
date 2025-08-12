let listaNumbersRandom = [];
let numberLimite = 10;
let numberSecret = numberRandom();
let tentativas = 1;

function exibirMensagem(tag, texto){
    let campo = document.querySelector(tag)
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female",
    {rate: 1.2})
}

function exibirMensagemInicial(){
    exibirMensagem('h1', "Jogo do número Secreto"); 
    exibirMensagem('p', "Escolha um número entre 1 e 10");
}

    exibirMensagemInicial();

function verificarChute(){
    let chute = document.querySelector("input").value;
    
    if (chute == numberSecret){
        exibirMensagem('h1', "Você acertou!");
        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativas = `Você acertou em ${palavraTentativa} .`;
        exibirMensagem('p', `Você descobriu o número secreto com ${tentativas} ${mensagemTentativas}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    }else {
        if (chute > numberSecret){
            exibirMensagem('p', "O número secreto é menor.");
        }else{
            exibirMensagem('p', "O número secreto é maior.");
        }
        tentativas++;
        clearInput();

    }
}


function numberRandom(){
   let numberEscolhido = parseInt(Math.random() * numberLimite + 1);
   let quantidadeDeElementosNaLista = listaNumbersRandom.length; 

   if (quantidadeDeElementosNaLista == numberLimite ){
         listaNumbersRandom = [];
   }

   if (listaNumbersRandom.includes(numberEscolhido)){
        return numberRandom();
   }else {
    listaNumbersRandom.push(numberEscolhido);
    console.log(listaNumbersRandom);
    return numberEscolhido;
   }

}

function clearInput(){
    chute = document.querySelector("input");
    chute.value = "";
}

function reiniciarJogo(){
    numberSecret = numberRandom();
    clearInput();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);
}