/**
 * Módulo de Formatação e Tratamento de Dados - Aluno B
 */

export const unmask = (value = '') => String(value).replace(/\D/g, '');

export function formatCEP(value = '') {
  const digits = unmask(value).slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export function validateCEP(value = '') {
  return unmask(value).length === 8;
}

export function formatPhone(value = '') {
  const digits = unmask(value).slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function validatePhone(value = '') {
  const len = unmask(value).length;
  return len === 10 || len === 11;
}

export function buildFormattedPayload(rawData, isCpfValid) {
  const cpfDigits = unmask(rawData.cpf).slice(0, 11);
  const formattedCpf = cpfDigits.length === 11 
    ? cpfDigits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') 
    : rawData.cpf;

  const isPhoneValid = validatePhone(rawData.telefone);
  const isCepValid = validateCEP(rawData.cep);

  return {
    meta: {
      timestamp: new Date().toISOString(),
      statusGeral: isCpfValid && isPhoneValid && isCepValid ? 'APROVADO' : 'REJEITADO'
    },
    cpf: {
      bruto: rawData.cpf,
      limpo: cpfDigits,
      formatado: formattedCpf,
      valido: Boolean(isCpfValid)
    },
    telefone: {
      bruto: rawData.telefone,
      limpo: unmask(rawData.telefone),
      formatado: formatPhone(rawData.telefone),
      tipo: unmask(rawData.telefone).length === 11 ? 'Móvel' : 'Fixo',
      valido: isPhoneValid
    },
    cep: {
      bruto: rawData.cep,
      limpo: unmask(rawData.cep),
      formatado: formatCEP(rawData.cep),
      valido: isCepValid
    }
  };
}