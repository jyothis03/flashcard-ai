import { useState, useEffect } from "react"
import { AlertCircle, X } from "lucide-react"
import Navbar from "./components/Navbar"
import UploadSection from "./components/UploadSection"
import LoadingState from "./components/LoadingState"
import FlashcardDeck from "./components/FlashcardDeck"
import Footer from "./components/Footer"

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

function App() {
  const [stage, setStage] = useState("upload")
  const [jobId, setJobId] = useState(null)
  const [cards, setCards] = useState([])
  const [fileName, setFileName] = useState("")
  const [error, setError] = useState(null)

  function resetApp() {
    setStage("upload")
    setJobId(null)
    setCards([])
    setFileName("")
    setError(null)
  }

  async function handleUpload(file) {
    setError(null)
    setFileName(file?.name || "")
    setStage("loading")

    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await fetch(`${API_BASE}/api/v1/flashcards/upload`, {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.detail || "Upload failed")
      }

      const data = await response.json()
      setJobId(data.job_id)
    } catch (err) {
      setError(err.message)
      setStage("upload")
    }
  }

  useEffect(() => {
    if (!jobId) return

    const interval = setInterval(async () => {
      try {
        const response = await fetch(`${API_BASE}/api/v1/jobs/status/${jobId}`)
        const data = await response.json()

        if (data.status === "done") {
          clearInterval(interval)
          setCards(data.result.cards)
          setStage("results")
        }

        if (data.status === "error") {
          clearInterval(interval)
          setError(data.detail || "Something went wrong")
          setStage("upload")
        }
      } catch {
        clearInterval(interval)
        setError("Could not reach the server")
        setStage("upload")
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [jobId])

  return (
    <div className="min-h-screen flex flex-col bg-[#07070c] text-zinc-100">
      <Navbar stage={stage} onReset={resetApp} cardCount={cards.length} />

      {error && (
        <div className="fixed top-20 inset-x-0 z-50 mx-auto max-w-xl px-4">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-red-500/30 bg-red-950/90 px-4 py-3 text-xs sm:text-sm text-red-100 shadow-lg backdrop-blur-xl">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={() => setError(null)}
              className="rounded-lg p-1 text-red-300 hover:bg-red-500/20 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {stage === "upload" && <UploadSection onUpload={handleUpload} />}
        {stage === "loading" && <LoadingState fileName={fileName} />}
        {stage === "results" && (
          <FlashcardDeck cards={cards} fileName={fileName} onReset={resetApp} />
        )}
      </main>

      <Footer onReset={resetApp} />
    </div>
  )
}

export default App
