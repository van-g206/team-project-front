// Funções compartilhadas entre as páginas de cadastro e admin.
// Todos os cadastros ficam em UMA única chave do Local Storage, em formato JSON:
// cadastros = [{ id, nome, email, dataEnvio, ... }, { ... }]
const CHAVE_CADASTROS = 'cadastros';

// Lê a lista do Local Storage. Se não houver nada (ou o conteúdo estiver corrompido), devolve [].
function lerCadastros() {
  try {
    const cadastros = JSON.parse(localStorage.getItem(CHAVE_CADASTROS));
    return Array.isArray(cadastros) ? cadastros : [];
  } catch (erro) {
    return [];
  }
}

// Grava a lista inteira no Local Storage, convertida para JSON.
function salvarCadastros(cadastros) {
  localStorage.setItem(CHAVE_CADASTROS, JSON.stringify(cadastros));
}

// Inclui um novo cadastro na lista. O id identifica o item na hora de excluir.
function incluirCadastro(dados) {
  const cadastros = lerCadastros();
  const maiorId = cadastros.reduce((maior, cadastro) => Math.max(maior, cadastro.id), 0);
  const novoCadastro = {
    id: maiorId + 1,
    ...dados,
    dataEnvio: new Date().toLocaleString('pt-BR')
  };

  cadastros.push(novoCadastro);
  salvarCadastros(cadastros);
  return novoCadastro;
}

// Exclui um único cadastro, procurando pelo id.
function excluirCadastro(id) {
  salvarCadastros(lerCadastros().filter((cadastro) => cadastro.id !== id));
}

// Exclui todos os cadastros, removendo a chave do Local Storage.
function excluirTodosCadastros() {
  localStorage.removeItem(CHAVE_CADASTROS);
}
