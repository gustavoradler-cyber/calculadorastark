import { createCalculator } from './calculator.js'

const calc = createCalculator()

const expressionDisplay = document.getElementById('expression-display')
const resultDisplay = document.getElementById('result-display')
const historyList = document.getElementById('history-list')
const clearHistoryBtn = document.getElementById('clear-history')

const history = []

function updateDisplay({ expression, result }) {
  expressionDisplay.textContent = expression || ''
  resultDisplay.textContent = result
}

function addToHistory(expression, result) {
  history.unshift({ expression, result })
  renderHistory()
}

function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = '<li class="history-empty">Nenhuma operação ainda</li>'
    return
  }
  historyList.innerHTML = history
    .map(({ expression, result }, i) =>
      `<li class="history-item" data-index="${i}">
        <span class="history-expression">${expression}</span>
        <span class="history-result">${result}</span>
      </li>`
    )
    .join('')

  historyList.querySelectorAll('.history-item').forEach(item => {
    item.addEventListener('click', () => {
      const { result } = history[Number(item.dataset.index)]
      calc.applyClear()
      for (const ch of result) {
        if (ch === '.') calc.applyDecimal()
        else if (ch === '-') { /* negatives loaded as-is via digit sequence */ }
        else calc.applyDigit(ch)
      }
      updateDisplay(calc.getDisplay())
    })
  })
}

// ─── button clicks ────────────────────────────────────────────────────────────

document.querySelector('.keypad').addEventListener('click', e => {
  const btn = e.target.closest('[data-type]')
  if (!btn) return
  handleInput(btn.dataset.type, btn.dataset.value)
})

// ─── keyboard ────────────────────────────────────────────────────────────────

document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') { handleInput('digit', e.key); return }
  const map = {
    '.': ['decimal', '.'],
    '+': ['operator', '+'],
    '-': ['operator', '-'],
    '*': ['operator', '×'],
    '/': ['operator', '÷'],
    'Enter': ['equals', '='],
    '=': ['equals', '='],
    'Backspace': ['backspace', '⌫'],
    'Escape': ['clear', 'C'],
  }
  if (map[e.key]) {
    if (e.key === '/') e.preventDefault()
    const [type, value] = map[e.key]
    handleInput(type, value)
  }
})

// ─── central dispatcher ───────────────────────────────────────────────────────

function handleInput(type, value) {
  let display
  switch (type) {
    case 'digit':    display = calc.applyDigit(value);    break
    case 'decimal':  display = calc.applyDecimal();       break
    case 'operator': display = calc.applyOperator(value); break
    case 'equals': {
      display = calc.applyEquals()
      if (display.calculated) addToHistory(display.expression, display.result)
      break
    }
    case 'clear':     display = calc.applyClear();     break
    case 'backspace': display = calc.applyBackspace(); break
    default: return
  }
  updateDisplay(display)
}

// ─── clear history ────────────────────────────────────────────────────────────

clearHistoryBtn.addEventListener('click', () => {
  history.length = 0
  renderHistory()
})

// ─── theme toggle ────────────────────────────────────────────────────────────

const themeToggle = document.getElementById('theme-toggle')

function applyTheme(light) {
  document.documentElement.classList.toggle('light', light)
  themeToggle.textContent = light ? '☀️' : '🌙'
  themeToggle.setAttribute('aria-label', light ? 'Mudar para tema escuro' : 'Mudar para tema claro')
}

themeToggle.addEventListener('click', () => {
  const light = !document.documentElement.classList.contains('light')
  localStorage.setItem('calc-theme', light ? 'light' : 'dark')
  applyTheme(light)
})

// ─── init ────────────────────────────────────────────────────────────────────

updateDisplay(calc.getDisplay())
renderHistory()
applyTheme(document.documentElement.classList.contains('light'))
