"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseBrowserClient"

export default function AuthButtons() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }

    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    window.location.reload()
  }

  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        alignItems: "center",
      }}
    >
      {/* DEBUG USER STATE */}
      <div
        style={{
          fontSize: 13,
          padding: "6px 10px",
          borderRadius: 8,
          background: user ? "#dcfce7" : "#fee2e2",
          color: user ? "#166534" : "#991b1b",
        }}
      >
        {user ? `Logged in: ${user.email}` : "Not logged in"}
      </div>

      {/* ACTION BUTTONS */}
      {user ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <a href="/login">Login</a>
      )}
    </div>
  )
}