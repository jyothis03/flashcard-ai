import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  UploadCloud,
  FileText,
  Sparkles,
  Zap,
  Layers,
  ShieldCheck,
  Keyboard,
  Download,
  ChevronDown,
  Cpu,
  Clock,
  CheckCircle2,
} from "lucide-react"
import { cn } from "../lib/utils"

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Drop your PDF",
    description:
      "Upload lecture notes, textbook chapters, or research papers up to 10MB. No formatting required.",
    icon: UploadCloud,
  },
  {
    step: "02",
    title: "AI extracts & chunks",
    description:
      "PyMuPDF parses the document cleanly while our async pipeline segments concepts for Gemini Flash.",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Study with active recall",
    description:
      "Flip through 3D cards using keyboard shortcuts, shuffle your deck, or export to JSON/CSV.",
    icon: Sparkles,
  },
]

const FEATURES = [
  {
    title: "Intelligent Concept Chunking",
    description:
      "Large PDFs are automatically segmented into coherent context windows so key definitions and formulas are never missed.",
    icon: Layers,
    span: "md:col-span-2",
    accent: "from-violet-500/20 to-indigo-500/5",
  },
  {
    title: "Structured JSON Reliability",
    description:
      "Pydantic schema validation with exponential backoff retries guarantees every card has a crisp question and answer.",
    icon: ShieldCheck,
    span: "md:col-span-1",
    accent: "from-emerald-500/15 to-teal-500/5",
  },
  {
    title: "Non-Blocking Async Jobs",
    description:
      "Background task orchestration processes heavy documents without freezing your browser.",
    icon: Clock,
    span: "md:col-span-1",
    accent: "from-amber-500/15 to-orange-500/5",
  },
  {
    title: "Keyboard-First Study Studio",
    description:
      "Navigate cards with Left/Right arrows, press Space to flip, switch between Slideshow and Grid views, or export your deck anytime.",
    icon: Keyboard,
    span: "md:col-span-2",
    accent: "from-sky-500/15 to-violet-500/5",
  },
]

const FAQS = [
  {
    q: "What kind of PDFs work best?",
    a: "Text-based PDFs such as lecture slides, research papers, study guides, and digital textbooks up to 10MB work best. Scanned image-only PDFs without selectable text are not supported yet.",
  },
  {
    q: "How many flashcards are generated per document?",
    a: "The AI automatically scales the number of cards based on the density and length of your document so every major concept is covered without fluff.",
  },
  {
    q: "Can I export my flashcards?",
    a: "Yes! Once your deck is ready, you can export all generated cards as CSV or JSON directly from the Study Studio toolbar.",
  },
  {
    q: "How long does generation take?",
    a: "Most documents finish in 5 to 20 seconds depending on page count. The status updates automatically as soon as your deck is ready.",
  },
]

export default function UploadSection({ onUpload }) {
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)
  const inputRef = useRef(null)

  function handleFile(file) {
    if (!file) return
    setSelectedFile(file)
    onUpload(file)
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className="relative overflow-hidden">
      {/* Background radial glow + grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[820px] rounded-full bg-violet-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-40 right-[-120px] h-[360px] w-[360px] rounded-full bg-amber-500/10 blur-[120px]" />

      {/* HERO + DROPZONE */}
      <section
        id="generator"
        className="relative mx-auto max-w-5xl px-4 sm:px-6 pt-32 pb-20 sm:pt-40 sm:pb-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200 shadow-[0_0_25px_rgba(139,92,246,0.18)]">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>Powered by Gemini Flash · Instant Active Recall</span>
          </div>

          <h1 className="mt-7 text-4xl sm:text-6xl md:text-[64px] font-semibold tracking-tight text-white leading-[1.08]">
            Turn any PDF into{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-violet-300 via-indigo-200 to-amber-200 bg-clip-text text-transparent">
              study-ready
            </span>{" "}
            flashcards
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed">
            Drop your lecture notes, textbooks, or research papers. Walk away with a structured,
            interactive study deck in seconds.
          </p>
        </motion.div>

        {/* 21st.dev Interactive Dropzone Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mx-auto mt-10 max-w-2xl"
        >
          <div
            onDrop={handleDrop}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={(e) => {
              e.preventDefault()
              setIsDragging(false)
            }}
            onClick={() => inputRef.current?.click()}
            className={cn(
              "group relative cursor-pointer rounded-3xl p-px transition-all duration-300",
              isDragging
                ? "bg-gradient-to-br from-violet-400 via-indigo-400 to-amber-300 shadow-[0_0_50px_rgba(139,92,246,0.3)] scale-[1.01]"
                : "bg-gradient-to-b from-white/15 via-white/5 to-white/10 hover:from-violet-400/50 hover:via-white/10 hover:to-amber-300/30"
            )}
          >
            <div
              className={cn(
                "relative flex flex-col items-center justify-center rounded-[23px] px-6 py-12 sm:py-14 text-center transition-colors",
                isDragging ? "bg-[#111022]" : "bg-[#0b0b12]/95 group-hover:bg-[#0e0e18]"
              )}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf"
                onChange={(e) => handleFile(e.target.files[0])}
                className="hidden"
              />

              <div
                className={cn(
                  "flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-300",
                  isDragging
                    ? "border-violet-400/50 bg-violet-500/20 text-violet-200 scale-110"
                    : "border-white/10 bg-white/[0.04] text-zinc-300 group-hover:border-violet-400/40 group-hover:bg-violet-500/10 group-hover:text-violet-200"
                )}
              >
                {selectedFile ? (
                  <FileText className="h-7 w-7 text-violet-300" />
                ) : (
                  <UploadCloud className="h-7 w-7" />
                )}
              </div>

              <h3 className="mt-5 text-base sm:text-lg font-medium text-white">
                {selectedFile ? selectedFile.name : "Drop your PDF here, or click to browse"}
              </h3>

              <p className="mt-1.5 text-xs sm:text-sm text-zinc-400">
                {selectedFile
                  ? "Starting AI generation..."
                  : "Supports PDF documents up to 10MB · No sign-up required"}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-400">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  Instant Q&amp;A extraction
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-400">
                  <Zap className="h-3 w-3 text-amber-400" />
                  3D Interactive Flip Cards
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-400">
                  <Download className="h-3 w-3 text-violet-400" />
                  CSV &amp; JSON Export
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-white/[0.06]">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400">
            Workflow
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            From dense pages to{" "}
            <span className="font-serif italic font-normal text-violet-300">effortless recall</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative rounded-2xl border border-white/10 bg-[#0d0d15]/80 p-6 hover:border-violet-500/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-zinc-500">{item.step}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* FEATURES BENTO GRID */}
      <section id="features" className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-white/[0.06]">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-300/80">
            Built for Speed
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            Engineered for{" "}
            <span className="font-serif italic font-normal text-amber-200">serious</span>{" "}
            studying
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c14] p-6 sm:p-7 hover:border-white/20 transition-all",
                  feat.span
                )}
              >
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                    feat.accent
                  )}
                />
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-white">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{feat.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section id="faq" className="relative mx-auto max-w-3xl px-4 sm:px-6 py-20 border-t border-white/[0.06]">
        <div className="text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400">FAQ</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Common questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#0d0d15]/90 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left cursor-pointer"
                >
                  <span className="text-sm font-medium text-white">{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-zinc-400 transition-transform duration-200 shrink-0",
                      isOpen && "rotate-180 text-violet-300"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm leading-relaxed text-zinc-400">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
