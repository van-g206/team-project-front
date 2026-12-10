// Funções de validação usadas nos formulários de cadastro, admin e contato.
// Cada campo tem um <span class="erro"> com o id "erro-" + id do campo.

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Mostra (ou apaga, se a mensagem for vazia) o erro de um campo.
function mostrarErro(campo, mensagem) {
  document.getElementById('erro-' + campo.id).textContent = mensagem;
  campo.setAttribute('aria-invalid', mensagem !== '');
}

// Recebe uma lista de { campo, mensagem }, mostra os erros
// e devolve true somente se nenhum campo tiver problema.
function validarCampos(regras) {
  regras.forEach((regra) => mostrarErro(regra.campo, regra.mensagem));

  const primeiroErro = regras.find((regra) => regra.mensagem !== '');
  if (primeiroErro) {
    primeiroErro.campo.focus();
    return false;
  }
  return true;
}

// Regras que se repetem em mais de um formulário.
function erroDeNome(nome) {
  return nome === '' ? 'Informe o nome.' : '';
}

function erroDeEmail(email) {
  if (email === '') return 'Informe o e-mail.';
  return emailValido(email) ? '' : 'Informe um e-mail válido. Ex.: nome@exemplo.com';
}

// Esvazia todos os campos de um formulário e apaga as mensagens de erro.
function limparFormulario(formulario) {
  formulario.reset();
  formulario.querySelectorAll('.erro').forEach((erro) => {
    erro.textContent = '';
  });
  formulario.querySelectorAll('[aria-invalid]').forEach((campo) => {
    campo.removeAttribute('aria-invalid');
  });
}
