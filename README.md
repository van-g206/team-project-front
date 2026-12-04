# LYTOS — Laboratory of Yield, Technology, Operations & Systems

Site institucional fictício de um laboratório de pesquisa e desenvolvimento em **robótica, inteligência artificial e automação de alta performance**. Projeto em grupo da disciplina de **Front-End**.

[![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)](#roadmap)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](#tecnologias)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](#tecnologias)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](#tecnologias)

🔗 **[Ver site online](https://van-g206.github.io/team-project-front/)** · 🎨 **[Protótipo no Figma](https://www.figma.com/proto/6BGdLDPYBNgc6SP4Z2R1MJ/team-project-front?node-id=24-32&t=E9TgJJanpYyXoamk-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1)**

---

## Sumário

- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Seções do site](#seções-do-site)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como executar](#como-executar)
- [Responsividade e acessibilidade](#responsividade-e-acessibilidade)
- [Guia para contribuir](#guia-para-contribuir)
- [Roadmap](#roadmap)
- [Problemas conhecidos](#problemas-conhecidos)
- [Equipe](#equipe)

---

## Visão geral

O LYTOS é uma página institucional de página única (*single page*) que apresenta serviços e soluções de robótica avançada, com identidade visual tecnológica (tema escuro, tons de verde-água e fundo em grade). Além da página principal, o projeto inclui três páginas institucionais: Privacidade, Termos de Uso e Suporte.

> **Importante:** o projeto é **exclusivamente front-end** e tem fins acadêmicos. Não há backend, banco de dados ou autenticação real. Empresa, indicadores, telefone e demais dados institucionais são **fictícios**.

## Funcionalidades

- **Navegação fixa (sticky)** com links por âncora e rolagem suave.
- **Menu responsivo** com botão mobile e atributos de acessibilidade (`aria-expanded`, rótulo dinâmico).
- **Hero** com título de impacto, imagem de fundo com máscara em gradiente e chamadas para ação.
- **Indicadores** de destaque (disponibilidade, latência, projetos e países), com valores fixos e demonstrativos.
- **Carrossel de produtos** com 3 imagens e 3 vídeos:
  - navegação circular por setas e por rolagem horizontal (`scroll-snap`);
  - destaque automático do cartão central;
  - avanço automático a cada 3 s para imagens;
  - vídeos aguardam o fim da reprodução antes de avançar;
  - pausa ao interagir (mouse/toque) ou ao trocar de aba.
- **Serviços** em quatro cards (com ícones Font Awesome) e selos de certificação, garantia e suporte.
- **Sobre:** Quem Somos, Sobre a Empresa, Missão e Diferenciais.
- **Contato:** dados da empresa e formulário (nome, e-mail e mensagem). *Veja o status do formulário em [Problemas conhecidos](#problemas-conhecidos).*
- **Rodapé** com logo e links institucionais.
- **Páginas institucionais** (Privacidade, Termos de Uso e Suporte) com menu lateral "Nesta página".

## Seções do site

| Âncora | Conteúdo | Observação |
| --- | --- | --- |
| `#inicio` | Hero, chamadas para ação e indicadores | — |
| `#produtos` | Carrossel de imagens e vídeos | — |
| `#servicos` | Quatro áreas de serviço e selos | O link "Tecnologia" do menu ainda aponta para `#tecnologia`, que não existe |
| `#sobre` | Quem somos, empresa, missão e diferenciais | — |
| *(sem ID)* | Contato e formulário | Os links `#contato` (menu e botão "Entrar") ainda não têm destino |

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| **HTML5** | Estrutura semântica e elementos de mídia |
| **CSS3** | Variáveis CSS, Flexbox, Grid, gradientes, máscaras e media queries |
| **JavaScript (vanilla)** | Menu mobile e carrossel; sem frameworks |
| **Font Awesome 6.5.2** (CDN) | Ícones |
| **Google Fonts** | Inter e Space Grotesk |
| **Figma** | Prototipação (não é dependência de execução) |
| **Git / GitHub Pages** | Versionamento e hospedagem |

> Fontes e ícones vêm de CDNs externos; é necessário acesso à internet para a renderização completa. Não há `npm`, bundler ou etapa de build.

## Estrutura do projeto

```text
team-project-front/
├── index.html                # Página principal (integra todas as seções)
├── README.md
└── assets/
    ├── css/
    │   ├── style.css         # Reset, variáveis, fundo global, navegação e menu mobile
    │   ├── hero.css          # Hero, indicadores e carrossel
    │   ├── servicos.css      # Seção de serviços
    │   ├── sobre.css         # Seção Sobre e Contato (formulário)
    │   ├── footer.css        # Rodapé
    │   └── institucional.css # Páginas de Privacidade, Termos e Suporte
    ├── js/
    │   ├── main.js           # Menu mobile
    │   └── hero.js           # Carrossel
    ├── html/
    │   ├── privacidade.html
    │   ├── termos.html
    │   └── suporte.html
    └── img/
        ├── banner-robo.jpg   # Fundo do hero
        ├── carousel/         # 3 imagens e 3 vídeos do carrossel
        └── icons/            # Logos e ícones (PNG/SVG)
```

### Relação entre arquivos

| Arquivo | Depende de |
| --- | --- |
| `main.js` | Classes `.botao-menu`, `.links-navegacao` e `.aberto` (HTML + `style.css`) |
| `hero.js` | Classes do carrossel e `.foco` (HTML + `hero.css`); apesar do nome, controla o carrossel, não o hero |
| `hero.css` | Variáveis de cor de `style.css` e `banner-robo.jpg` (caminho relativo ao CSS) |
| `institucional.css` | Possui variáveis próprias (`--bg`, `--accent` etc.), com os mesmos valores da paleta principal |

### Paleta de cores

| Variável | Cor | Uso |
| --- | --- | --- |
| `--fundo` | `#041F2A` | Fundo principal |
| `--fundo-escuro` | `#04141C` | Áreas escuras |
| `--verde` | `#00C2A8` | Destaque principal |
| `--verde-claro` | `#00E5C8` | Destaque secundário |
| `--texto` | `#E6FFFB` | Texto principal |
| `--texto-suave` | `#A4BCBE` | Texto secundário |

## Como executar

Não há instalação nem build. Escolha uma opção:

**1. Abrir direto no navegador**

```bash
git clone https://github.com/van-g206/team-project-front.git
cd team-project-front
# abra o index.html no navegador
```

**2. Servidor local (recomendado, principalmente para os vídeos)**

```bash
python -m http.server 5500
# acesse http://localhost:5500
```

Ou use a extensão **Live Server** do VS Code.

## Responsividade e acessibilidade

**Breakpoints**

| Arquivo | Larguras (máx.) |
| --- | --- |
| `style.css` | 950px (menu mobile) e 420px (logo e botão "Entrar") |
| `hero.css` | 1050px, 800px e 480px |
| `servicos.css` | 950px e 480px |
| `sobre.css` | 850px, 800px e 480px |
| `footer.css` | 600px |
| `institucional.css` | 750px |

**Boas práticas aplicadas**

- `lang="pt-BR"` e `viewport` configurados.
- Navegação com `aria-label` e estados `aria-expanded`.
- Foco visível para teclado (`:focus-visible`).
- Imagem decorativa do hero com `aria-hidden`.
- `prefers-reduced-motion` tratado em CSS (`style.css` e `institucional.css`); o carrossel em JavaScript ainda não respeita essa preferência.

## Guia para contribuir

- Cada integrante trabalha em **branch individual** e abre **Pull Request** para a `main`.
- Cada seção tem seu próprio CSS; evite editar estilos de outra seção sem combinar com a equipe.
- Ao criar uma seção nova, defina um **`id`** e confira que os links do menu apontam para ele.
- Mudanças em classes do menu exigem ajuste conjunto em HTML, `style.css` e `main.js`; o mesmo vale para o carrossel (HTML, `hero.css` e `hero.js`).
- Use caminhos **relativos** para recursos (veja o item sobre as páginas institucionais em [Problemas conhecidos](#problemas-conhecidos)).

### Divisão de responsabilidades

| Integrante | Responsabilidades |
| --- | --- |
| Vanessa | Estrutura principal, fundo, header/nav, hero e carrossel, consistência visual |
| Lucas | Serviços, cards, descrições, botões e interações |
| Rebeca | Sobre, contato, formulário e validações |

## Roadmap

- [x] Cabeçalho, navegação e menu mobile
- [x] Hero e indicadores
- [x] Carrossel de imagens e vídeos
- [x] Seção de serviços
- [x] Seção Sobre
- [x] Rodapé e páginas de Privacidade, Termos e Suporte
- [ ] Corrigir âncoras do menu (`#tecnologia` e `#contato`)
- [ ] Implementar envio e validação do formulário de contato (JavaScript)
- [ ] Interface de login / conteúdo exclusivo (o botão "Entrar" hoje só leva ao contato)
- [ ] Padronizar textos e dados institucionais
- [ ] Otimizar o peso das imagens e dos vídeos
- [ ] Testes em diferentes navegadores e dispositivos

## Problemas conhecidos

**Navegação e estrutura**
- O link **Tecnologia** aponta para `#tecnologia`, que não existe (a seção de serviços usa `#servicos`).
- Os links **Contato** e **Entrar** apontam para `#contato`, mas a seção de contato não tem esse `id`.
- O HTML abre `<main>` sem fechá-lo e termina com um `</section>` sem abertura correspondente.
- O título da aba ainda é "Site de Robótica".

**Formulário de contato**
- Não há JavaScript de envio ou validação: os elementos de erro e feedback existem no HTML, mas não estão ligados a nenhum script, e enviar o formulário apenas recarrega a página.
- O atributo está escrito `novilidate` (o correto é `novalidate`), então ele não tem efeito.

**Páginas institucionais**
- Privacidade, Termos e Suporte carregam o CSS por caminho absoluto (`/assets/css/institucional.css`). Em um GitHub Pages de projeto (`.../team-project-front/`), esse caminho aponta para a raiz do domínio e o estilo pode não ser carregado. Prefira `../css/institucional.css`.

**Conteúdo**
- Número de países inconsistente: 28 nos indicadores e na missão, "mais de 10" no contato.
- O texto alterna entre "Lytos" e "a nossa empresa".
- Telefone e endereço são placeholders.

**Desempenho e mídia**
- Os vídeos pesam cerca de 20 MB, 37 MB e 65 MB, e `img1.jpg` tem cerca de 2,4 MB.
- Os vídeos não têm controles nativos; a reprodução depende do script e das regras de autoplay do navegador.
- Origem e licença das imagens, vídeos e logos devem ser confirmadas antes de qualquer uso fora do contexto acadêmico.

## Equipe

Projeto desenvolvido em grupo por alunos da faculdade:

| Nome | LinkedIn |
| --- | --- |
| Lucas Fares Corrêa Auad Pereira | [linkedin.com/in/lucas-fares-c](https://www.linkedin.com/in/lucas-fares-c/) |
| Vanessa Thamiris Machado de Oliveira | [linkedin.com/in/vanessa-thamiris-machado-de-oliveira](https://www.linkedin.com/in/vanessa-thamiris-machado-de-oliveira/) |
| Rebeca Midena de Matos | [linkedin.com/in/rebeca-midena](https://www.linkedin.com/in/rebeca-midena/) |

---

<sub>Trabalho acadêmico — a empresa e os dados apresentados são fictícios.</sub>
