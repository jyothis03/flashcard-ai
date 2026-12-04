import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Menu, X, ArrowUpRight, Layers } from "lucide-react"
import { cn } from "../lib/utils"

const NAV_LINKS = [
  { label: "Generator", href: "#generator" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
]

export default function Navbar({ stage, onReset, cardCount }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function handleNavClick(href) {
    setMobileOpen(false)
    if (stage !== "upload") {
      onReset()
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
      }, 80)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <div
        className={cn(
          "mx-auto max-w-6xl rounded-2xl transition-all duration-300 pointer-events-auto",
          "border backdrop-blur-xl",
          scrolled
            ? "bg-[#0c0c14]/85 border-white/12 shadow-[0_8px_40px_rgba(0,0,0,0.6)]"
            : "bg-[#0c0c14]/55 border-white/8"
        )}
      >
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          {/* Brand */}
          <button
            onClick={() => {
              onReset()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/25 via-indigo-500/20 to-amber-500/20 border border-white/15 shadow-inner">
              <Layers className="h-4 w-4 text-violet-300 group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">
              Flashcard<span className="text-violet-400">AI</span>
            </span>
          </button>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-3.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {stage === "results" && cardCount > 0 ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {cardCount} Cards Ready
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                Gemini Flash
              </span>
            )}

            <button
              onClick={() => {
                onReset()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-white text-zinc-950 px-3.5 py-1.5 text-xs font-semibold hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.12)] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-600" />
              {stage === "results" ? "New Deck" : "Upload PDF"}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-white/10 px-4 pb-4 pt-2"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.05] rounded-lg transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setMobileOpen(false)
                    onReset()
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  className="mt-2 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-white text-zinc-950 px-4 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-violet-600" />
                  {stage === "results" ? "Create New Deck" : "Upload PDF"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
