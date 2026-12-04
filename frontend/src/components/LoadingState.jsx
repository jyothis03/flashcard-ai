import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Loader2, FileSearch, Scissors, Sparkles, CheckCircle2 } from "lucide-react"
import { cn } from "../lib/utils"

const STEPS = [
  { label: "Parsing PDF pages with PyMuPDF", icon: FileSearch },
  { label: "Segmenting document into smart chunks", icon: Scissors },
  { label: "Generating Q&A flashcards with Gemini Flash", icon: Sparkles },
  { label: "Validating structured deck output", icon: CheckCircle2 },
]

export default function LoadingState({ fileName }) {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev))
    }, 2600)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="relative w-full max-w-md rounded-3xl border border-white/12 bg-[#0c0c14]/90 p-7 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/15">
            <Loader2 className="h-6 w-6 animate-spin text-violet-300" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Crafting your deck</h2>
            <p className="text-xs text-zinc-400 truncate max-w-[240px]">
              {fileName || "Processing uploaded PDF..."}
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-3">
          {STEPS.map((step, idx) => {
            const Icon = step.icon
            const isDone = idx < activeStep
            const isCurrent = idx === activeStep
            return (
              <div
                key={step.label}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs transition-all duration-300",
                  isDone
                    ? "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-200"
                    : isCurrent
                    ? "border-violet-500/35 bg-violet-500/10 text-white shadow-[0_0_20px_rgba(139,92,246,0.12)]"
                    : "border-white/[0.06] bg-white/[0.02] text-zinc-500"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isDone
                      ? "text-emerald-400"
                      : isCurrent
                      ? "text-violet-300 animate-pulse"
                      : "text-zinc-600"
                  )}
                />
                <span className="font-medium">{step.label}</span>
              </div>
            )
          })}
        </div>

        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-amber-300"
            initial={{ width: "12%" }}
            animate={{ width: `${((activeStep + 1) / STEPS.length) * 92}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    </div>
  )
}
