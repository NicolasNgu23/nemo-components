// Un visuel maison pour la démo, un médaillon de verre et une sphère.
export function GlassBadge() {
  return (
    <div className="relative grid size-[min(34vw,26rem)] place-items-center rounded-[18%] border border-white/25 bg-white/5 shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] backdrop-blur-sm">
      <div className="absolute inset-[3%] rounded-full border border-white/20" />
      <div className="size-[42%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe3c2,#ff8a5c_45%,#7a2e4f_100%)] shadow-[0_30px_60px_rgb(0_0_0/0.35)]" />
    </div>
  )
}
