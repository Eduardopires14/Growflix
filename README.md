# Growflix

Projeto acadêmico que reproduz uma interface de streaming inspirada na referência visual da Growdev. O site reúne conteúdos em vídeo em um catálogo dividido por categorias.

## Sobre o projeto

O Growflix foi desenvolvido durante o primeiro bloco da formação **Desenvolvimento Web Fullstack Assistido com IA** da Growdev. O objetivo foi praticar os conhecimentos da formação construindo uma página inicial e um catálogo de vídeos responsivo, usando HTML, CSS, JavaScript puro e Bootstrap. A interface foi orientada pela referência visual disponibilizada pela Growdev.

## Funcionalidades

- Página inicial responsiva com apresentação do projeto.
- Seções de benefícios.
- Perguntas frequentes com accordion do Bootstrap.
- Navegação entre a página inicial e o catálogo.
- Catálogo de vídeos gerado dinamicamente.
- Organização do catálogo por categorias.
- Cards com interações adaptadas para mouse, teclado e toque.
- Reprodução dos vídeos em um modal reutilizável.
- Layout responsivo para diferentes larguras de tela.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- Bootstrap 5.3.8, incluído localmente
- Git

## Organização do catálogo

Os 25 vídeos estão reunidos em um único array de objetos JavaScript. Cada objeto utiliza as propriedades `img`, `title`, `link` e `category`.

A distribuição é:

- **Growcast:** 10 vídeos
- **Webinar em Flutter:** 5 vídeos
- **Jornada UX/UI:** 5 vídeos
- **Diversos:** 5 vídeos

O JavaScript filtra os objetos pela categoria e cria os cards usando manipulação do DOM. Assim, os vídeos não precisam ser escritos individualmente como cards no HTML.

## Estrutura do projeto

Estrutura simplificada do projeto:

```text
Growflix/
├── .gitignore
├── AGENTS.md
├── README.md
├── index.html
├── home.html
├── assets/
│   ├── images/
│   └── libs/
│       └── bootstrap-5.3.8/
│           ├── bootstrap.min.css
│           └── bootstrap.bundle.min.js
├── css/
│   └── meuCss.css
├── js/
│   └── meuJS.js
└── docs/
    ├── requisitos.pdf
    ├── youtube-assets.md
    └── referencias/
        ├── catalogo-videos.txt
        ├── index-01.png
        ├── home-01.png
        └── ... (demais capturas de referência)
```

## Como executar

O projeto é estático: não é necessário instalar dependências com npm nem executar um processo de build.

1. Abra a pasta do projeto no VS Code.
2. Instale a extensão Live Server, caso ainda não esteja instalada.
3. Abra `index.html` utilizando a opção **Open with Live Server**.
4. Use o botão da página inicial para acessar o catálogo.

Também é possível abrir `home.html` diretamente pelo servidor local.

## Conceitos aplicados

- HTML semântico.
- CSS responsivo.
- Flexbox e Grid.
- Breakpoints e componentes Bootstrap.
- Arrays e objetos JavaScript.
- Funções e manipulação do DOM.
- Eventos de mouse, teclado e toque.
- Versionamento do projeto com Git.
- Desenvolvimento assistido por inteligência artificial.

## Desenvolvimento assistido por IA

A inteligência artificial foi utilizada como ferramenta de apoio ao planejamento, implementação, revisão e validação do projeto, sob supervisão do responsável pelo desenvolvimento.

## Limitações

O carregamento das thumbnails e a reprodução dos vídeos dependem de conexão com a internet e da disponibilidade dos recursos externos do YouTube. Vídeos indisponíveis ou com incorporação bloqueada podem não reproduzir.

## Créditos

A Growdev forneceu a proposta acadêmica e a referência visual utilizada durante o desenvolvimento: [https://growflix.vercel.app/](https://growflix.vercel.app/).

Marcas, imagens e conteúdos de terceiros pertencem aos respectivos titulares.
