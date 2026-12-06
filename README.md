# Marta Pereira da Costa — EPK

Página estática do press kit. Sem build: o Vercel serve os ficheiros tal como estão.

## Ficheiros

- `content.js` — todo o conteúdo (textos EN/PT, vídeos, fotos, imprensa, formatos, contactos, notas de revisão). É o único ficheiro a mexer para atualizar a página.
- `index.html`, `styles.css`, `app.js` — estrutura, aspeto e comportamento.
- `assets/photos/` — versões web das fotos da pasta Drive "Fotos MPC_EPK" (`-lg` 2200 px, `-sm` 900 px). Os originais ficam na Drive; os botões de download apontam para lá.
- `assets/fonts/` — tipo de letra Archivo (licença OFL), servido pelo próprio site.

## Atualizar conteúdo

Abrir `content.js`, alterar o texto e fazer commit. Cada campo tem `en` e `pt`.
Datas de concertos: acrescentar linhas em `live.dates`. Riders: acrescentar os PDF a `assets/` e os links em `tech.riderFiles`.

## Antes de lançar

1. `review: false` em `content.js` (esconde as notas de revisão e o botão).
2. Retirar o `noindex`: a linha `<meta name="robots">` em `index.html`, o cabeçalho `X-Robots-Tag` em `vercel.json` e o `robots.txt`.
3. Confirmar créditos e autorização de todas as fotos.
4. Aprovação escrita da Marta ao texto em inglês.

## Fontes

Documento "EPK (template)_editavel.docx" e pasta "Fotos MPC_EPK" (Drive), lidos a 06/12/2026.
