# Story 1.1 — Estrutura inicial da calculadora

**Status:** Concluída

## Descrição
Como usuário, quero ver uma calculadora funcional no browser com display e teclado numérico, para que eu possa iniciar a interação com a ferramenta.

## Critérios de aceitação
- [x] Arquivo `index.html` com semântica correta (`<main>`, `<section>`, atributos `aria-label`)
- [x] Display duplo: linha de expressão (menor) + linha de resultado (maior)
- [x] Grid de botões 4×5 com teclas: C, ⌫, ÷, ×, 7–9, −, 4–6, +, 1–3, =, ., 0
- [x] Botão `=` ocupa 2 linhas (grid-row: span 2)
- [x] Botão `0` ocupa 2 colunas (grid-column: span 2)
- [x] `style.css` com custom properties para dark/light mode
- [x] Painel de histórico ao lado da calculadora
- [x] Layout responsivo com `flex` em 2 colunas
- [x] `script.js` criado como placeholder (lógica implementada na Story 1.2)

## Notas técnicas
- Stack: HTML/CSS/JS vanilla, zero frameworks no runtime
- Fontes: Inter via Google Fonts
- Acessibilidade: `aria-live="polite"` nos displays, `role="group"` no teclado
