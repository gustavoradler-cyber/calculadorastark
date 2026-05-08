# Story 3.1 — Design premium (glassmorphism)

**Status:** Concluída

## Descrição
Como usuário, quero que a calculadora tenha uma aparência premium com efeito glassmorphism, para que a experiência visual seja agradável e profissional.

## Critérios de aceitação
- [x] Fundo com gradiente diagonal (`#0f0f1a` → `#1a1a2e`)
- [x] Cards da calculadora e do histórico com `background: rgba(255,255,255,0.05)` + borda sutil
- [x] Display com fundo mais escuro e separação visual clara
- [x] Botões com fundo semi-transparente e hover/active states animados
- [x] Botões de operador com cor de destaque (`--accent-color`)
- [x] Botão `=` com destaque maior e span de 2 linhas
- [x] Botão C com cor de perigo (`--danger-color`)
- [x] Transições suaves em hover e active (100ms)
- [x] `transform: scale(0.95)` no `:active` para feedback tátil
- [x] `focus-visible` com outline colorido para acessibilidade por teclado
- [x] Scrollbar sutil no painel de histórico

## Tokens de design (custom properties)
| Token | Dark | Light |
|-------|------|-------|
| `--bg-primary` | `#0f0f1a` | `#f0f2f5` |
| `--accent-color` | `#00d4ff` | `#6c63ff` |
| `--danger-color` | `#ff6b6b` | `#e05252` |
| `--btn-radius` | `12px` | `12px` |
| `--card-radius` | `20px` | `20px` |
