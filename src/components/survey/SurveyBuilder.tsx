"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/retroui/Button"
import { Input } from "@/components/retroui/Input"
import { Textarea } from "@/components/retroui/Textarea"
import { Label } from "@/components/retroui/Label"
import { QuestionEditor } from "./QuestionEditor"
import { createSurvey, updateSurvey } from "@/actions/surveys"
import type { SurveyFormData, QuestionFormData } from "@/lib/validations/survey"

interface SurveyBuilderProps {
  initialData?: SurveyFormData & { surveyId?: string }
  mode?: "create" | "edit"
}

export function SurveyBuilder({ initialData, mode = "create" }: SurveyBuilderProps) {
  const router = useRouter()
  const [title, setTitle] = useState(initialData?.title || "")
  const [description, setDescription] = useState(initialData?.description || "")
  const [questions, setQuestions] = useState<QuestionFormData[]>(
    initialData?.questions || [
      {
        question_text: "",
        question_type: "single_choice",
        order_index: 0,
        is_required: true,
        options: [
          { option_text: "", order_index: 0 },
          { option_text: "", order_index: 1 },
        ],
      },
    ]
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question_text: "",
        question_type: "single_choice",
        order_index: questions.length,
        is_required: true,
        options: [
          { option_text: "", order_index: 0 },
          { option_text: "", order_index: 1 },
        ],
      },
    ])
  }

  const updateQuestion = (index: number, updatedQuestion: QuestionFormData) => {
    const newQuestions = [...questions]
    newQuestions[index] = { ...updatedQuestion, order_index: index }
    setQuestions(newQuestions)
  }

  const deleteQuestion = (index: number) => {
    const newQuestions = questions.filter((_, i) => i !== index)
    // Update order indices
    setQuestions(newQuestions.map((q, i) => ({ ...q, order_index: i })))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      // Validate that choice questions have at least 2 options with text
      for (const question of questions) {
        if (
          (question.question_type === "single_choice" ||
            question.question_type === "multiple_choice") &&
          (!question.options ||
            question.options.filter((o) => o.option_text.trim()).length < 2)
        ) {
          throw new Error("Choice questions must have at least 2 options")
        }
      }

      const formData: SurveyFormData = {
        title,
        description,
        questions: questions.map((q, index) => ({
          ...q,
          order_index: index,
          options:
            q.question_type === "text"
              ? undefined
              : q.options?.map((o, i) => ({ ...o, order_index: i })),
        })),
      }

      let result
      if (mode === "edit" && initialData?.surveyId) {
        result = await updateSurvey(
          initialData.surveyId,
          formData
        )
      } else {
        result = await createSurvey(formData)
      }

      if (result.success) {
        if (mode === "create" && result.surveyId) {
          router.push(
            `/surveys/${result.surveyId}/success`
          )
        } else if (mode === "edit" && initialData?.surveyId) {
          router.push(
            `/surveys/${initialData.surveyId}/manage`
          )
        }
      } else {
        setError(result.error || "An error occurred")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="title">Survey Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter survey title..."
            required
            maxLength={200}
          />
        </div>

        <div>
          <Label htmlFor="description">Description (Optional)</Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a description for your survey..."
            maxLength={1000}
            rows={3}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold">Questions</h3>
          <Button type="button" variant="outline" onClick={addQuestion}>
            Add Question
          </Button>
        </div>

        {questions.map((question, index) => (
          <QuestionEditor
            key={index}
            question={question}
            index={index}
            onUpdate={(updated) => updateQuestion(index, updated)}
            onDelete={() => deleteQuestion(index)}
            canDelete={questions.length > 1}
          />
        ))}
      </div>

      {error && (
        <div className="rounded-md border-2 border-red-500 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting} size="lg">
          {isSubmitting
            ? mode === "edit"
              ? "Updating..."
              : "Creating..."
            : mode === "edit"
            ? "Update Survey"
            : "Create Survey"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
