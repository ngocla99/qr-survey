"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/retroui/Button"
import { Card, CardContent } from "@/components/retroui/Card"
import { SingleChoice } from "./SingleChoice"
import { MultipleChoice } from "./MultipleChoice"
import { TextQuestion } from "./TextQuestion"
import { submitResponse } from "@/actions/responses"

interface Question {
  id: string
  question_text: string
  question_type: "single_choice" | "multiple_choice" | "text"
  is_required: boolean
  options: Array<{ id: string; option_text: string; order_index: number }>
}

interface SurveyFormProps {
  survey: {
    id: string
    title: string
    description: string | null
    questions: Question[]
  }
}

export function SurveyForm({ survey }: SurveyFormProps) {
  const router = useRouter()
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [respondentId, setRespondentId] = useState<string>("")

  useEffect(() => {
    // Generate or retrieve respondent ID from localStorage
    let id = localStorage.getItem("respondent_id")
    if (!id) {
      id = `respondent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem("respondent_id", id)
    }
    setRespondentId(id)
  }, [])

  const updateAnswer = (questionId: string, value: any) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      // Validate required questions
      for (const question of survey.questions) {
        if (question.is_required) {
          const answer = answers[question.id]
          if (
            !answer ||
            (Array.isArray(answer) && answer.length === 0) ||
            (typeof answer === "string" && answer.trim() === "")
          ) {
            throw new Error(`Please answer all required questions`)
          }
        }
      }

      // Format answers for submission
      const formattedAnswers = survey.questions.map((question) => {
        const answer = answers[question.id]

        if (question.question_type === "text") {
          return {
            question_id: question.id,
            text_answer: answer || "",
          }
        } else {
          return {
            question_id: question.id,
            selected_options: Array.isArray(answer) ? answer : [answer],
          }
        }
      })

      const result = await submitResponse(survey.id, respondentId, formattedAnswers)

      if (result.success) {
        // Show success message
        router.push(`/s/${survey.id}/thank-you`)
      } else {
        setError(result.error || "Failed to submit response")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {survey.questions.map((question, index) => (
        <Card key={question.id}>
          <CardContent className="pt-6">
            {question.question_type === "single_choice" && (
              <SingleChoice
                question={question}
                value={answers[question.id] || null}
                onChange={(value) => updateAnswer(question.id, value)}
              />
            )}
            {question.question_type === "multiple_choice" && (
              <MultipleChoice
                question={question}
                value={answers[question.id] || []}
                onChange={(value) => updateAnswer(question.id, value)}
              />
            )}
            {question.question_type === "text" && (
              <TextQuestion
                question={question}
                value={answers[question.id] || ""}
                onChange={(value) => updateAnswer(question.id, value)}
              />
            )}
          </CardContent>
        </Card>
      ))}

      {error && (
        <div className="rounded-md border-2 border-red-500 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
        {isSubmitting ? "Submitting..." : "Submit Survey"}
      </Button>
    </form>
  )
}
