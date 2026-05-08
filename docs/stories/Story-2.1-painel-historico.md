# Story 2.1 — Painel de histórico de operações

**Status:** Concluída

## Descrição
Como usuário, quero ver um histórico das minhas operações anteriores ao lado da calculadora, para que eu possa consultar resultados passados sem precisar recalcular.

## Critérios de aceitação
- [x] Painel exibe lista das últimas operações com expressão e resultado
- [x] Entrada mais recente aparece no topo da lista
- [x] Estado vazio exibe mensagem "Nenhuma operação ainda"
- [x] Botão "Limpar histórico" remove todas as entradas
- [x] Clicar em um item do histórico carrega o resultado no display
- [x] Painel tem scroll interno quando o histórico ultrapassa a altura máxima
- [x] Histórico só é adicionado quando `applyEquals` retorna `calculated: true`

## Layout
- Painel ao lado direito da calculadora (`flex: 1`)
- Altura máxima: `500px` com `overflow-y: auto`
- Cada item: expressão (cinza, menor) + resultado (branco, negrito)

## Notas técnicas
- Histórico gerenciado em array `in-memory` no `script.js`
- Sem persistência entre recarregamentos (localStorage é Story 4.x)
