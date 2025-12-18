"use client"

import React from "react"
import { Textarea } from "@/components/retroui/Textarea"
import { Label } from "@/components/retroui/Label"

interface TextQuestionProps {
  question: {
    id: string
    question_text: string
    is_required: boolean
  }
  value: string
  onChange: (value: string) => void
}

export function TextQuestion({ question, value, onChange }: TextQuestionProps) {
  return (
    <div className="space-y-3">
      <Label htmlFor={question.id} className="text-lg font-bold">
        {question.question_text}
        {question.is_required && <span className="text-red-500"> *</span>}
      </Label>
      <Textarea
        id={question.id}
        value={value}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        required={question.is_required}
        placeholder="Type your answer here..."
        rows={4}
      />
    </div>
  )
}
