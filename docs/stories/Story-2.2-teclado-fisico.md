# Story 2.2 — Suporte a teclado físico

**Status:** Concluída

## Descrição
Como usuário, quero operar a calculadora pelo teclado físico, para que o fluxo de entrada de dados seja mais rápido e ergonômico.

## Critérios de aceitação
- [x] Teclas `0`–`9` inserem dígitos
- [x] `.` insere ponto decimal
- [x] `+` aciona soma
- [x] `-` aciona subtração
- [x] `*` aciona multiplicação
- [x] `/` aciona divisão (comportamento padrão do browser prevenido)
- [x] `Enter` ou `=` executa o cálculo
- [x] `Backspace` apaga o último dígito
- [x] `Escape` limpa a calculadora (equivalente ao botão C)

## Notas técnicas
- Listener em `document` com `keydown`
- `e.preventDefault()` apenas para `/` para não interferir em outros atalhos do browser
- Mapeamento: `*` → `×`, `/` → `÷` (converte para Unicode interno)
