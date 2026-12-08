import { describe, expect, it } from 'vitest'

import { scrollState, scrollToPosition, scrollViewport } from './scroll-container'

const box = (values: Partial<HTMLElement> & { top?: number }) =>
  ({ getBoundingClientRect: () => ({ top: values.top ?? 0 }), ...values }) as unknown as HTMLElement

describe('scroll-container', () => {
  it('lit la position et la course d’une boîte qui défile', () => {
    // Arrange
    const parent = box({ scrollTop: 120, clientHeight: 400, scrollHeight: 1600 })

    // Act
    const state = scrollState(parent)

    // Assert
    expect(state).toEqual({ at: 120, view: 400, limit: 1200 })
  })

  it('prend le haut et la hauteur visible de la boîte comme fenêtre', () => {
    // Arrange
    const parent = box({ top: 250, clientHeight: 600 })

    // Act
    const viewport = scrollViewport(parent)

    // Assert
    expect(viewport).toEqual({ top: 250, height: 600 })
  })

  it('déplace la boîte plutôt que la page', () => {
    // Arrange
    const parent = box({ scrollTop: 0 })

    // Act
    scrollToPosition(parent, 340)

    // Assert
    expect(parent.scrollTop).toBe(340)
  })
})
