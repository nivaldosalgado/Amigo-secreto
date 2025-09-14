//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

// let amigos [];

let listaDeAmigos = [];
let listaNomeSorteados = [];

//função para adicionar amigo na lista
//função adicionarAmigo()
function adicionarAmigo() {

    let nomeIncluso =  document.getElementById('amigo').value
    //variavel que pega o valor do input
    if (nomeIncluso.trim()==""){
        //caso o input esteja vazio, exibir um alerta
        alert("Por favor, insira um nome valido.");
    } else{
        //adicionar o nome na lista
        console.log(nomeIncluso);
        //comando push adiciona um elemento no final do array
        listaDeAmigos.push(nomeIncluso);
        //
        console.log(listaDeAmigos);
        //chamar a função que exibe o nome na tela
        exibirTextoNaTela(nomeIncluso);
        //limpar o campo do input
        document.getElementById('amigo').value = "";
    }

}
//função exibirTextoNaTela()
function exibirTextoNaTela(texto) {
    //selecionar a lista (ul) do html
    let nomes =  document.getElementById('listaAmigos');
    //adicionar o nome na lista (ul) do html
    nomes.innerHTML += `<li>${texto}</li>`;

}
//função sortearAmigo()
function sortearAmigo() {
    //gerar um numero aleatorio entre 0 e o tamanho da lista de amigos
    let numeroSorteado = Math.floor(Math.random() * listaDeAmigos.length);
    //pegar o amigo que está na posição do numero sorteado
    let amigo = listaDeAmigos[numeroSorteado];
    //exibir o nome do amigo sorteado na tela
        //verificar se a lista de amigos está vazia  
        if(listaDeAmigos.length == 0)
            //se estiver vazia, exibir um alerta   
            {alert("Adicione amigos para sortear !");
             return;
    }
        //verificar se o amigo já foi sorteado
        if(listaNomeSorteados.includes(amigo))
            //se já foi sorteado, sortear novamente
       {sortearAmigo();}
    
         else {
        //se não foi sorteado, exibir o nome do amigo sorteado na tela
         document.getElementById('resultado').innerHTML = `O amigo secreto é: ${amigo}`;
         //adicionar o amigo sorteado na lista de amigos sorteados
        listaNomeSorteados.push(amigo);
        //remover o amigo sorteado da lista de amigos
        if(listaNomeSorteados.length == listaDeAmigos.length){
            //se todos os amigos já foram sorteados, exibir um alerta
            alert("Todos os amigos já foram sorteados! A lista será reiniciada.");
            //reiniciar a lista de amigos sorteados
            document.getElementById('resultado').innerHTML = "";   
                //limpar a lista de amigos sorteados
                listaDeAmigos = [];
                listaNomeSorteados = [];
                //limpar a lista exibida na tela
        document.getElementById('listaAmigos').innerHTML = "";

}

}
}
