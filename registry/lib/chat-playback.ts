type Turn = { prompt: string; reply: string }

export type TurnTimes = { typeStart: number; typed: number; sent: number; tool: number; reply: number }

export function chatSchedule(
  turns: Turn[],
  { lead = 600, perLetter = 38, pause = 350, toolAfter = 500, replyAfter = 900, nextAfter = 1600 } = {},
) {
  const times: TurnTimes[] = []
  let at = lead
  for (const turn of turns) {
    const typeStart = at
    const typed = typeStart + turn.prompt.length * perLetter
    const sent = typed + pause
    const tool = sent + toolAfter
    const reply = tool + replyAfter
    times.push({ typeStart, typed, sent, tool, reply })
    at = reply + nextAfter
  }
  return times
}

export function chatLength(schedule: TurnTimes[], hold = 2400) {
  const last = schedule[schedule.length - 1]
  return last ? last.reply + hold : 0
}

export function chatStateAt(schedule: TurnTimes[], turns: Turn[], time: number) {
  let draft = ''
  const shown: { isToolShown: boolean; isReplied: boolean }[] = []
  schedule.forEach((times, index) => {
    const prompt = turns[index]!.prompt
    if (time >= times.sent) {
      shown.push({ isToolShown: time >= times.tool, isReplied: time >= times.reply })
    } else if (time >= times.typeStart) {
      const typing = Math.max(1, times.typed - times.typeStart)
      const letters = Math.min(prompt.length, Math.floor(((time - times.typeStart) / typing) * prompt.length))
      draft = prompt.slice(0, letters)
    }
  })
  return { draft, turns: shown }
}
