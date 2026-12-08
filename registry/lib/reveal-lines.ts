export function groupLines(tops: number[]) {
  const lines: number[][] = []
  let current: number | null = null
  tops.forEach((top, index) => {
    if (current === null || Math.abs(top - current) > 1) {
      lines.push([index])
      current = top
    } else {
      lines[lines.length - 1]!.push(index)
    }
  })
  return lines
}

export function lineDelay(line: number) {
  return line * 40
}
