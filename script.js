// A SENHA SECRETA. Você pode mudar esta string para a senha desejada.
const SENHA_ADMIN = "1234"; 

// Ramais iniciais (dados de exemplo)
let ramais = [
    { nome: "Portaria", ramal: "3000" },
    { nome: "Recepção/Adm", ramal: "3001" }, 
    { nome: "FISCAL", ramal: "3002" },
    { nome: "CPD", ramal: "3003" },
    { nome: "Ger. Operações", ramal: "3004" } 
];

const container = document.getElementById('lista-ramais-container');
const modal = document.getElementById('modal-adicionar');
const abrirModalBtn = document.getElementById('abrir-modal');
const fecharModalBtn = document.getElementById('fechar-modal');
const salvarRamalBtn = document.getElementById('salvar-ramal');
const inputNome = document.getElementById('input-nome');
const inputRamal = document.getElementById('input-ramal');


// Função utilitária para verificar a senha
function verificarSenha() {
    const senha = prompt("Por favor, digite a senha de administrador para continuar:");
    if (senha === SENHA_ADMIN) {
        return true;
    } else if (senha !== null) {
        alert("Senha incorreta. Acesso negado.");
    }
    return false;
}


// 💡 NOVO: Função para excluir ramal (AGORA PROTEGIDA POR SENHA)
function excluirRamal(ramalParaExcluir) {
    if (!verificarSenha()) {
        return; // Sai da função se a senha estiver errada ou cancelada
    }

    const confirmacao = confirm(`Tem certeza que deseja excluir o ramal ${ramalParaExcluir}?`);
    
    if (confirmacao) {
        ramais = ramais.filter(r => r.ramal !== ramalParaExcluir);
        renderizarRamais();
    }
}


// 1. Função que cria o elemento visual do Ramal
function criarBlocoRamal(nome, ramal) {
    const bloco = document.createElement('div');
    bloco.classList.add('ramal-bloco');
    
    // Conteúdo interno do bloco, incluindo o botão de exclusão
    bloco.innerHTML = `
        <span class="nome-setor">${nome}</span>
        <span class="numero-ramal">${ramal}</span>
        <button class="botao-excluir" data-ramal="${ramal}">x</button>
    `;
    
    // Adiciona o listener de exclusão ao novo botão
    bloco.querySelector('.botao-excluir').addEventListener('click', (event) => {
        event.stopPropagation(); 
        excluirRamal(ramal); 
    });
    
    return bloco;
}

// 2. Função que renderiza todos os ramais na tela
function renderizarRamais() {
    container.innerHTML = ''; 
    ramais.forEach(r => {
        const bloco = criarBlocoRamal(r.nome, r.ramal);
        container.appendChild(bloco);
    });
}


// 3. Event Listeners para o Modal (AGORA PROTEGIDO POR SENHA)
abrirModalBtn.addEventListener('click', () => {
    if (verificarSenha()) {
        modal.classList.add('modal-visivel');
        modal.classList.remove('modal-oculto');
    }
});

fecharModalBtn.addEventListener('click', () => {
    modal.classList.add('modal-oculto');
    modal.classList.remove('modal-visivel');
    // Limpa os campos após fechar
    inputNome.value = '';
    inputRamal.value = '';
});

// 4. Função para Salvar um Novo Ramal (permanece igual, a proteção está no abrir)
salvarRamalBtn.addEventListener('click', () => {
    const nome = inputNome.value.trim();
    const ramal = inputRamal.value.trim();

    if (nome && ramal) {
        ramais.push({ nome, ramal });
        renderizarRamais();
        fecharModalBtn.click(); 
    } else {
        alert("Por favor, preencha o Nome e o Ramal.");
    }
});

// Inicializa a lista de ramais quando a página carrega
document.addEventListener('DOMContentLoaded', renderizarRamais);