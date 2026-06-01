"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function ReopenButton({
  questionId,
}: {
  questionId: string
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const reopen = async () => {
    setLoading(true)

    const res = await fetch("/api/reopen", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question_id: questionId }),
    })

    if (!res.ok) {
      alert("Failed to reopen")
      setLoading(false)
      return
    }

    router.refresh()
    setLoading(false)
  }

  return (
    <button onClick={reopen} disabled={loading}>
      {loading ? "Reopening..." : "Reopen Question"}
    </button>
  )
}