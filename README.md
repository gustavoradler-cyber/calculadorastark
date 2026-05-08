# Calculadora Stark

Calculadora web premium com design glassmorphism, histórico de operações e suporte completo a teclado físico.

## Stack

- HTML5 semântico / CSS3 (custom properties, grid, flex)
- JavaScript vanilla ES2022 (ES modules) — zero frameworks no runtime
- Vite — bundler e dev server
- Vitest — testes unitários

## Estrutura de arquivos

```
calculadorastark/
├── index.html            # Estrutura HTML + referência ao script
├── style.css             # Custom properties, layout, dark/light mode
├── script.js             # Wiring DOM ↔ calculator.js
├── calculator.js         # Motor de cálculo puro (zero DOM)
├── calculator.test.js    # Testes unitários Vitest (35+ casos)
├── vite.config.js        # Config Vite + Vitest
├── package.json          # Scripts e dependências de dev
├── favicon.svg           # Ícone dourado da calculadora
└── docs/
    └── stories/
        ├── Story-1.1-estrutura-inicial.md
        ├── Story-1.2-motor-de-calculo.md
        ├── Story-2.1-painel-historico.md
        ├── Story-2.2-teclado-fisico.md
        ├── Story-3.1-design-glassmorphism.md
        └── Story-3.2-dark-light-toggle.md  ← backlog
```

## Setup

```bash
npm install
```

## Comandos

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Sobe o dev server em `http://localhost:5173` |
| `npm run build` | Gera bundle de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm test` | Roda os testes unitários uma vez |
| `npm run test:watch` | Roda os testes em modo watch |
| `npm run test:coverage` | Gera relatório de cobertura |

## Testes

O arquivo `calculator.test.js` cobre:

- **`calculate(a, op, b)`** — função pura para as 4 operações
  - Adição: inteiros, negativos, decimais
  - Subtração: resultado positivo, negativo, zero
  - Multiplicação: inteiros, por zero, decimais, negativos
  - Divisão: exata, decimal, negativa, divisão por zero (lança `RangeError`)
- **`formatResult(value)`** — formatação de resultado
  - Remove ruído de ponto flutuante (`0.1 + 0.2 → 0.3`)
  - Retorna `'Erro'` para `Infinity`, `-Infinity` e `NaN`
- **`createCalculator()`** — máquina de estados
  - Entrada de dígitos e ponto decimal
  - As 4 operações via botão `=`
  - Encadeamento de operadores (avaliação esquerda-para-direita)
  - Divisão por zero → estado de erro
  - Clear, backspace, recuperação de estado de erro

## Arquitetura

### Separação de responsabilidades

```
calculator.js          script.js           DOM
─────────────    →    ──────────    →    ──────
Estado puro           Wiring              Render
Sem acesso DOM        Eventos             Display
Testável              Histórico           Botões
```

`calculator.js` não importa nada e não conhece o browser. Qualquer função pode ser chamada em Node.js ou em testes sem precisar de jsdom.

`script.js` é o único arquivo com acesso a `document`. Ele importa `createCalculator`, conecta eventos de clique e teclado, e atualiza o DOM.

### Máquina de estados (`createCalculator`)

| Estado | Variáveis internas |
|--------|--------------------|
| Digitando número | `current`, `waitingForOperand = false` |
| Aguardando segundo operando | `previous`, `operator`, `waitingForOperand = true` |
| Erro (ex: divisão por zero) | `errorState = true` — próximo dígito faz reset |

## Atalhos de teclado

| Tecla | Ação |
|-------|------|
| `0` – `9` | Dígito |
| `.` | Ponto decimal |
| `+` | Soma |
| `-` | Subtração |
| `*` | Multiplicação |
| `/` | Divisão |
| `Enter` / `=` | Calcular |
| `Backspace` | Apagar último dígito |
| `Escape` | Limpar (C) |

## Design

- **Dark mode** por padrão — custom properties em `:root`
- **Light mode** via classe `html.light` — pronto para toggle (Story 3.2)
- Paleta dark: fundo `#0f0f1a`, destaque `#00d4ff`, perigo `#ff6b6b`
- Paleta light: fundo `#f0f2f5`, destaque `#6c63ff`
- Glassmorphism: cards com `rgba` + border sutil + backdrop blur preparado

## Roadmap

- **Story 3.2** — Toggle dark/light + responsividade mobile
- **Story 4.1** — Persistência do histórico com `localStorage`
- **Story 4.2** — Animações de entrada/saída no display
