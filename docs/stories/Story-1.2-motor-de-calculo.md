# Story 1.2 — Motor de cálculo (lógica isolada)

**Status:** Concluída

## Descrição
Como desenvolvedor, quero uma função de cálculo pura sem dependências de DOM, para que possa testá-la de forma unitária e reutilizá-la em qualquer contexto.

## Critérios de aceitação
- [x] `calculator.js` exporta `calculate(a, operator, b)` — função pura
- [x] `calculator.js` exporta `formatResult(value)` — elimina ruído de ponto flutuante
- [x] `calculator.js` exporta `createCalculator()` — máquina de estados da calculadora
- [x] Suporte às 4 operações: `+`, `-`, `×`, `÷`
- [x] Divisão por zero lança `RangeError('Division by zero')`
- [x] Operador desconhecido lança `TypeError`
- [x] `formatResult` retorna `'Erro'` para `Infinity`, `-Infinity` e `NaN`
- [x] `formatResult` corrige `0.1 + 0.2 = 0.3` via `toPrecision(12)`
- [x] Estado da máquina: dígito, decimal, operador, igual, limpar, backspace
- [x] Encadeamento de operadores avalia da esquerda para a direita
- [x] `applyEquals` retorna `{ calculated: true }` apenas quando efetua cálculo real
- [x] `script.js` importa `createCalculator` e conecta ao DOM

## Testes
Ver `calculator.test.js` — cobertura de 35+ casos incluindo:
- As 4 operações básicas
- Números negativos e decimais
- Divisão por zero
- Encadeamento de operadores
- Ruído de ponto flutuante
- Clear, backspace e estado de erro

## Notas técnicas
- `calculator.js` é um ES module puro — sem `window`, `document` ou qualquer global de browser
- `script.js` é o único arquivo com acesso ao DOM
- Operadores internos usam `×` e `÷` (Unicode) para corresponder aos botões do HTML
