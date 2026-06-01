"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseBrowserClient"

export default function AskPage() {
  const router = useRouter()

  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [loading, setLoading] = useState(false)

  // ✅ Protect route (redirect if not logged in)
  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/login")
      }
    }

    checkUser()
  }, [router])

  const submit = async () => {
    if (!title.trim() || !body.trim()) {
      alert("Please fill in both title and body")
      return
    }

    setLoading(true)

    // Get current user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      alert("You must be logged in to ask a question")
      setLoading(false)
      return
    }

    // Insert into Supabase
    const { data, error } = await supabase
      .from("questions")
      .insert({
        title,
        body,
        user_id: user.id,
        user_email: user.email,
      })
      .select()
      .single()

    setLoading(false)

    if (error) {
      alert(error.message)
      return
    }

    // Redirect to question page
    router.push(`/question/${data.id}`)
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
      <h1>Ask a Question</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "8px",
        }}
      />

      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        style={{
          width: "100%",
          height: "150px",
          padding: "8px",
        }}
      />

      <button
        onClick={submit}
        disabled={loading || !title.trim() || !body.trim()}
        style={{
          marginTop: "10px",
          padding: "10px 15px",
        }}
      >
        {loading ? "Posting..." : "Submit Question"}
      </button>
    </div>
  )
}