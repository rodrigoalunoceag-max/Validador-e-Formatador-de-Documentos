// LÓGICA E CONEXÕES (script.js)

// Aguarda a árvore DOM estar totalmente carregada para vincular os eventos
document.addEventListener('DOMContentLoaded', () => {
  const btnValidar = document.getElementById('btnValidar');
  
  if (btnValidar) {
    // Event listener substituindo o onclick inline do HTML
    btnValidar.addEventListener('click', verificarCpf);
  }
});

// Função responsável por capturar os dados da tela e chamar o algoritmo
function verificarCpf() {
  const inputCpf = document.getElementById('inputCpf').value;
  const mensagem = document.getElementById('mensagemResultado');

  if (!inputCpf) {
    mensagem.className = "invalido";
    mensagem.innerText = "⚠️ Por favor, digite um CPF.";
    return;
  }

  // Executa a função de validação (Algoritmo do Aluno A)
  if (isCpfValido(inputCpf)) {
    mensagem.className = "valido";
    mensagem.innerText = "✅ CPF Válido!";
  } else {
    mensagem.className = "invalido";
    mensagem.innerText = "❌ CPF Inválido!";
  }
}

/**
 * Algoritmo do Aluno A: Valida os dígitos verificadores do CPF
 * @param {string} cpf - O número de CPF a ser validado (com ou sem formatação)
 * @returns {boolean} - true se o CPF for válido, false caso contrário
 */
function isCpfValido(cpf) {
  // 1. Limpeza: remove qualquer caractere que não seja número
  cpf = cpf.replace(/[^\d]+/g, ''); 

  // 2. Valida se possui 11 dígitos e se não é uma sequência repetida (ex: 111.111.111-11)
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false; 
  }

  let soma = 0;
  let resto;

  // 3. Cálculo do 1º Dígito Verificador (posição 9)
  for (let i = 1; i <= 9; i++) {
    soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.substring(9, 10))) return false;

  // 4. Cálculo do 2º Dígito Verificador (posição 10)
  soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.substring(10, 11))) return false;

  // Se passou por todas as etapas, o CPF é verdadeiro
  return true;
}