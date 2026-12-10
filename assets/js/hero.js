const carrossel = document.querySelector('.carrossel');
const cartoes = [...carrossel.querySelectorAll('.carrossel-cartao')];
const videos = [...carrossel.querySelectorAll('video')];

const TEMPO_POR_IMAGEM = 3000;
const DISTANCIA_DO_ARRASTE = 40;

const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let indiceAtual = 0;
let temporizadorTroca = null;
let usuarioEmCima = false;
let inicioDoToque = 0;

function distanciaDoCentro(indice) {
  const total = cartoes.length;
  const distancia = (indice - indiceAtual + total) % total;
  return distancia > total / 2 ? distancia - total : distancia;
}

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

function agendarTroca() {
  pararTroca();
  if (usuarioEmCima || menosMovimento || document.hidden) return;

  const video = cartoes[indiceAtual].querySelector('video');
  if (video && !video.paused && !video.ended) return;

  temporizadorTroca = setTimeout(() => irParaCartao(indiceAtual + 1), TEMPO_POR_IMAGEM);
}

function atualizarVideos() {
  videos.forEach((video) => {
    if (video.closest('.carrossel-cartao') !== cartoes[indiceAtual]) video.pause();
  });

  const video = cartoes[indiceAtual].querySelector('video');
  if (video) {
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

carrossel.querySelector('.carrossel-botao-direita').addEventListener('click', () => irParaCartao(indiceAtual + 1));
carrossel.querySelector('.carrossel-botao-esquerda').addEventListener('click', () => irParaCartao(indiceAtual - 1));

cartoes.forEach((cartao, indice) => {
  cartao.addEventListener('click', () => {
    if (indice !== indiceAtual) irParaCartao(indice);
  });
});

videos.forEach((video) => {
  video.addEventListener('ended', () => {
    if (!usuarioEmCima && !menosMovimento) irParaCartao(indiceAtual + 1);
  });
});

carrossel.addEventListener('mouseenter', () => {
  usuarioEmCima = true;
  pararTroca();
});

carrossel.addEventListener('mouseleave', () => {
  usuarioEmCima = false;
  agendarTroca();
});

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

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pararTroca();
    videos.forEach((video) => video.pause());
  } else {
    irParaCartao(indiceAtual);
  }
});

irParaCartao(0);