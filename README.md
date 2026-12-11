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
- [Cadastro e Admin](#cadastro-e-admin)
- [Critérios de avaliação](#critérios-de-avaliação)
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

O LYTOS é um site institucional que apresenta serviços e soluções de robótica avançada, com identidade visual tecnológica (tema escuro, tons de verde-água e fundo em grade). Além da página principal, o projeto tem páginas de **Cadastro** e **Admin**, que guardam os dados no Local Storage do navegador, uma página de **Login** e três páginas institucionais: Privacidade, Termos de Uso e Suporte.

> **Importante:** o projeto é **exclusivamente front-end** e tem fins acadêmicos. Não há backend, banco de dados ou autenticação real: o login é demonstrativo e a senha não é armazenada. Empresa, indicadores, telefone e demais dados institucionais são **fictícios**.

## Funcionalidades

- **Navegação fixa (sticky)** com links por âncora e rolagem suave.
- **Menu responsivo** com botão mobile e atributos de acessibilidade (`aria-expanded`, rótulo dinâmico).
- **Hero** com título de impacto, em que a palavra "inteligente" troca de fonte e de tom letra por letra, imagem de fundo com máscara em gradiente e chamadas para ação.
- **Indicadores** de destaque (disponibilidade, latência, projetos e países), com valores fixos e demonstrativos.
- **Carrossel de produtos** com 3 imagens e 3 vídeos:
  - navegação circular por setas, por clique nos cards do lado ou arrastando com o dedo;
  - destaque do card central, sempre com um card de cada lado;
  - capa em cada vídeo, exibida enquanto ele carrega ou se o navegador não conseguir tocá-lo;
  - avanço automático a cada 3 s para imagens;
  - vídeos aguardam o fim da reprodução antes de avançar;
  - pausa ao interagir (mouse/toque) ou ao trocar de aba.
- **Serviços** em quatro cards (com ícones Font Awesome) e selos de certificação, garantia e suporte. Ao passar o mouse, o card mostra **Nos contate**, que leva ao contato com uma mensagem pronta sobre o serviço.
- **Sobre:** Quem Somos, Sobre a Empresa, Missão e Diferenciais.
- **Contato:** dados da empresa e formulário (nome, e-mail e mensagem), com validação em JavaScript. O envio é simulado.
- **Cadastro:** formulário com cinco campos (nome completo, e-mail, telefone, senha e confirmação de senha), validação, botão **Limpar** e gravação no Local Storage. A senha é validada, mas não é gravada. Após o envio, leva à página de login.
- **Login** demonstrativo, aberto após o cadastro.
- **Admin:** inclui, lista, pesquisa e exclui usuários (veja [Cadastro e Admin](#cadastro-e-admin)).
- **Rodapé** com logo, links institucionais e **links para os currículos da equipe** (LinkedIn de cada integrante).
- **Páginas institucionais** (Privacidade, Termos de Uso e Suporte) com menu lateral "Nesta página".

## Cadastro e Admin

As duas páginas usam a mesma lista, guardada em uma **única chave** do Local Storage (`cadastros`), em formato JSON:

```json
[
  {
    "id": 1,
    "nome": "José da Silva",
    "email": "jose@exemplo.com",
    "telefone": "(43) 99999-0000",
    "dataEnvio": "10/12/2026, 17:50:27"
  }
]
```

Cadastros feitos pela página Admin têm apenas `id`, `nome`, `email` e `dataEnvio`.

| Funcionalidade | Onde | Função |
| --- | --- | --- |
| Incluir na lista e no Local Storage | Cadastro e Admin | `incluirCadastro()` em `armazenamento.js` |
| Excluir um item | Admin | `excluirItem()` em `admin.js` e `excluirCadastro()` em `armazenamento.js` |
| Excluir todos os itens | Admin | `excluirTodosCadastros()` em `armazenamento.js` |
| Pesquisar por nome ou e-mail, sem diferenciar maiúsculas e acentos | Admin | `pesquisarCadastros()` em `admin.js` |
| Limpar os campos e as mensagens de erro | Cadastro e Admin | `limparFormulario()` em `validacao.js` |

Tudo foi feito com as APIs **DOM** e **Web Storage**, sem bibliotecas JavaScript.

## Critérios de avaliação

Mapa entre os critérios do projeto da disciplina e onde cada um está implementado:

| Critério | Onde está |
| --- | --- |
| Página principal (HTML/CSS semânticos) | `index.html`, com `header`, `nav`, `main`, `section` e `footer` |
| Página de cadastro (HTML/CSS semânticos) | `assets/html/cadastro.html` (`main`, `section`, `form`, `fieldset`/`legend` e `label` em todos os campos) e `assets/css/cadastro.css` |
| Publicação no GitHub Pages | [Site online](https://van-g206.github.io/team-project-front/) |
| README documentado | Este arquivo: descrição, estrutura do projeto e integrantes |
| Currículo via link no rodapé da página principal | Seção "Currículos da equipe" no rodapé do `index.html` |
| Incluir dados em uma lista e no Local Storage, em **uma única chave** com JSON | `incluirCadastro()` em `armazenamento.js` (chave `cadastros`) |
| Excluir um item da lista e do Local Storage | `excluirItem()` em `admin.js` e `excluirCadastro()` em `armazenamento.js` |
| Excluir todos os itens da lista e do Local Storage | `excluirTodosCadastros()` em `armazenamento.js`, acionada pelo botão "Excluir todos" do Admin |
| Pesquisar um campo do formulário | `pesquisarCadastros()` em `admin.js` (por nome ou e-mail) |
| Limpar os campos do formulário | `limparFormulario()` em `validacao.js`, usada pelos botões "Limpar" do Cadastro e do Admin |

**Como testar:** abra `assets/html/cadastro.html`, preencha os cinco campos e envie; depois abra `assets/html/admin.html` para ver a lista, pesquisar, excluir um item ou excluir todos. Os dados ficam na chave `cadastros` (DevTools → Application → Local Storage).

## Seções do site

| Âncora | Conteúdo | Observação |
| --- | --- | --- |
| `#inicio` | Hero, chamadas para ação e indicadores | — |
| `#produtos` | Carrossel de imagens e vídeos | — |
| `#servicos` | Quatro áreas de serviço e selos | É o destino do link "Tecnologia" do menu |
| `#sobre` | Quem somos, empresa, missão e diferenciais | — |
| `#contato` | Contato e formulário | — |

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| **HTML5** | Estrutura semântica e elementos de mídia |
| **CSS3** | Variáveis CSS, Flexbox, Grid, gradientes, máscaras e media queries |
| **JavaScript (vanilla)** | Menu mobile, carrossel, animação do título, contato, cadastro e admin; sem frameworks |
| **Web Storage (Local Storage)** | Armazenamento dos cadastros em JSON |
| **Font Awesome 6.5.2** (CDN) | Ícones |
| **Google Fonts** | Inter e Space Grotesk; Orbitron, Playfair Display e Space Mono na animação do título |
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
    │   ├── footer.css        # Rodapé e currículos
    │   ├── cadastro.css      # Cartão, campos e botões de Cadastro, Login e Admin
    │   ├── admin.css         # Pesquisa e lista da página Admin
    │   └── institucional.css # Páginas de Privacidade, Termos e Suporte
    ├── js/
    │   ├── main.js           # Menu mobile
    │   ├── hero.js           # Carrossel
    │   ├── titulo.js         # Animação da palavra "inteligente"
    │   ├── contato.js        # Mensagem pronta e validação do contato
    │   ├── armazenamento.js  # Leitura e gravação dos cadastros no Local Storage
    │   ├── validacao.js      # Validação e limpeza dos formulários
    │   ├── cadastro.js       # Página de cadastro
    │   └── admin.js          # Página admin: incluir, listar, pesquisar e excluir
    ├── html/
    │   ├── cadastro.html
    │   ├── login.html
    │   ├── admin.html
    │   ├── privacidade.html
    │   ├── termos.html
    │   └── suporte.html
    └── img/
        ├── banner-robo.jpg   # Fundo do hero
        ├── carousel/         # 3 imagens, 3 vídeos e as capas dos vídeos
        └── icons/            # Logos e ícones (PNG/SVG)
```

### Relação entre arquivos

| Arquivo | Depende de |
| --- | --- |
| `main.js` | Classes `.botao-menu`, `.links-navegacao` e `.aberto` (HTML + `style.css`) |
| `hero.js` | Classes do carrossel, `.foco`, `.anterior` e `.proximo` (HTML + `hero.css`); apesar do nome, controla o carrossel, não o hero |
| `cadastro.js` e `admin.js` | `armazenamento.js` e `validacao.js`, carregados antes deles |
| `contato.js` | `validacao.js` e as classes `.servico-card` e `.servico-contato` |
| `titulo.js` | Classe `.inteligente` (HTML) e as classes `.fonte-*` e `.tom-*` (`hero.css`) |
| `admin.html` | `cadastro.css` (base dos formulários) e `admin.css` |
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

**Páginas de Cadastro e Admin**

| Página | Caminho |
| --- | --- |
| Cadastro | `assets/html/cadastro.html` |
| Login | `assets/html/login.html` |
| Admin | `assets/html/admin.html` |

Também estão no menu e no rodapé da página principal.

## Responsividade e acessibilidade

**Breakpoints**

| Arquivo | Larguras (máx.) |
| --- | --- |
| `style.css` | 950px (menu mobile) e 420px (logo e botão "Entrar") |
| `hero.css` | 1050px, 800px e 480px |
| `servicos.css` | 950px e 480px |
| `sobre.css` | 850px, 800px e 480px |
| `footer.css` | 600px |
| `cadastro.css` | 600px |
| `admin.css` | 750px |
| `institucional.css` | 750px |

**Boas práticas aplicadas**

- `lang="pt-BR"` e `viewport` configurados.
- Navegação com `aria-label` e estados `aria-expanded`.
- Foco visível para teclado (`:focus-visible`).
- Imagem decorativa do hero com `aria-hidden`.
- `prefers-reduced-motion` tratado em CSS (`style.css` e `institucional.css`) na animação do título e no carrossel, que deixa de avançar sozinho.

## Guia para contribuir

- Cada integrante trabalha em **branch individual** e abre **Pull Request** para a `main`.
- Cada seção tem seu próprio CSS; evite editar estilos de outra seção sem combinar com a equipe.
- Ao criar uma seção nova, defina um **`id`** e confira que os links do menu apontam para ele.
- Mudanças em classes do menu exigem ajuste conjunto em HTML, `style.css` e `main.js`; o mesmo vale para o carrossel (HTML, `hero.css` e `hero.js`).
- Use caminhos **relativos** para recursos.

### Divisão de responsabilidades

| Integrante | Responsabilidades |
| --- | --- |
| Vanessa | Estrutura principal, fundo, header/nav, hero e carrossel, consistência visual, página de cadastro e currículos no rodapé |
| Lucas | Serviços, cards, descrições, botões e interações, página admin e README |
| Rebeca | Sobre, contato, formulário e validações |

## Roadmap

- [x] Cabeçalho, navegação e menu mobile
- [x] Hero e indicadores
- [x] Carrossel de imagens e vídeos
- [x] Seção de serviços
- [x] Seção Sobre
- [x] Rodapé e páginas de Privacidade, Termos e Suporte
- [x] Páginas de Cadastro e Login
- [x] Página Admin com inclusão, listagem, pesquisa e exclusão
- [x] Currículos da equipe no rodapé
- [x] Validação do formulário de contato e mensagem pronta a partir dos serviços
- [x] Animação do título
- [x] Otimizar o peso das imagens e dos vídeos (os vídeos ainda somam cerca de 22 MB; veja [Problemas conhecidos](#problemas-conhecidos))
- [x] Revisão final conforme os critérios da disciplina (cadastro com cinco campos, admin, Local Storage, pesquisa e currículos)
- [x] Testes em diferentes navegadores e dispositivos

## Problemas conhecidos

- Os cadastros ficam somente no navegador em que foram feitos; limpar os dados do navegador apaga a lista.
- O login é demonstrativo: nenhum dado é conferido.
- O formulário de contato valida os campos, mas não envia e-mail, porque não há backend.
- Telefone e endereço da empresa são fictícios.
- Os três vídeos do carrossel somam cerca de 22 MB, o que pode deixar o primeiro carregamento lento em conexões fracas.
- Os vídeos não têm controles nativos; a reprodução depende do script e das regras de autoplay do navegador.
- `img2.jpg` é de domínio público: [Chemical Genomics Robot](https://commons.wikimedia.org/wiki/File:Chemical_Genomics_Robot.jpg), de Maggie Bartlett (National Human Genome Research Institute). Origem e licença das demais imagens, vídeos e logos devem ser confirmadas antes de qualquer uso fora do contexto acadêmico.

## Equipe

Projeto desenvolvido em grupo por alunos da faculdade:

| Nome | LinkedIn |
| --- | --- |
| Lucas Fares Corrêa Auad Pereira | [linkedin.com/in/lucas-fares-c](https://www.linkedin.com/in/lucas-fares-c/) |
| Vanessa Thamiris Machado de Oliveira | [linkedin.com/in/vanessa-thamiris-machado-de-oliveira](https://www.linkedin.com/in/vanessa-thamiris-machado-de-oliveira/) |
| Rebeca Midena de Matos | [linkedin.com/in/rebeca-midena](https://www.linkedin.com/in/rebeca-midena/) |

---

<sub>Trabalho acadêmico — a empresa e os dados apresentados são fictícios.</sub>
