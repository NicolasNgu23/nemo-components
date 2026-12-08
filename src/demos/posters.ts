// Des affiches dessinées à la volée pour les démos WebGL, sans aucune image d'un site d'origine.
const palettes = [
  ['#1735f9', '#f1f2f4', '#0b0b0d'],
  ['#0b0b0d', '#f97316', '#f1f2f4'],
  ['#f1f2f4', '#e11d48', '#0b0b0d'],
  ['#10b981', '#0b0b0d', '#f1f2f4'],
  ['#f5e6c8', '#1735f9', '#0b0b0d'],
  ['#e11d48', '#f1f2f4', '#0b0b0d'],
  ['#0b0b0d', '#7c8bff', '#f1f2f4'],
  ['#f59e0b', '#0b0b0d', '#f1f2f4'],
]
const words = ['Nemo', 'Studio', 'Atelier', 'Saison', 'Ouvert', 'Local', 'Menu', 'Garage', 'Fleurs', 'Café', 'Vélo', 'Pain']

let cache: string[] | null = null
let wide: string | null = null

function drawPoster(context: CanvasRenderingContext2D, index: number) {
  const [ground, shape, ink] = palettes[index % palettes.length]!
  context.fillStyle = ground!
  context.fillRect(0, 0, 420, 600)
  context.fillStyle = shape!
  if (index % 3 === 0) {
    context.beginPath()
    context.arc(210, 260, 140, 0, Math.PI * 2)
    context.fill()
  } else if (index % 3 === 1) {
    context.fillRect(40, 120, 340, 300)
  } else {
    context.beginPath()
    context.moveTo(40, 440)
    context.lineTo(210, 90)
    context.lineTo(380, 440)
    context.closePath()
    context.fill()
  }
  context.fillStyle = ink!
  context.font = '600 64px Inter, system-ui, sans-serif'
  context.fillText(words[index % words.length]!, 36, 540)
  context.font = '500 18px Inter, system-ui, sans-serif'
  context.fillText(String(index + 1).padStart(2, '0'), 36, 52)
}

// Une scène large : une rangée d'affiches posées sur un fond clair, pour les effets plein cadre.
export function demoScene() {
  if (wide) return wide
  const canvas = document.createElement('canvas')
  canvas.width = 1600
  canvas.height = 1000
  const context = canvas.getContext('2d')
  if (!context) return ''
  context.fillStyle = '#f1f2f4'
  context.fillRect(0, 0, 1600, 1000)
  for (let index = 0; index < 5; index++) {
    context.save()
    context.translate(170 + index * 320, 220 + (index % 2) * 60)
    context.rotate((index - 2) * 0.04)
    context.scale(0.62, 0.62)
    drawPoster(context, index + 2)
    context.restore()
  }
  wide = canvas.toDataURL('image/png')
  return wide
}

export function demoPosters(count = 12) {
  if (cache && cache.length >= count) return cache.slice(0, count)
  const list: string[] = []
  for (let index = 0; index < count; index++) {
    const canvas = document.createElement('canvas')
    canvas.width = 420
    canvas.height = 600
    const context = canvas.getContext('2d')
    if (!context) continue
    drawPoster(context, index)
    list.push(canvas.toDataURL('image/png'))
  }
  cache = list
  return list
}
