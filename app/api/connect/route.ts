import { createClient } from "@/lib/supabaseServer"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { question_id, answer_id } = await req.json()

    if (!question_id || !answer_id) {
      return NextResponse.json(
        { error: "Missing question_id or answer_id" },
        { status: 400 }
      )
    }

    // Verify the answer belongs to this question
    const { data: answer, error: answerError } = await supabase
      .from("answers")
      .select("id")
      .eq("id", answer_id)
      .eq("question_id", question_id)
      .maybeSingle()

    if (answerError || !answer) {
      return NextResponse.json(
        { error: "Answer not found or doesn't belong to this question" },
        { status: 404 }
      )
    }

    // Update question: set status to "connected" and store the answer_id
    const { error } = await supabase
      .from("questions")
      .update({
        status: "connected",
        connected_answer_id: answer_id,
      })
      .eq("id", question_id)

    if (error) {
      return NextResponse.json(
        { error: "Failed to connect", details: error },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, connected_answer_id: answer_id })
  } catch (err: any) {
    return NextResponse.json(
      { error: "Server crash", details: err.message },
      { status: 500 }
    )
  }
}