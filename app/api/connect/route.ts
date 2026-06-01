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

    const { question_id } = await req.json()

    if (!question_id) {
      return NextResponse.json({ error: "Missing question_id" }, { status: 400 })
    }

    // reopen question
    const { error } = await supabase
      .from("questions")
      .update({ status: "open" })
      .eq("id", question_id)

    if (error) {
      return NextResponse.json(
        { error: "Failed to reopen", details: error },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json(
      { error: "Server crash", details: err.message },
      { status: 500 }
    )
  }
}