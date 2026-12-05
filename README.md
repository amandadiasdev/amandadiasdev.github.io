<!-- Explica o que é o portfólio, onde fica cada parte e como rodar e publicar. -->

# amandadiasdev.github.io

Portfólio pessoal de página única, publicado com GitHub Pages. Segue o design system "Amanda Dias Portfolio" (marca-texto como motivo, Bricolage Grotesque nos títulos, Atkinson Hyperlegible no texto, temas claro e escuro).

## Estrutura

| Arquivo            | Responsabilidade                                                              |
| ------------------ | ----------------------------------------------------------------------------- |
| `index.html`       | Conteúdo da página: apresentação, projetos, pesquisa, sobre e contato         |
| `css/style.css`    | Tokens de cor e tipografia, componentes do design system e layout             |
| `js/main.js`       | Filtro por área, cores dos cartões, tema claro e escuro, animações de rolagem |
| `assets/photo.jpg` | Foto da seção "About"                                                         |
| `.nojekyll`        | Diz ao GitHub Pages para publicar os arquivos como estão                      |

## Rodar localmente

```bash
python3 -m http.server 8765
```

Depois acesse `http://localhost:8765`.

## Editar projetos

Cada projeto é um `<article class="card reveal">` em `index.html`. As três cores dos cartões se alternam sozinhas, pelo `js/main.js`. O atributo `data-area` liga o cartão ao filtro (`security`, `ai`, `tools`, `algo` ou `product`). Repositórios privados levam o chip `Private repository` e nenhum link.

## Publicar

Envie as mudanças para a branch `main`. O GitHub Pages publica a pasta raiz em poucos minutos.
