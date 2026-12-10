// Página de cadastro: valida os campos, salva no Local Storage e leva ao login.
const formCadastro = document.getElementById('form-cadastro');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoTelefone = document.getElementById('telefone');
const campoSenha = document.getElementById('senha');
const campoConfirmarSenha = document.getElementById('confirmar-senha');
const botaoCadastrar = document.getElementById('botao-cadastrar');
const feedbackCadastro = document.getElementById('feedback-cadastro');

const TEMPO_ATE_LOGIN = 1500;

function erroDeTelefone(telefone) {
  const numeros = telefone.replace(/\D/g, '');
  return numeros.length === 10 || numeros.length === 11 ? '' : 'Informe o telefone com DDD.';
}

function cadastroValido() {
  return validarCampos([
    { campo: campoNome, mensagem: erroDeNome(campoNome.value.trim()) },
    { campo: campoEmail, mensagem: erroDeEmail(campoEmail.value.trim()) },
    { campo: campoTelefone, mensagem: erroDeTelefone(campoTelefone.value) },
    { campo: campoSenha, mensagem: campoSenha.value.length < 6 ? 'A senha precisa ter ao menos 6 caracteres.' : '' },
    {
      campo: campoConfirmarSenha,
      mensagem: campoConfirmarSenha.value === '' || campoConfirmarSenha.value !== campoSenha.value
        ? 'As senhas precisam ser iguais.'
        : ''
    }
  ]);
}

formCadastro.addEventListener('submit', (evento) => {
  evento.preventDefault();

  if (!cadastroValido()) return;

  // A senha não é gravada: o Local Storage é aberto e não serve para guardar senhas.
  incluirCadastro({
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim(),
    telefone: campoTelefone.value.trim()
  });

  limparFormulario(formCadastro);
  botaoCadastrar.disabled = true; // evita cadastro duplicado enquanto a página troca
  feedbackCadastro.textContent = 'Cadastro realizado com sucesso! Indo para o login...';

  setTimeout(() => {
    window.location.href = 'login.html';
  }, TEMPO_ATE_LOGIN);
});

document.getElementById('botao-limpar').addEventListener('click', () => {
  limparFormulario(formCadastro);
  campoNome.focus();
});

// Se a pessoa voltar do login pelo botão "voltar", o botão precisa funcionar de novo.
window.addEventListener('pageshow', () => {
  botaoCadastrar.disabled = false;
  feedbackCadastro.textContent = '';
});
