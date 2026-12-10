// Página admin: inclui, lista, pesquisa e exclui cadastros do Local Storage.
const formAdmin = document.getElementById('form-admin');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');

const textoPesquisa = document.getElementById('texto-pesquisa');
const listaCadastros = document.getElementById('lista-cadastros');
const botaoExcluirTodos = document.getElementById('botao-excluir-todos');

// Deixa o texto em minúsculas e sem acentos: "José" e "jose" ficam iguais.
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

// Devolve somente os cadastros em que o nome ou o e-mail contém o texto pesquisado.
function pesquisarCadastros(cadastros) {
  const termo = normalizar(textoPesquisa.value);
  return cadastros.filter((cadastro) =>
    normalizar(cadastro.nome).includes(termo) || normalizar(cadastro.email).includes(termo)
  );
}

// Monta o <li> de um cadastro. O textContent impede que um nome com tags HTML seja executado.
function criarItem(cadastro) {
  const item = document.createElement('li');
  item.className = 'cadastro-item';

  const data = document.createElement('span');
  data.className = 'cadastro-data';
  data.textContent = cadastro.dataEnvio;

  const nome = document.createElement('strong');
  nome.className = 'cadastro-nome';
  nome.textContent = cadastro.nome;

  const email = document.createElement('span');
  email.className = 'cadastro-email';
  email.textContent = cadastro.email;

  const botaoExcluir = document.createElement('button');
  botaoExcluir.type = 'button';
  botaoExcluir.className = 'botao-excluir';
  botaoExcluir.textContent = 'Excluir';
  botaoExcluir.setAttribute('aria-label', `Excluir ${cadastro.nome}`);
  botaoExcluir.addEventListener('click', () => excluirItem(cadastro));

  item.append(data, nome, email, botaoExcluir);
  return item;
}

// Lê o Local Storage e redesenha a lista, respeitando a pesquisa atual.
function renderizarLista() {
  const encontrados = pesquisarCadastros(lerCadastros());
  listaCadastros.replaceChildren(...encontrados.map(criarItem));
}

// ===== INCLUIR =====
formAdmin.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  const valido = validarCampos([
    { campo: campoNome, mensagem: erroDeNome(nome) },
    { campo: campoEmail, mensagem: erroDeEmail(email) }
  ]);
  if (!valido) return;

  incluirCadastro({ nome, email });
  limparFormulario(formAdmin);
  textoPesquisa.value = ''; // garante que o novo item apareça na lista
  renderizarLista();
  campoNome.focus();
});

// ===== LIMPAR CAMPOS =====
document.getElementById('botao-limpar').addEventListener('click', () => {
  limparFormulario(formAdmin);
  campoNome.focus();
});

// ===== EXCLUIR UM ITEM =====
function excluirItem(cadastro) {
  if (!confirm(`Excluir o cadastro de ${cadastro.nome}?`)) return;

  excluirCadastro(cadastro.id);
  renderizarLista();
}

// ===== EXCLUIR TODOS =====
botaoExcluirTodos.addEventListener('click', () => {
  if (!confirm('Excluir todos os cadastros? Essa ação não pode ser desfeita.')) return;

  excluirTodosCadastros();
  textoPesquisa.value = '';
  renderizarLista();
});

// ===== PESQUISAR =====
textoPesquisa.addEventListener('input', renderizarLista);

document.getElementById('botao-mostrar-todos').addEventListener('click', () => {
  textoPesquisa.value = '';
  renderizarLista();
  textoPesquisa.focus();
});

renderizarLista();
