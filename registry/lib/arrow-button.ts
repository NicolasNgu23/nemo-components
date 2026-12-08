// La peau du bouton s'étire du côté où la flèche tire. pull est en pixels pour 16 px de police racine,
// comme --pull-start et --pull-end sur le site d'origine.
export function skinShape(pull: { start: number; end: number }, height: number) {
  const radius = height / 2
  return {
    left: pull.start,
    right: pull.end,
    scaleY: 1 - (pull.start + pull.end) * 0.003,
    tipStart: Math.max(radius / 2, radius + pull.start * 1.2),
    tipEnd: Math.max(radius / 2, radius + pull.end * 1.2),
  }
}
