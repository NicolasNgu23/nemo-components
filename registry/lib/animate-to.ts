// Anime un élément vers un état en partant de là où il en est, même au milieu d'une autre animation,
// comme le fait GSAP avec overwrite. L'état final reste écrit dans le style de l'élément.
export function animateTo(
  element: Element,
  keyframe: Keyframe,
  options: { duration: number; easing?: string; delay?: number },
) {
  for (const running of element.getAnimations()) {
    if (running.id !== 'animate-to') continue
    try {
      running.commitStyles()
    } catch {
      // Élément plus affiché, rien à figer.
    }
    running.cancel()
  }
  const animation = element.animate([keyframe], { ...options, fill: 'forwards' })
  animation.id = 'animate-to'
  animation.finished
    .then(() => {
      animation.commitStyles()
      animation.cancel()
    })
    .catch(() => {})
  return animation
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
