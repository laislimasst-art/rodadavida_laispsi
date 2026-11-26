# Roda da Vida · Eu me escolho

Aplicação web (React + TypeScript + Vite) para o desafio "Eu me escolho".
**100% local:** sem login, sem backend, sem banco de dados, sem envio de dados. Tudo fica no `localStorage` do navegador de cada participante.

## Rodar localmente
```
npm install
npm run dev        # desenvolvimento
npm run build      # gera a pasta dist/
```

## Publicar grátis

### Opção A — Netlify (mais simples, sem Git)
1. Rode `npm install && npm run build` (ou peça o `dist` pronto).
2. Acesse https://app.netlify.com/drop e arraste a pasta **dist** para a página.
3. Copie o link gerado (algo como `https://nome-aleatorio.netlify.app`). Em *Site configuration → Change site name* você escolhe um nome amigável.

### Opção B — GitHub Pages
1. Crie um repositório no GitHub e envie este projeto (branch `main`).
2. Em *Settings → Pages → Source*, escolha **GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` publica automaticamente. O link será `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Personalização
- Nome, CRP e rodapé: `src/config.ts`
- Textos e perguntas: `src/content.ts`
- Cores e fontes: variáveis no topo de `src/styles.css`

## Observações
- Dados: chave `eu-me-escolho:v1` no localStorage. Trocar de aparelho/navegador ou limpar dados do navegador perde o acesso (a interface avisa e oferece exportar PDF/imagem).
- Se for usar a fonte Hatton, adicione o `@font-face` em `src/styles.css`; sem ela, usa-se Cormorant Garamond.
- Se o link mudar de endereço (domínio), os dados das participantes não migram: o localStorage é por endereço.
