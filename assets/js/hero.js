// Carrossel circular de produtos: o card do centro fica em destaque,
// com um card de cada lado. Depois do último vem o primeiro.
const carrossel = document.querySelector('.carrossel');
const cartoes = [...carrossel.querySelectorAll('.carrossel-cartao')];
const videos = [...carrossel.querySelectorAll('video')];

const TEMPO_POR_IMAGEM = 3000;
const DISTANCIA_DO_ARRASTE = 40; // em pixels, para o dedo trocar de card

const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let indiceAtual = 0;
let temporizadorTroca = null;
let usuarioEmCima = false; // mouse em cima ou dedo tocando
let inicioDoToque = 0;

// Distância de um card até o centro, pelo caminho mais curto do círculo.
// Ex.: com 6 cards, o último está a -1 do primeiro.
function distanciaDoCentro(indice) {
  const total = cartoes.length;
  const distancia = (indice - indiceAtual + total) % total;
  return distancia > total / 2 ? distancia - total : distancia;
}

// As classes definem a posição de cada card (ver hero.css).
function posicionarCartoes() {
  cartoes.forEach((cartao, indice) => {
    const distancia = distanciaDoCentro(indice);
    cartao.classList.toggle('foco', distancia === 0);
    cartao.classList.toggle('anterior', distancia === -1);
    cartao.classList.toggle('proximo', distancia === 1);
  });
}

function pararTroca() {
  clearTimeout(temporizadorTroca);
}

// Agenda a ida para o próximo card.
function agendarTroca() {
  pararTroca();
  if (usuarioEmCima || menosMovimento || document.hidden) return;

  // Durante um vídeo, quem chama o próximo card é o evento "ended".
  const video = cartoes[indiceAtual].querySelector('video');
  if (video && !video.paused && !video.ended) return;

  temporizadorTroca = setTimeout(() => irParaCartao(indiceAtual + 1), TEMPO_POR_IMAGEM);
}

// Toca o vídeo do centro e pausa os outros.
// Se o navegador não conseguir tocar, a capa continua na tela e o carrossel segue.
function atualizarVideos() {
  videos.forEach((video) => {
    if (video.closest('.carrossel-cartao') !== cartoes[indiceAtual]) video.pause();
  });

  const video = cartoes[indiceAtual].querySelector('video');
  if (video && !menosMovimento) {
    video.currentTime = 0;
    video.play().catch(agendarTroca);
  }
}

function irParaCartao(indice) {
  indiceAtual = (indice + cartoes.length) % cartoes.length;
  posicionarCartoes();
  atualizarVideos();
  agendarTroca();
}

// ===== BOTÕES E CLIQUE NOS CARDS DO LADO =====
carrossel.querySelector('.carrossel-botao-direita').addEventListener('click', () => irParaCartao(indiceAtual + 1));
carrossel.querySelector('.carrossel-botao-esquerda').addEventListener('click', () => irParaCartao(indiceAtual - 1));

cartoes.forEach((cartao, indice) => {
  cartao.addEventListener('click', () => {
    if (indice !== indiceAtual) irParaCartao(indice);
  });
});

// ===== FIM DO VÍDEO =====
videos.forEach((video) => {
  video.addEventListener('ended', () => {
    if (!usuarioEmCima) irParaCartao(indiceAtual + 1);
  });
});

// ===== PAUSA QUANDO O USUÁRIO INTERAGE =====
carrossel.addEventListener('mouseenter', () => {
  usuarioEmCima = true;
  pararTroca();
});

carrossel.addEventListener('mouseleave', () => {
  usuarioEmCima = false;
  agendarTroca();
});

// ===== ARRASTAR COM O DEDO =====
carrossel.addEventListener('touchstart', (evento) => {
  usuarioEmCima = true;
  inicioDoToque = evento.touches[0].clientX;
  pararTroca();
}, { passive: true });

carrossel.addEventListener('touchend', (evento) => {
  const arraste = evento.changedTouches[0].clientX - inicioDoToque;
  usuarioEmCima = false;

  if (Math.abs(arraste) < DISTANCIA_DO_ARRASTE) {
    agendarTroca();
  } else {
    irParaCartao(indiceAtual + (arraste < 0 ? 1 : -1));
  }
});

carrossel.addEventListener('touchcancel', () => {
  usuarioEmCima = false;
  agendarTroca();
});

// ===== PAUSA AO TROCAR DE ABA =====
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pararTroca();
    videos.forEach((video) => video.pause());
  } else {
    irParaCartao(indiceAtual);
  }
});

irParaCartao(0);
