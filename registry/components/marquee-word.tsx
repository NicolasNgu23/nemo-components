type MarqueeWordProps = {
  word: string
  duration?: number
  brackets?: [string, string] | null
  className?: string
}

// Un mot qui défile en boucle dans sa propre largeur, entre deux parenthèses qui ne bougent pas. Le mot
// est posé deux fois à la suite et la piste glisse de la moitié de sa longueur, ce qui raccorde la boucle.
export function MarqueeWord({
  word,
  duration = 3000,
  brackets = ['(', ')'],
  className,
}: MarqueeWordProps) {
  return (
    <span className={className}>
      <span className="sr-only">{word}</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {brackets?.[0]}
        <span className="relative inline-block [clip-path:inset(-0.5em_0)]">
          <span className="invisible">{word}</span>
          <span
            className="absolute top-0 left-0 flex animate-[marquee-word_linear_infinite] whitespace-nowrap will-change-transform motion-reduce:animate-none"
            style={{ animationDuration: `${duration}ms` }}
          >
            <span className="pr-[0.25em]">{word}</span>
            <span className="pr-[0.25em]">{word}</span>
          </span>
        </span>
        {brackets?.[1]}
      </span>
      <style>{'@keyframes marquee-word{to{transform:translateX(-50%)}}'}</style>
    </span>
  )
}
