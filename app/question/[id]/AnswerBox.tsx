"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"

export default function AnswerBox({
  questionId,
}: {
  questionId: string
}) {
  const [body, setBody] = useState("")
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    if (!body.trim()) return

    setLoading(true)

    const { error } = await supabase.from("answers").insert({
      question_id: questionId,
      body,
    })

    setLoading(false)

    if (error) {
      alert(error.message)
      return
    }

    setBody("")
    window.location.reload()
  }

  return (
    <div>
      <h3>Post an Answer</h3>

      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button onClick={submit} disabled={loading}>
        {loading ? "Posting..." : "Submit Answer"}
      </button>
    </div>
  )
}