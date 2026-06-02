"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function ConnectButton({
  questionId,
  answerId,
  userId,
}: {
  questionId: string
  answerId: string
  userId: string
}) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const connect = async () => {
    const confirmed = confirm(
      "Connecting with this lawyer will close this question to new answers. You can reopen it later."
    )

    if (!confirmed) return

    setLoading(true)

    try {
      const res = await fetch("/api/connect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question_id: questionId,
          answer_id: answerId,
          lawyer_id: userId,
        }),
      })

      const text = await res.text()

      let data: any = null
      try {
        data = JSON.parse(text)
      } catch {
        data = null
      }

      if (!res.ok) {
        alert(data?.error || text || "Failed to connect")
        setLoading(false)
        return
      }

      alert("Connected successfully!")
      // Refresh the page data instead of full reload
      router.refresh()
    } catch (err: any) {
      console.error("CONNECT ERROR:", err)
      alert(err?.message || "Network error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={connect}
      disabled={loading}
      style={{
        marginTop: 10,
        padding: "8px 12px",
        borderRadius: 8,
        border: "1px solid #1E3A5F",
        background: loading ? "#ccc" : "#1E3A5F",
        color: "white",
        cursor: "pointer",
        fontSize: 13,
      }}
    >
      {loading ? "Connecting..." : "Connect with this lawyer"}
    </button>
  )
}