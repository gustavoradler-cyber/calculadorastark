import { describe, it, expect, beforeEach } from 'vitest'
import { calculate, formatResult, createCalculator } from './calculator.js'

// ─── calculate() ──────────────────────────────────────────────────────────────

describe('calculate()', () => {
  describe('addition', () => {
    it('adds two positive integers', () => expect(calculate(2, '+', 3)).toBe(5))
    it('adds a negative and a positive', () => expect(calculate(-5, '+', 3)).toBe(-2))
    it('adds two negatives', () => expect(calculate(-1, '+', -2)).toBe(-3))
    it('adds decimals', () => expect(calculate(1.5, '+', 2.5)).toBe(4))
  })

  describe('subtraction', () => {
    it('subtracts to a positive result', () => expect(calculate(10, '-', 4)).toBe(6))
    it('subtracts to a negative result', () => expect(calculate(3, '-', 7)).toBe(-4))
    it('subtracts two decimals', () => expect(calculate(5.5, '-', 2.5)).toBe(3))
    it('subtracts to zero', () => expect(calculate(9, '-', 9)).toBe(0))
  })

  describe('multiplication', () => {
    it('multiplies two integers', () => expect(calculate(6, '×', 7)).toBe(42))
    it('multiplies by zero', () => expect(calculate(99, '×', 0)).toBe(0))
    it('multiplies two decimals', () => expect(calculate(0.5, '×', 4)).toBe(2))
    it('multiplies two negatives → positive', () => expect(calculate(-3, '×', -4)).toBe(12))
    it('multiplies negative by positive → negative', () => expect(calculate(-3, '×', 4)).toBe(-12))
  })

  describe('division', () => {
    it('divides evenly', () => expect(calculate(10, '÷', 2)).toBe(5))
    it('divides resulting in a decimal', () => expect(calculate(1, '÷', 4)).toBe(0.25))
    it('divides negative by positive', () => expect(calculate(-10, '÷', 2)).toBe(-5))
    it('throws RangeError on division by zero', () => {
      expect(() => calculate(5, '÷', 0)).toThrow('Division by zero')
    })
  })

  it('throws TypeError on unknown operator', () => {
    expect(() => calculate(1, '%', 2)).toThrow('Unknown operator')
  })
})

// ─── formatResult() ───────────────────────────────────────────────────────────

describe('formatResult()', () => {
  it('formats an integer', () => expect(formatResult(42)).toBe('42'))
  it('formats a decimal', () => expect(formatResult(3.14)).toBe('3.14'))
  it('removes floating-point noise (0.1 + 0.2)', () => {
    expect(formatResult(0.1 + 0.2)).toBe('0.3')
  })
  it('returns "Erro" for Infinity', () => expect(formatResult(Infinity)).toBe('Erro'))
  it('returns "Erro" for -Infinity', () => expect(formatResult(-Infinity)).toBe('Erro'))
  it('returns "Erro" for NaN', () => expect(formatResult(NaN)).toBe('Erro'))
  it('preserves negative results', () => expect(formatResult(-7)).toBe('-7'))
})

// ─── createCalculator() ───────────────────────────────────────────────────────

