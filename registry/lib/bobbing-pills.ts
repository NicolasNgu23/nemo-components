const rhythms = [
  { duration: 2800, delay: 0, turn: -5 },
  { duration: 3300, delay: -1200, turn: 3 },
  { duration: 3000, delay: -2100, turn: -2 },
]

export function pillMotion(index: number) {
  return rhythms[index % rhythms.length]!
}
