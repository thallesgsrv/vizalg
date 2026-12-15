# vizalg

Visualizações de algoritmos, site complementar da [Big-O-Library](https://thallesgsrv.github.io/Big-O-Library/). O visual (paleta, fontes e tema claro/escuro) segue o da Big-O-Library.

HTML, CSS e JavaScript puros. Abra o `index.html` no navegador.

## Estrutura

    index.html              lista de algoritmos
    assets/css/base.css     visual de todas as páginas
    assets/js/tema.js       alternância claro/escuro (mesma chave "color-theme" da Big-O-Library)
    assets/fonts/           IBM Plex Mono e Fraunces
    assets/js/player.js     anterior, reproduzir, próximo, fim e velocidade
    algoritmos/<nome>/      uma pasta por algoritmo (index.html, lógica, desenho e controles)

## Adicionar um algoritmo

1. Copie `algoritmos/arvore-b` para `algoritmos/<nome>`.
2. Na lógica, gere uma lista de quadros `{msg, ...}` e escreva `render(quadro, ms)`.
3. Chame `Vizalg.player(render).load(quadros)`, mantendo os ids dos controles do player no HTML.
4. Adicione o link no `index.html` da raiz.

## GitHub Pages

Settings > Pages > Deploy from a branch > `main` / `(root)`.
