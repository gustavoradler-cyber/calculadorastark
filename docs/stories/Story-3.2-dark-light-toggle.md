# Story 3.2 — Toggle dark/light mode + responsividade

**Status:** Concluída

## Descrição
Como usuário, quero alternar entre tema escuro e claro, e usar a calculadora em qualquer tamanho de tela, para que a experiência seja confortável em diferentes contextos.

## Critérios de aceitação
- [x] Botão de toggle visível (ícone lua/sol) no canto superior da tela
- [x] Ao clicar, adiciona/remove a classe `light` no `<html>`
- [x] Preferência salva em `localStorage` sob a chave `calc-theme`
- [x] Anti-flash: script inline no `<head>` lê o localStorage e aplica a classe antes do render
- [x] Breakpoint `< 600px`: layout muda para coluna única (calculadora acima, histórico abaixo)
- [x] Breakpoint `< 600px`: histórico tem altura máxima de `200px`
- [x] Botões têm tamanho mínimo de `48px` em mobile (touch target)
- [x] Display reduz `font-size` em telas pequenas para evitar overflow

## Notas técnicas
- A classe `html.light` já está definida em `style.css` com todos os tokens sobrescritos
- O script anti-flash deve ser um `<script>` síncrono (sem `defer` ou `type="module"`) no `<head>`
- Usar `window.matchMedia('(prefers-color-scheme: dark)')` como fallback se localStorage estiver vazio
