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

  // 📌 QUESTION - Now select connected_answer_id
  const { data: question, error: questionError } = await supabase
    .from("questions")
    .select("id, title, body, status, user_email, connected_answer_id")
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

  // 📌 ANSWERS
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

  // 📌 REORDER ANSWERS - Connected answer first, then others
  let orderedAnswers = answers || []
  if (isClosed && question.connected_answer_id) {
    const connectedAnswer = orderedAnswers.find(
      (a) => a.id === question.connected_answer_id
    )
    const otherAnswers = orderedAnswers.filter(
      (a) => a.id !== question.connected_answer_id
    )
    orderedAnswers = connectedAnswer
      ? [connectedAnswer, ...otherAnswers]
      : orderedAnswers
  }

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1>{question.title}</h1>
      <p>{question.body}</p>

      {orderedAnswers?.map((answer, index) => {
        const isConnectedAnswer =
          isClosed && answer.id === question.connected_answer_id

        return (
          <div
            key={answer.id}
            style={{
              padding: 12,
              marginBottom: 10,
              border: isConnectedAnswer ? "2px solid #28a745" : "1px solid #ddd",
              backgroundColor: isConnectedAnswer ? "#d4edda" : "transparent",
              borderRadius: 8,
              transition: "all 0.3s ease",
            }}
          >
            {isConnectedAnswer && (
              <div
                style={{
                  color: "#28a745",
                  fontWeight: "bold",
                  marginBottom: 8,
                  fontSize: 12,
                  textTransform: "uppercase",
                }}
              >
                ✓ Connected with Lawyer
              </div>
            )}

            <p style={{ margin: "0 0 12px" }}>{answer.body}</p>

            {/* Show user email for connected answer */}
            {isConnectedAnswer && (
              <p style={{ margin: "0 0 8px", fontSize: 12, color: "#6b7280" }}>
                Lawyer: {answer.user_email || "Anonymous"}
              </p>
            )}

            {/* Only show Connect button if question is not closed and user is logged in */}
            {!isClosed && user && (
              <ConnectButton
                questionId={question.id}
                answerId={answer.id}
                userId={user.id}
              />
            )}
          </div>
        )
      })}

      {/* Only show answer form if question is not closed */}
      {!isClosed && <AnswerForm questionId={question.id} />}
    </div>
  )
}