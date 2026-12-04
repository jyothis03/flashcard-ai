import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Shuffle,
  Download,
  LayoutGrid,
  Presentation,
  FileText,
} from "lucide-react"
import Flashcard from "./Flashcard"
import { cn } from "../lib/utils"

export default function FlashcardDeck({ cards: initialCards, fileName, onReset }) {
  const [cards, setCards] = useState(initialCards)
  const [viewMode, setViewMode] = useState("slideshow")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    setCards(initialCards)
    setCurrentIndex(0)
  }, [initialCards])

  const nextCard = useCallback(() => {
    setCurrentIndex((prev) => (prev < cards.length - 1 ? prev + 1 : prev))
  }, [cards.length])

  const prevCard = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }, [])

  useEffect(() => {
    if (viewMode !== "slideshow") return
    function onKeyDown(e) {
      if (e.key === "ArrowRight") nextCard()
      if (e.key === "ArrowLeft") prevCard()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [viewMode, nextCard, prevCard])

  function shuffleDeck() {
    const copy = [...cards]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    setCards(copy)
    setCurrentIndex(0)
  }

  function exportCsv() {
    const escapeCsv = (str) => `"${String(str).replace(/"/g, '""')}"`
    const rows = [
      ["Question", "Answer"],
      ...cards.map((c) => [escapeCsv(c.card_front), escapeCsv(c.card_back)]),
    ]
    const csv = rows.map((r) => r.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${(fileName || "flashcards").replace(/\.pdf$/i, "")}-deck.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!cards || cards.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-24 text-center">
        <p className="text-zinc-400">No flashcards were generated from this document.</p>
        <button
          onClick={onReset}
          className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-950 cursor-pointer"
        >
          Try another PDF
        </button>
      </div>
    )
  }

  const progress = ((currentIndex + 1) / cards.length) * 100

  return (
    <div className="relative min-h-screen px-4 sm:px-6 pt-28 pb-20">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-violet-600/12 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Studio Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/10 bg-[#0c0c14]/85 p-4 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3">
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              New PDF
            </button>

            <div className="h-5 w-px bg-white/10 hidden sm:block" />

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-violet-400 shrink-0" />
                <h2 className="truncate text-sm font-semibold text-white max-w-[200px] sm:max-w-xs">
                  {fileName || "Study Deck"}
                </h2>
              </div>
              <p className="text-[11px] text-zinc-400">{cards.length} flashcards generated</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={shuffleDeck}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle
            </button>

            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>

            {/* Segmented View Toggle */}
            <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
              <button
                onClick={() => setViewMode("slideshow")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  viewMode === "slideshow"
                    ? "bg-violet-500/25 text-violet-200 border border-violet-400/30"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                <Presentation className="h-3.5 w-3.5" />
                Slideshow
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  viewMode === "grid"
                    ? "bg-violet-500/25 text-violet-200 border border-violet-400/30"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Grid
              </button>
            </div>
          </div>
        </motion.div>

        {/* Deck Body */}
        {viewMode === "slideshow" ? (
          <div className="mx-auto mt-10 max-w-2xl">
            {/* Progress bar */}
            <div className="mb-5 flex items-center justify-between text-xs text-zinc-400">
              <span>
                Card <span className="font-mono text-white">{currentIndex + 1}</span> of{" "}
                <span className="font-mono text-white">{cards.length}</span>
              </span>
              <span className="hidden sm:inline text-zinc-500">
                Use <span className="font-mono text-zinc-400">←</span>{" "}
                <span className="font-mono text-zinc-400">→</span> keys to navigate
              </span>
            </div>
            <div className="mb-7 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-amber-300 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <Flashcard
              key={`${currentIndex}-${cards[currentIndex].card_front}`}
              card_front={cards[currentIndex].card_front}
              card_back={cards[currentIndex].card_back}
            />

            <div className="mt-7 flex items-center justify-center gap-4">
              <button
                onClick={prevCard}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white hover:bg-white/[0.09] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                onClick={nextCard}
                disabled={currentIndex === cards.length - 1}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, index) => (
              <Flashcard
                key={`${index}-${card.card_front}`}
                card_front={card.card_front}
                card_back={card.card_back}
                compact
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
