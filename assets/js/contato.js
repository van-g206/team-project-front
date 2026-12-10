// Formulário de contato: mensagem pronta vinda dos serviços e validação dos campos.
const formContato = document.getElementById('form-contato');
const contatoNome = document.getElementById('nome');
const contatoEmail = document.getElementById('email');
const contatoMensagem = document.getElementById('mensagem');
const feedbackContato = document.getElementById('feedback-form');

let mensagemPronta = '';

// ===== "NOS CONTATE" DOS SERVIÇOS =====
// O link já leva até o contato; aqui só preparamos a mensagem.
document.querySelectorAll('.servico-contato').forEach((link) => {
  link.addEventListener('click', () => {
    const servico = link.closest('.servico-card').querySelector('h3').textContent;
    const mensagemAtual = contatoMensagem.value.trim();

    // Não apaga um texto que a própria pessoa escreveu.
    if (mensagemAtual === '' || mensagemAtual === mensagemPronta) {
      mensagemPronta = `Olá! Tenho interesse no serviço "${servico}" e gostaria de receber mais informações e um orçamento.`;
      contatoMensagem.value = mensagemPronta;
      mostrarErro(contatoMensagem, '');
    }

    feedbackContato.textContent = '';
    contatoNome.focus({ preventScroll: true });
  });
});

// ===== ENVIO =====
formContato.addEventListener('submit', (evento) => {
  evento.preventDefault();
  feedbackContato.textContent = '';

  const valido = validarCampos([
    { campo: contatoNome, mensagem: erroDeNome(contatoNome.value.trim()) },
    { campo: contatoEmail, mensagem: erroDeEmail(contatoEmail.value.trim()) },
    { campo: contatoMensagem, mensagem: contatoMensagem.value.trim() === '' ? 'Escreva sua mensagem.' : '' }
  ]);
  if (!valido) return;

  limparFormulario(formContato);
  feedbackContato.textContent = 'Mensagem validada com sucesso! Este é um site acadêmico, então nenhum e-mail é enviado.';
});
