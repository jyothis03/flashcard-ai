import { useState } from "react"
import { RotateCw } from "lucide-react"
import { cn } from "../lib/utils"

export default function Flashcard({ card_front, card_back, compact = false }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      onClick={() => setIsFlipped((v) => !v)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          setIsFlipped((v) => !v)
        }
      }}
      className={cn(
        "perspective-1200 w-full cursor-pointer select-none outline-none group",
        compact ? "h-64" : "h-80 sm:h-96"
      )}
    >
      <div
        className={cn(
          "preserve-3d relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isFlipped && "rotate-y-180"
        )}
      >
        {/* Front Face */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-white/12 bg-gradient-to-br from-[#131320] via-[#0f0f1a] to-[#0b0b12] p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.5)] group-hover:border-violet-400/35 transition-colors">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-violet-300">
              Question
            </span>
            <RotateCw className="h-4 w-4 text-zinc-500 group-hover:text-violet-300 transition-colors" />
          </div>

          <div className="my-auto flex items-center justify-center overflow-y-auto px-1 py-3">
            <p
              className={cn(
                "text-center font-medium leading-relaxed text-zinc-100",
                compact ? "text-sm sm:text-base" : "text-lg sm:text-2xl"
              )}
            >
              {card_front}
            </p>
          </div>

          <div className="text-center text-[11px] font-medium text-zinc-500">
            Click or press <span className="font-mono text-zinc-400">Space</span> to reveal answer
          </div>
        </div>

        {/* Back Face */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#171226] via-[#120e1e] to-[#0b0a12] p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-amber-200">
              Answer
            </span>
            <RotateCw className="h-4 w-4 text-amber-300/60" />
          </div>

          <div className="my-auto flex items-center justify-center overflow-y-auto px-1 py-3">
            <p
              className={cn(
                "text-center font-normal leading-relaxed text-zinc-100",
                compact ? "text-sm" : "text-base sm:text-xl"
              )}
            >
              {card_back}
            </p>
          </div>

          <div className="text-center text-[11px] font-medium text-zinc-500">
            Click to flip back
          </div>
        </div>
      </div>
    </div>
  )
}
