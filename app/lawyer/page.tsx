import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import Link from "next/link"

export default async function LawyerDashboard() {
  const cookieStore = await cookies()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: () => {},
      },
    }
  )

  const { data: questions } = await supabase
    .from("questions")
    .select("*")
    .eq("status", "open")
    .order("created_at", { ascending: false })

  return (
    <div style={{ padding: 20 }}>
      <h1>Lawyer Dashboard</h1>

      {questions?.map((q) => (
        <Link
          key={q.id}
          href={`/question/${q.id}`}
          style={{ display: "block", marginBottom: 10 }}
        >
          <b>{q.title}</b>
        </Link>
      ))}
    </div>
  )
}