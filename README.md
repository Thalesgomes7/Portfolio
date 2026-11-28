# Portfólio React + Vite + Tailwind

## Rodar
```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a pasta dist/
```

## Personalizar
- `src/data.js`: nome, textos, redes sociais, formação e projetos.
- `src/skills.js`: teclas do teclado 3D (sigla, nome, cor, frase).
- `src/index.css`: cores (variáveis em `:root`) e estilos.
- `src/components/Contact.jsx`: ligue o formulário a Supabase, Formspree ou EmailJS.

## Publicar
Envie para o GitHub e importe o repositório na Vercel ou na Netlify (build: `npm run build`, saída: `dist`).

## Crachá interativo
O canvas do crachá é uma camada fixa em tela cheia (`src/components/Lanyard.jsx`). Os cliques passam através dele; só o crachá é "agarrável".
Arraste-o para qualquer lugar da página: ao soltar, a fita o puxa de volta e ele balança. Ajuste `SEG` e `N` para uma fita mais curta ou longa.

## Projetos do portfólio
Os projetos ficam em `src/data.js` (`PROJECTS`). Cada um usa uma capa e um vídeo de `public/projects/`.
Para adicionar um projeto: coloque `nome.jpg` e `nome.mp4` nessa pasta e inclua um objeto no array (título, descrição, `features`, `poster`, `video` e `href` se houver link online).
Dica para o vídeo: `ffmpeg -i entrada.mp4 -vf "scale=1280:-2,fps=30" -an -c:v libx264 -crf 29 -movflags +faststart saida.mp4`.

## Certificados
Ficam em `src/data.js` (`CERTIFICATES`), do mais recente para o mais antigo. Cada um usa duas imagens em `public/certificates/`: a completa (`nome.jpg`) e a miniatura (`nome-thumb.jpg`, 640 px de largura).

## Crachá interativo
O crachá (`src/components/Lanyard.jsx`) fica pendurado no lugar original, no início da página, e pode ser arrastado livremente pela tela. Ao soltar, a fita o puxa de volta e ele balança até parar. O canvas 3D é uma camada fixa que deixa os cliques passarem: só o crachá é "agarrável". Ele rola junto com a página e pausa quando o início sai da tela.
