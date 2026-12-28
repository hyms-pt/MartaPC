# Marta Pereira da Costa — EPK

Página estática do press kit. Sem build: o Vercel serve os ficheiros tal como estão.

## Ficheiros

- `content.js` — todo o conteúdo (textos EN/PT, discos, vídeos, fotos, imprensa, formatos, contactos). É o único ficheiro a mexer para atualizar a página.
- `index.html`, `styles.css`, `app.js` — versão visual (28/12/2026): Poppins como no site oficial, nome em Gloock + Marcellus, fotografia de ponta a ponta.
- `v1/` — a versão anterior (9/12/2026), guardada só para comparar. Pode apagar-se quando a nova for aprovada; nesse caso tirar também o link "Versão anterior" (aparece só com `draft: true`).
- `assets/photos/` — versões web das fotos (`-lg` 2200 px, `-sm` 900 px). Os originais ficam na Drive; os botões de download apontam para lá.
- `assets/fonts/` — Poppins, Gloock e Marcellus (versão nova) e Archivo (v1), todas com licença OFL, servidas pelo próprio site.

A página abre em português para quem tem o browser em português e em inglês para todos os outros.

## Atualizar conteúdo

Abrir `content.js`, alterar o texto e fazer commit. Cada campo tem `en` e `pt`.
Datas de concertos: acrescentar linhas em `live.dates`. Riders: acrescentar os PDF a `assets/` e os links em `tech.riderFiles`.

## Antes de lançar

1. `draft: false` em `content.js` (tira do rodapé "Rascunho para aprovação" e o link "Versão anterior").
2. Retirar o `noindex`: a linha `<meta name="robots">` em `index.html`, o cabeçalho `X-Robots-Tag` em `vercel.json` e o `robots.txt`.
3. Confirmar créditos e autorização de todas as fotos.
4. Aprovação escrita da Marta ao texto em inglês.

## Fontes

Documento "EPK (template)_editavel.docx", pasta "Fotos MPC_EPK" e "PRESS QUOTES" (Drive), mais as respostas da Marta de 09/12 e 28/12/2026.
