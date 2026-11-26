// Position d'un rouleau, en chiffres. Une colonne ne tourne que pendant le passage de 9 à 0 de celle de
// droite, comme sur un compteur kilométrique, et les unités défilent en continu.
export function rollPosition(value: number, place: number) {
  let carry = value % 1
  for (let lower = 0; lower < place; lower++) {
    const lowerDigit = Math.floor(value / 10 ** lower) % 10
    if (lowerDigit !== 9) carry = 0
  }
  return (Math.floor(value / 10 ** place) % 10) + carry
}

// Décalage d'un chiffre par rapport à celui affiché, ramené entre −5 et 5 pour que le rouleau boucle.
export function digitOffset(digit: number, position: number) {
  const offset = ((((digit - position) % 10) + 15) % 10) - 5
  return offset === -5 ? 5 : offset
}

const blurPerDigitPerSecond = 0.12

export function columnBlur(velocity: number, place: number, maxBlur: number) {
  const digitsPerSecond = Math.abs(velocity) / 10 ** place
  return Math.min(maxBlur, digitsPerSecond * blurPerDigitPerSecond)
}

export function easeOutExpo(t: number) {
  return t >= 1 ? 1 : 1 - 2 ** (-10 * t)
}
