export type DistortMode = 'off' | 'flare' | 'prism' | 'bend'

export function modeWeights(mode: DistortMode): [number, number, number] {
  return [mode === 'flare' ? 1 : 0, mode === 'prism' ? 1 : 0, mode === 'bend' ? 1 : 0]
}

// Part de l'image à lire pour qu'elle couvre le cadre, comme object-fit: cover.
export function coverScale(imageAspect: number, frameAspect: number): [number, number] {
  return imageAspect > frameAspect ? [frameAspect / imageAspect, 1] : [1, imageAspect / frameAspect]
}
