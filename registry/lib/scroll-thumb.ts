export type ScrollBox = {
  scrollTop: number
  scrollHeight: number
  clientHeight: number
  trackHeight: number
}

type ThumbOptions = {
  minSize?: number
  // Part du dépassement élastique (Safari, trackpad) qui tasse le curseur contre le bord.
  squash?: number
}

export function scrollThumb(
  { scrollTop, scrollHeight, clientHeight, trackHeight }: ScrollBox,
  { minSize = 24, squash = 0.25 }: ThumbOptions = {},
) {
  const maxScroll = scrollHeight - clientHeight
  if (maxScroll <= 0 || trackHeight <= 0) return { size: 0, offset: 0, isVisible: false }

  const size = Math.min(trackHeight, Math.max(minSize, (clientHeight / scrollHeight) * trackHeight))
  const overscroll = scrollTop < 0 ? -scrollTop : Math.max(0, scrollTop - maxScroll)
  const squashedSize = Math.max(minSize / 2, size - overscroll * squash)
  const progress = Math.min(1, Math.max(0, scrollTop / maxScroll))
  const offset = progress * (trackHeight - squashedSize)

  return { size: squashedSize, offset, isVisible: true }
}

export function scrollFromThumb(
  thumbOffset: number,
  { scrollHeight, clientHeight, trackHeight, thumbSize }: Omit<ScrollBox, 'scrollTop'> & { thumbSize: number },
) {
  const travel = trackHeight - thumbSize
  if (travel <= 0) return 0
  return (thumbOffset / travel) * (scrollHeight - clientHeight)
}