describe('createCalculator()', () => {
  let calc

  beforeEach(() => { calc = createCalculator() })

  // — display
  it('initial display is 0 with empty expression', () => {
    expect(calc.getDisplay()).toEqual({ expression: '', result: '0' })
  })

  // — digit entry
  it('entering a digit replaces the leading zero', () => {
    calc.applyDigit('5')
    expect(calc.getDisplay().result).toBe('5')
  })
  it('entering multiple digits concatenates', () => {
    calc.applyDigit('1'); calc.applyDigit('2'); calc.applyDigit('3')
    expect(calc.getDisplay().result).toBe('123')
  })
  it('leading zeros are not accumulated', () => {
    calc.applyDigit('0'); calc.applyDigit('0')
    expect(calc.getDisplay().result).toBe('0')
  })

  // — decimal
  it('appends decimal point', () => {
    calc.applyDigit('3'); calc.applyDecimal(); calc.applyDigit('5')
    expect(calc.getDisplay().result).toBe('3.5')
  })
  it('ignores a second decimal point', () => {
    calc.applyDigit('3'); calc.applyDecimal(); calc.applyDecimal()
    expect(calc.getDisplay().result).toBe('3.')
  })
  it('decimal at start produces "0.digit"', () => {
    calc.applyDecimal(); calc.applyDigit('5')
    expect(calc.getDisplay().result).toBe('0.5')
  })

  // — four operations
  it('addition: 4 + 5 = 9', () => {
    calc.applyDigit('4'); calc.applyOperator('+')
    calc.applyDigit('5')
    expect(calc.applyEquals().result).toBe('9')
  })
  it('subtraction: 9 − 4 = 5', () => {
    calc.applyDigit('9'); calc.applyOperator('-')
    calc.applyDigit('4')
    expect(calc.applyEquals().result).toBe('5')
  })
  it('multiplication: 6 × 7 = 42', () => {
    calc.applyDigit('6'); calc.applyOperator('×')
    calc.applyDigit('7')
    expect(calc.applyEquals().result).toBe('42')
  })
  it('division: 8 ÷ 2 = 4', () => {
    calc.applyDigit('8'); calc.applyOperator('÷')
    calc.applyDigit('2')
    expect(calc.applyEquals().result).toBe('4')
  })

  // — edge cases
  it('division by zero shows "Erro"', () => {
    calc.applyDigit('5'); calc.applyOperator('÷'); calc.applyDigit('0')
    expect(calc.applyEquals().result).toBe('Erro')
  })
  it('equals with no operator is a no-op', () => {
    calc.applyDigit('5'); calc.applyEquals()
    expect(calc.getDisplay().result).toBe('5')
  })
  it('equals returns calculated:true only on real calculation', () => {
    calc.applyDigit('3'); calc.applyOperator('+')
    calc.applyDigit('2')
    expect(calc.applyEquals().calculated).toBe(true)
  })
  it('chaining operators evaluates left-to-right: 2 + 3 × 4 = 20', () => {
    calc.applyDigit('2'); calc.applyOperator('+')
    calc.applyDigit('3'); calc.applyOperator('×')
    calc.applyDigit('4')
    expect(calc.applyEquals().result).toBe('20')
  })
  it('floating-point: 0.1 + 0.2 = 0.3', () => {
    calc.applyDecimal(); calc.applyDigit('1')   // 0.1
    calc.applyOperator('+')
    calc.applyDecimal(); calc.applyDigit('2')   // 0.2
    expect(calc.applyEquals().result).toBe('0.3')
  })
  it('negative result: 3 − 7 = −4', () => {
    calc.applyDigit('3'); calc.applyOperator('-')
    calc.applyDigit('7')
    expect(calc.applyEquals().result).toBe('-4')
  })

  // — clear
  it('clear resets everything to zero', () => {
    calc.applyDigit('9'); calc.applyOperator('+'); calc.applyDigit('1')
    calc.applyClear()
    expect(calc.getDisplay()).toEqual({ expression: '', result: '0' })
  })
  it('digit after error state resets cleanly', () => {
    calc.applyDigit('1'); calc.applyOperator('÷'); calc.applyDigit('0')
    calc.applyEquals()                // enters errorState
    calc.applyDigit('7')              // should reset then enter 7
    expect(calc.getDisplay().result).toBe('7')
  })

  // — backspace
  it('backspace removes the last digit', () => {
    calc.applyDigit('1'); calc.applyDigit('2'); calc.applyDigit('3')
    calc.applyBackspace()
    expect(calc.getDisplay().result).toBe('12')
  })
  it('backspace on single digit resets to 0', () => {
    calc.applyDigit('7'); calc.applyBackspace()
    expect(calc.getDisplay().result).toBe('0')
  })
  it('backspace is a no-op while waiting for operand', () => {
    calc.applyDigit('5'); calc.applyOperator('+')
    calc.applyBackspace()
    expect(calc.getDisplay().result).toBe('5') // current unchanged
  })
})
