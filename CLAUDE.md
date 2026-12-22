# Site da Automatech (landing.automatech.sbs)

## O que é este repositório
Só a cópia publicada do site. O EasyPanel monta a imagem pelo `Dockerfile` (nginx) a partir deste repositório.

O site é feito e editado em `~/projetos/automatech-site-cinematografico/site`. Para atualizar, copie de lá só os arquivos que a página usa (`index.html`, `estilo.css`, `nova.css`, `nova.js`, `site.js`, `app.js`, `config.js`, `assets/logo-robo.png` e `video/`), sem `antiga.html` e sem `assets/frames/`.

A landing antiga (fundo `#0C1117`, fonte Inter) foi substituída em 21/12/2026 e está guardada na tag `landing-antiga`.

## Regras
- A identidade visual é a da skill `automatech-identidade-visual`.
- Não alterar preços (implantação R$ 450, mensalidade R$ 289) sem aprovação.
- Não alterar o número de WhatsApp sem aprovação.
- Push só com pedido do Thomaz.
- **Nunca remover `googleb5b4e4bbbf9dd32f.html`** da raiz (ao lado do `index.html`): é a verificação do site no Google Search Console. Sem ele, o Google perde a confirmação de propriedade. Não mudar o nome nem o conteúdo.
