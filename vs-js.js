

function verificarCpf() {
  const input = document.getElementById('inputCpf').value;
  const mensagem = document.getElementById('mensagemResultado');
  
  if (isCpfValido(input)) {
    mensagem.style.color = "green";
    mensagem.innerText = "✅ CPF Válido!";
  } else {
    mensagem.style.color = "red";
    mensagem.innerText = "❌ CPF Inválido!";
  }
}

// O algoritmo real do Aluno A
function isCpfValido(cpf) {
  // Remove qualquer coisa que não seja número (caso o usuário digite pontos)
  cpf = cpf.replace(/[^\d]+/g, ''); 

  // Verifica se tem 11 dígitos ou se todos os números são repetidos (ex: 111.111.111-11)
  if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) return false; 

  let soma = 0;
  let resto;

  // Cálculo do 1º Dígito Verificador (posição 9)
  for (let i = 1; i <= 9; i++) {
    soma = soma + parseInt(cpf.substring(i-1, i)) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(9, 10))) return false;

  // Cálculo do 2º Dígito Verificador (posição 10)
  soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma = soma + parseInt(cpf.substring(i-1, i)) * (12 - i);
  }
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(10, 11))) return false;

  // Se passou por tudo, o CPF é verdadeiro
  return true;
}