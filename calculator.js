// calculator.js — Pure arithmetic logic. Zero DOM dependencies.

export const OPERATORS = Object.freeze({
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '×': (a, b) => a * b,
  '÷': (a, b) => {
    if (b === 0) throw new RangeError('Division by zero')
    return a / b
  },
})

export function calculate(a, operator, b) {
  const fn = OPERATORS[operator]
  if (!fn) throw new TypeError(`Unknown operator: "${operator}"`)
  return fn(Number(a), Number(b))
}

// Strips floating-point noise (0.1 + 0.2 → 0.3, not 0.30000000000000004).
export function formatResult(value) {
  if (!isFinite(value)) return 'Erro'
  return String(parseFloat(value.toPrecision(12)))
}

export function createCalculator() {
  let current = '0'
  let previous = null   // number | null
  let operator = null   // string | null
  let waitingForOperand = false
  let expression = ''
  let errorState = false

  function getDisplay() {
    return { expression, result: current }
  }

  function reset() {
    current = '0'
    previous = null
    operator = null
    waitingForOperand = false
    expression = ''
    errorState = false
  }

  function applyDigit(digit) {
    if (errorState) reset()
    if (waitingForOperand) {
      current = String(digit)
      waitingForOperand = false
    } else {
      current = current === '0' ? String(digit) : current + String(digit)
    }
    return getDisplay()
  }

  function applyDecimal() {
    if (errorState) reset()
    if (waitingForOperand) {
      current = '0.'
      waitingForOperand = false
      return getDisplay()
    }
    if (!current.includes('.')) current += '.'
    return getDisplay()
  }

  function applyOperator(op) {
    if (errorState) return getDisplay()
    const currentNum = parseFloat(current)

    if (previous !== null && !waitingForOperand) {
      let result
      try {
        result = calculate(previous, operator, currentNum)
      } catch {
        current = 'Erro'
        errorState = true
        expression = ''
        return getDisplay()
      }
      const formatted = formatResult(result)
      if (formatted === 'Erro') {
        current = 'Erro'
        errorState = true
        expression = ''
        return getDisplay()
      }
      current = formatted
      previous = parseFloat(formatted)
    } else {
      previous = currentNum
    }

    operator = op
    waitingForOperand = true
    expression = `${previous} ${op}`
    return getDisplay()
  }

  function applyEquals() {
    if (operator === null || waitingForOperand || errorState) return getDisplay()

    const currentNum = parseFloat(current)
    let result
    try {
      result = calculate(previous, operator, currentNum)
    } catch {
      current = 'Erro'
      errorState = true
      expression = ''
      return getDisplay()
    }

    const formatted = formatResult(result)
    const fullExpression = `${previous} ${operator} ${currentNum} =`

    if (formatted === 'Erro') {
      current = 'Erro'
      errorState = true
      expression = fullExpression
      return getDisplay()
    }

    expression = fullExpression
    current = formatted
    previous = null
    operator = null
    waitingForOperand = true

    return { expression: fullExpression, result: formatted, calculated: true }
  }

  function applyClear() {
    reset()
    return getDisplay()
  }

  function applyBackspace() {
    if (errorState) { reset(); return getDisplay() }
    if (waitingForOperand) return getDisplay()
    current = current.length <= 1 ? '0' : current.slice(0, -1)
    return getDisplay()
  }

  return {
    applyDigit,
    applyDecimal,
    applyOperator,
    applyEquals,
    applyClear,
    applyBackspace,
    getDisplay,
  }
}
