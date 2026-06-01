import { createClient } from "@/lib/supabaseServer"
import AnswerForm from "@/components/AnswerForm"
import ConnectButton from "@/components/ConnectButton"

export const dynamic = "force-dynamic"

export default async function QuestionPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  if (!id) {
    return <div>Invalid question URL</div>
  }

  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // 📌 QUESTION
  const { data: question, error: questionError } = await supabase
    .from("questions")
    .select("id, title, body, status, user_email")
    .eq("id", id)
    .maybeSingle()

  if (questionError) {
    return (
      <div>
        <h3>Question error</h3>
        <pre>{JSON.stringify(questionError, null, 2)}</pre>
      </div>
    )
  }

  if (!question) {
    return <div>Question not found</div>
  }

  // 📌 ANSWERS (NOW FULL DEBUG MODE)
  const { data: answers, error: answersError } = await supabase
    .from("answers")
    .select("*")
    .eq("question_id", id)
    .order("created_at", { ascending: true })

  if (answersError) {
    return (
      <div>
        <h3>Answers error (REAL CAUSE)</h3>
        <pre>{JSON.stringify(answersError, null, 2)}</pre>
      </div>
    )
  }

  const isClosed = question.status === "connected"

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1>{question.title}</h1>
      <p>{question.body}</p>

      {answers?.map((answer) => (
        <div
          key={answer.id}
          style={{
            padding: 12,
            marginBottom: 10,
            border: "1px solid #ddd",
          }}
        >
          <p>{answer.body}</p>

          {!isClosed && user && (
            <ConnectButton
              questionId={question.id}
              answerId={answer.id}
              userId={user.id}
            />
          )}
        </div>
      ))}

      {!isClosed && <AnswerForm questionId={question.id} />}
    </div>
  )
}