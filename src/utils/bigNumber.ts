import Decimal from 'break_infinity.js'
import type { DecimalSource } from 'break_infinity.js'

export { Decimal }
export type { DecimalSource }

export type NumberNotation = 'named' | 'scientific'

export const ZERO = new Decimal(0)
export const ONE = new Decimal(1)

export function big(value: DecimalSource): Decimal {
  return new Decimal(value)
}

const SHORT_SUFFIXES = ['', 'k', 'M', 'Md', 'Bn', 'Bd', 'Tn', 'Td', 'Qn', 'Qd', 'Qin', 'Qid', 'Sxn', 'Sxd', 'Spn', 'Spd', 'Ocn', 'Ocd', 'Nn', 'Nd', 'Dcn', 'Dcd']

const LONG_NAMES = [
  '',
  'mille',
  'million',
  'milliard',
  'billion',
  'billiard',
  'trillion',
  'trilliard',
  'quadrillion',
  'quadrilliard',
  'quintillion',
  'quintilliard',
  'sextillion',
  'sextilliard',
  'septillion',
  'septilliard',
  'octillion',
  'octilliard',
  'nonillion',
  'nonilliard',
  'décillion',
  'décilliard',
]

const frenchInteger = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
const frenchOneDecimal = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const frenchTwoDecimals = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function formatMantissa(value: number): string {
  if (value >= 100) return frenchInteger.format(Math.floor(value))
  if (value >= 10) return frenchOneDecimal.format(Math.floor(value * 10) / 10)
  return frenchTwoDecimals.format(Math.floor(value * 100) / 100)
}

export function formatBig(input: DecimalSource, notation: NumberNotation = 'named'): string {
  const value = big(input)
  if (value.lt(0)) return `-${formatBig(value.abs(), notation)}`
  if (value.lt(1000)) {
    const n = value.toNumber()
    if (Number.isInteger(n) || n >= 100) return frenchInteger.format(Math.floor(n))
    return frenchOneDecimal.format(Math.floor(n * 10) / 10)
  }
  if (value.lt(1e6)) return frenchInteger.format(Math.floor(value.toNumber()))

  const exponent = value.exponent
  const group = Math.floor(exponent / 3)
  if (notation === 'scientific' || group >= SHORT_SUFFIXES.length) {
    return `${formatMantissa(value.mantissa)}e${exponent}`
  }
  const scaled = value.mantissa * Math.pow(10, exponent - group * 3)
  return `${formatMantissa(scaled)} ${SHORT_SUFFIXES[group]}`
}

export function describeBig(input: DecimalSource): string {
  const value = big(input)
  if (value.lt(1e6)) return formatBig(value)
  const group = Math.floor(value.exponent / 3)
  if (group >= LONG_NAMES.length) return `${formatMantissa(value.mantissa)} × 10^${value.exponent}`
  const scaled = value.mantissa * Math.pow(10, value.exponent - group * 3)
  const name = LONG_NAMES[group]
  return `${formatMantissa(scaled)} ${scaled >= 2 ? `${name}s` : name}`
}

export function serializeBig(value: Decimal): string {
  return value.toString()
}

export function deserializeBig(value: unknown): Decimal {
  if (typeof value === 'number' || typeof value === 'string') {
    const parsed = new Decimal(value)
    if (Number.isFinite(parsed.mantissa) && Number.isFinite(parsed.exponent) && parsed.gte(0)) return parsed
  }
  return new Decimal(0)
}
