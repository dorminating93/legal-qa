"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseBrowserClient"
import { useRouter } from "next/navigation"

export default function AnswerForm({
  questionId,
}: {
  questionId: string
}) {
  const router = useRouter()
  const [body, setBody] = useState("")
  const [loading, setLoading] = useState(false)

  const submitAnswer = async () => {

    if (!body.trim()) {
      alert("Answer cannot be empty")
      return
    }

    setLoading(true)

    try {
      // ✅ SECURE + CORRECT WAY
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser()

      if (userError || !user) {
        alert("Not logged in or session expired")
        setLoading(false)
        return
      }

      // ✅ INSERT
      const { data, error } = await supabase
        .from("answers")
        .insert({
          question_id: questionId,
          body,
          user_id: user.id,
        })
        .select()


      if (error) {
        alert(error.message)
        setLoading(false)
        return
      }

      setBody("")
      setLoading(false)

      // 🔥 refresh server component
      router.refresh()

      alert("Answer posted!")
    } catch (err) {
      console.error("UNEXPECTED ERROR:", err)
      alert("Unexpected error occurred")
      setLoading(false)
    }
  }

  return (
    <div>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write your answer..."
        style={{ width: "100%", height: 120 }}
      />

      <button
        onClick={submitAnswer}
        disabled={loading}
        style={{
          marginTop: 10,
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        {loading ? "Posting..." : "Post Answer"}
      </button>
    </div>
  )
}