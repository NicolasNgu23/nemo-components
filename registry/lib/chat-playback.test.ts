import { describe, expect, test } from 'vitest'

import { chatSchedule, chatStateAt } from '@/lib/chat-playback'

const turns = [
  { prompt: 'Bonjour', reply: 'Salut' },
  { prompt: 'Ça va ?', reply: 'Oui' },
]

describe('chatSchedule', () => {
  test('chaque tour tape, envoie, montre l’outil puis répond, dans cet ordre', () => {
    const [first] = chatSchedule(turns)

    expect(first!.typeStart).toBeLessThan(first!.sent)
    expect(first!.sent).toBeLessThan(first!.tool)
    expect(first!.tool).toBeLessThan(first!.reply)
  })

  test('la frappe dure selon la longueur du message', () => {
    const [first] = chatSchedule([{ prompt: 'abcd', reply: '' }], { perLetter: 40 })

    expect(first!.sent - first!.typeStart).toBeGreaterThanOrEqual(160)
  })

  test('le tour suivant attend la réponse du précédent', () => {
    const [first, second] = chatSchedule(turns)

    expect(second!.typeStart).toBeGreaterThan(first!.reply)
  })
})

describe('chatStateAt', () => {
  test('pendant la frappe, le champ montre le début du message', () => {
    const schedule = chatSchedule(turns, { perLetter: 100, lead: 0 })

    const state = chatStateAt(schedule, turns, 350)

    expect(state.draft).toBe('Bon')
    expect(state.turns).toHaveLength(0)
  })

  test('après l’envoi, le message passe dans la conversation et le champ se vide', () => {
    const schedule = chatSchedule(turns)

    const state = chatStateAt(schedule, turns, schedule[0]!.sent + 1)

    expect(state.draft).toBe('')
    expect(state.turns[0]).toEqual({ isToolShown: false, isReplied: false })
  })
})
