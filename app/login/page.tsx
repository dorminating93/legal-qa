"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseBrowserClient"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  const signIn = async () => {
    if (!email) return alert("Enter an email")

    setLoading(true)

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    setLoading(false)

    if (error) {
      alert(error.message)
    } else {
      alert("Check your email for the login link")
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />

      <button onClick={signIn} disabled={loading}>
        {loading ? "Sending..." : "Send Magic Link"}
      </button>
    </div>
  )
}