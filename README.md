# Portal Cultura do AM: protótipo da página inicial

Protótipo visual em HTML, CSS e JavaScript, sem dependências nem etapa de build. A referência é a página inicial de [cultura.am.gov.br](https://cultura.am.gov.br/).

## Como abrir

Abra `index.html` no navegador. O vídeo de fundo do hero só toca por HTTP; para vê-lo, sirva a pasta:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Estrutura

```
index.html
assets/
├── css/
│   ├── main.css          importa todos os estilos
│   ├── base/             tokens (cores, medidas, camadas), fontes e estilos gerais
│   └── components/       um arquivo por componente
├── js/
│   ├── main.js           inicializa os componentes
│   └── components/       um arquivo por comportamento
├── fonts/                Futura PT
└── img/                  logos, hero, destaques, noticias, texturas, icons
```

## Conversão para Blade

Cada bloco do `index.html` começa com o comentário `Componente: Nome`.

| Bloco | Componente sugerido | CSS | JS | Dados que virão do Laravel |
|---|---|---|---|---|
| Icons | `<x-icon name="">` | `base.css` | | |
| Sidebar | `<x-sidebar>` | `sidebar.css` | `submenus.js` | categorias e submenus |
| Header | `<x-site-header>` | `site-header.css`, `mobile-menu.css` | `header.js`, `mobile-menu.js`, `submenus.js` | itens de menu |
| Social Links | `<x-social-links>` | `side-dock.css` | | redes |
| Language Selector | `<x-language-selector>` | `side-dock.css` | | idiomas |
| Hero | `<x-hero>` | `hero.css` | `hero-video.js` | imagem e id do vídeo |
| Highlights | `<x-highlights>` | `highlights.css` | `carousel.js` | banners (imagem, link, texto alternativo) |
| News | `<x-news-card>` | `news.css` | | título, imagem, link |
| Radio Player | `<x-radio-player>` | `radio-player.css` | | endereço do player |
| Service Band | `<x-service-band>` | `service-band.css` | | links |
| Quick Links | `<x-quick-links>` | `quick-links.css` | | links e ícones |
| Contact Band | `<x-contact-band>` | `contact-band.css` | | canais |
| Footer | `<x-site-footer>` | `site-footer.css` | | mapa do site e contatos |
| Cookie Notice | `<x-cookie-notice>` | `cookie-notice.css` | `cookie-notice.js` | |

- Os scripts encontram os elementos por atributos `data-*`; as classes servem só ao estilo.
- A grade de notícias alterna 2 e 3 cards por linha a cada 5 itens, então aceita qualquer quantidade em um `@foreach`.
- Os scripts são clássicos, e não módulos ES, para funcionar também ao abrir o arquivo direto. Com Vite, podem virar `import`.

## Pontos de quebra

- Até 1366px: a pesquisa some do cabeçalho.
- Até 1024px: o menu lateral dá lugar ao menu de três linhas.
- Até 767px: uma coluna; o seletor de idiomas não aparece.

## Pendências antes de publicar

- **Futura PT** é uma fonte comercial. Confirme se a licença da SEC cobre o novo portal.
- Os links e a pesquisa ainda apontam para o portal atual.
- As notícias e os banners são uma cópia estática de 21/12/2026.
- O vídeo (YouTube), o player da rádio e a tradução (Google) são serviços externos.
- Falta o favicon.
