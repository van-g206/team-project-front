// Anima a palavra "inteligente" do título: letra por letra, troca a fonte
// e a cor (sempre em tons do mesmo verde).
const palavraAnimada = document.querySelector('.inteligente');

const TOTAL_FONTES = 4;        // classes fonte-0 até fonte-3 no hero.css
const TOTAL_TONS = 5;          // classes tom-0 até tom-4 no hero.css
const TEMPO_POR_LETRA = 120;
const PAUSA_ENTRE_VOLTAS = 1500;

// Troca o texto por um <span> para cada letra.
// O leitor de tela continua lendo a palavra inteira, e não letra por letra.
function separarLetras(elemento) {
  const texto = elemento.textContent;

  const textoOculto = document.createElement('span');
  textoOculto.className = 'texto-oculto';
  textoOculto.textContent = texto;

  const grupo = document.createElement('span');
  grupo.setAttribute('aria-hidden', 'true');

  const letras = [...texto].map((letra) => {
    const span = document.createElement('span');
    span.className = 'letra';
    span.textContent = letra;
    return span;
  });

  grupo.append(...letras);
  elemento.replaceChildren(textoOculto, grupo);
  return letras;
}

function animarLetras(letras) {
  let indice = 0;
  let volta = 1;

  function trocarProximaLetra() {
    const fonte = volta % TOTAL_FONTES;
    const tom = (indice + volta) % TOTAL_TONS;
    letras[indice].className = `letra fonte-${fonte} tom-${tom}`;

    indice++;
    if (indice < letras.length) {
      setTimeout(trocarProximaLetra, TEMPO_POR_LETRA);
    } else {
      indice = 0;
      volta++;
      setTimeout(trocarProximaLetra, PAUSA_ENTRE_VOLTAS);
    }
  }

  setTimeout(trocarProximaLetra, PAUSA_ENTRE_VOLTAS);
}

// Quem pediu menos movimento no sistema vê o título parado.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  animarLetras(separarLetras(palavraAnimada));
}
