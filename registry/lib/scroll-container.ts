// Les composants au défilement marchent dans la page comme dans une boîte qui scrolle (overflow auto) :
// ils cherchent leur plus proche ancêtre qui défile et lisent sa position plutôt que celle de la fenêtre.
export function scrollParent(element: Element | null): HTMLElement | null {
  for (let node = element?.parentElement; node && node !== document.body; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node)
    if (overflowY === 'auto' || overflowY === 'scroll') return node
  }
  return null
}

export function scrollViewport(parent: HTMLElement | null) {
  if (!parent) return { top: 0, height: window.innerHeight }
  const rect = parent.getBoundingClientRect()
  return { top: rect.top, height: parent.clientHeight }
}

export function scrollState(parent: HTMLElement | null) {
  if (!parent) {
    return { at: window.scrollY, view: window.innerHeight, limit: document.documentElement.scrollHeight - window.innerHeight }
  }
  return { at: parent.scrollTop, view: parent.clientHeight, limit: parent.scrollHeight - parent.clientHeight }
}

export function scrollToPosition(parent: HTMLElement | null, top: number) {
  if (parent) parent.scrollTop = top
  else window.scrollTo({ top })
}

// Les événements scroll d'une boîte ne remontent pas jusqu'à la fenêtre, mais la phase de capture les voit.
export function onAnyScroll(listener: () => void) {
  window.addEventListener('scroll', listener, { passive: true, capture: true })
  return () => window.removeEventListener('scroll', listener, { capture: true })
}
