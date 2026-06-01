"use client"

import { useState } from "react"
import Link from "next/link"

export default function QuestionCard({ q }: { q: any }) {
  const [hover, setHover] = useState(false)

  const formatDate = (date: string) => {
    const d = new Date(date)
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <Link href={`/question/${q.id}`} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          background: "#fff",
          padding: 20,
          border: "1px solid #E5E7EB",
          borderRadius: 12,
          marginBottom: 16,
          cursor: "pointer",
          transition: "all 0.15s ease",
          boxShadow: hover
            ? "0 4px 12px rgba(0,0,0,0.08)"
            : "none",
          transform: hover ? "translateY(-2px)" : "translateY(0)",
        }}
      >
        <h3 style={{ margin: "0 0 10px", color: "#1E3A5F" }}>
          {q.title}
        </h3>

        <p style={{ margin: "0 0 12px", color: "#4b5563" }}>
          {q.body?.length > 140 ? q.body.slice(0, 140) + "..." : q.body}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 13,
            color: "#6b7280",
          }}
        >
          <span>{q.user_email || "Anonymous"}</span>
          <span>{formatDate(q.created_at)}</span>
        </div>
      </div>
    </Link>
  )
}