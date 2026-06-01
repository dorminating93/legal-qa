import Link from "next/link"
import { createClient } from "@/lib/supabaseServer"
import AuthButtons from "@/components/AuthButtons"
import QuestionCard from "@/components/QuestionCard"

export default async function HomePage() {
  const supabase = await createClient()

  const { data: questions } = await supabase
    .from("questions")
    .select("id, title, body, user_email, created_at")
    .order("created_at", { ascending: false })

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 30 }}>
      <AuthButtons />

      <h1>Latest Questions</h1>

      <Link href="/ask">
        <button>Ask Question</button>
      </Link>

      <div style={{ marginTop: 20 }}>
        {questions?.map((q) => (
          <QuestionCard key={q.id} q={q} />
        ))}
      </div>
    </div>
  )
}