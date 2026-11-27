export type RandomSource = () => number

export const defaultRandom: RandomSource = () => Math.random()

export function randomBetween(min: number, max: number, random: RandomSource = defaultRandom): number {
  return min + (max - min) * random()
}

export function randomInt(min: number, max: number, random: RandomSource = defaultRandom): number {
  return Math.floor(randomBetween(min, max + 1, random))
}

export function pickWeighted<T extends { weight: number }>(items: readonly T[], random: RandomSource = defaultRandom): T {
  const total = items.reduce((sum, item) => sum + item.weight, 0)
  let roll = random() * total
  for (const item of items) {
    roll -= item.weight
    if (roll <= 0) return item
  }
  return items[items.length - 1]
}
