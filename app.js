//Amigo secreto

// Lista que armazenará os amigos
let amigos = []; // Aqui criamos um array vazio que vai guardar os nomes dos amigos

// Função chamada quando o botão "Adicionar" for clicado
function adicionarAmigo() {
    let input = document.getElementById('amigo'); // Pegamos o campo de texto onde o usuário digita o nome
    let nome = input.value.trim(); // Pegamos o valor digitado e removemos espaços em branco antes e depois

    // Verifica se o campo está vazio
    if (nome === '') {
        alert('Por favor, insira um nome.'); // Exibe uma mensagem de alerta se o campo estiver vazio
        return; // Interrompe a função para não adicionar um nome em branco
    }

    amigos.push(nome);      // Adiciona o nome à lista (array) de amigos
    input.value = '';       // Limpa o campo de texto após adicionar
    atualizarLista();       // Atualiza a lista visível na tela para mostrar o novo nome
}

// Função que atualiza a lista exibida na tela com os nomes adicionados
function atualizarLista() {
    let lista = document.getElementById('listaAmigos'); // Pegamos o elemento da lista
    lista.innerHTML = ''; // Limpamos o conteúdo anterior da lista, para não duplicar os itens

    // Para cada amigo na lista, criamos um <li> (item de lista) e adicionamos na tela
    amigos.forEach(amigo => {
        let li = document.createElement('li'); // Criamos um novo elemento <li>
        li.textContent = amigo; // Definimos o texto do <li> com o nome do amigo
        lista.appendChild(li); // Adicionamos o <li> dentro da <ul> na tela
    });
}

// Função chamada quando clicamos no botão "Sortear"
function sortearAmigo() {
    let resultado = document.getElementById('resultado'); // Pegamos o local onde vamos mostrar o resultado do sorteio

    // Se a lista de amigos estiver vazia, mostramos um aviso
    if (amigos.length === 0) {
        resultado.innerHTML = '<li>Adicione pelo menos um nome antes de sortear.</li>';
        return; // Interrompe o sorteio
    }

    // Gera um número aleatório entre 0 e o tamanho da lista - 1
    let indiceSorteado = Math.floor(Math.random() * amigos.length);

    // Usamos esse número para pegar o nome sorteado na lista
    let nomeSorteado = amigos[indiceSorteado];

    // Mostramos o nome sorteado na tela, formatado com <strong> para destaque
    resultado.innerHTML = `<li>O amigo sorteado foi: <strong>${nomeSorteado}</strong></li>`;
}