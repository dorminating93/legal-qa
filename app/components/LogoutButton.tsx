"use client"

import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseBrowserClient"

export default function LogoutButton() {
  const router = useRouter()

  const logout = async () => {
    await supabase.auth.signOut()
    router.push("/login")
  }

  return (
    <button onClick={logout} style={{ marginBottom: 20 }}>
      Logout
    </button>
  )
}