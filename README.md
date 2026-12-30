# Marta Pereira da Costa — EPK

Página estática do press kit. Sem build: o Vercel serve os ficheiros tal como estão.

## Ficheiros

- `content.js` — todo o conteúdo (textos EN/PT, discos, vídeos, fotos, imprensa, formatos, contactos). É o único ficheiro a mexer para atualizar a página.
- `index.html`, `styles.css`, `app.js` — versão visual (28/12/2026): Poppins como no site oficial, nome em Gloock + Marcellus, fotografia de ponta a ponta.
- `assets/photos/` — versões web das fotos (`-lg` 2200 px, `-sm` 900 px). Os originais ficam na Drive; os botões de download apontam para lá.
- `assets/fonts/` — Poppins, Gloock e Marcellus (versão nova), todas com licença OFL, servidas pelo próprio site.

A página abre em português para quem tem o browser em português e em inglês para todos os outros.

## Atualizar conteúdo

Abrir `content.js`, alterar o texto e fazer commit. Cada campo tem `en` e `pt`.
Datas de concertos: acrescentar linhas em `live.dates`. Riders: acrescentar os PDF a `assets/` e os links em `tech.riderFiles`.

## Estado

Texto em inglês aprovado pela Marta a 30/12/2026 e indicação de rascunho retirada (`draft: false` em `content.js`).

A página está fora dos motores de busca. Para a abrir: retirar a linha `<meta name="robots">` em `index.html`, o cabeçalho `X-Robots-Tag` em `vercel.json` e o `robots.txt`.

## Fontes

Documento "EPK (template)_editavel.docx", pasta "Fotos MPC_EPK" e "PRESS QUOTES" (Drive), mais as respostas da Marta de 09/12, 28/12 e 30/12/2026.
