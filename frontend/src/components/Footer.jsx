import { Layers } from "lucide-react"

export default function Footer({ onReset }) {
  return (
    <footer className="border-t border-white/[0.07] bg-[#06060a]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/25 to-indigo-500/20 border border-white/15">
                <Layers className="h-4 w-4 text-violet-300" />
              </div>
              <span className="text-sm font-semibold tracking-tight text-white">
                Flashcard<span className="text-violet-400">AI</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
              Transform dense textbooks, lecture slides, and research papers into structured,
              study-ready flashcards in seconds using Google Gemini Flash.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Product
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <a href="#generator" onClick={onReset} className="hover:text-white transition-colors">
                  PDF Generator
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How it works
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Architecture
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>FastAPI + SQLModel</li>
              <li>PyMuPDF Extraction</li>
              <li>Gemini Flash Structured JSON</li>
              <li>React + Tailwind CSS</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} FlashcardAI. Built for active recall.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
