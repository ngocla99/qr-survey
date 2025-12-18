"use client"

import React from "react"
import { Button } from "@/components/retroui/Button"
import { Input } from "@/components/retroui/Input"
import { Label } from "@/components/retroui/Label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/retroui/Select"
import { Checkbox } from "@/components/retroui/Checkbox"
import type { QuestionFormData, QuestionType } from "@/lib/validations/survey"

interface QuestionEditorProps {
  question: QuestionFormData
  index: number
  onUpdate: (question: QuestionFormData) => void
  onDelete: () => void
  canDelete: boolean
}

export function QuestionEditor({
  question,
  index,
  onUpdate,
  onDelete,
  canDelete,
}: QuestionEditorProps) {
  const updateQuestion = (updates: Partial<QuestionFormData>) => {
    onUpdate({ ...question, ...updates })
  }

  const addOption = () => {
    const newOptions = [
      ...(question.options || []),
      {
        option_text: "",
        order_index: (question.options?.length || 0),
      },
    ]
    updateQuestion({ options: newOptions })
  }

  const updateOption = (optionIndex: number, text: string) => {
    const newOptions = [...(question.options || [])]
    newOptions[optionIndex] = { ...newOptions[optionIndex], option_text: text }
    updateQuestion({ options: newOptions })
  }

  const deleteOption = (optionIndex: number) => {
    const newOptions = (question.options || []).filter((_, i) => i !== optionIndex)
    updateQuestion({ options: newOptions })
  }

  const showOptions =
    question.question_type === "single_choice" ||
    question.question_type === "multiple_choice"

  return (
    <Card className="mb-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Question {index + 1}</CardTitle>
          {canDelete && (
            <Button variant="outline" size="sm" onClick={onDelete} className="border-red-500 text-red-600 hover:bg-red-50">
              Delete
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor={`question-text-${index}`}>Question Text</Label>
          <Input
            id={`question-text-${index}`}
            value={question.question_text}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateQuestion({ question_text: e.target.value })}
            placeholder="Enter your question..."
            required
          />
        </div>

        <div>
          <Label htmlFor={`question-type-${index}`}>Question Type</Label>
          <Select
            value={question.question_type}
            onValueChange={(value) =>
              updateQuestion({ question_type: value as QuestionType })
            }
          >
            <SelectTrigger id={`question-type-${index}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single_choice">Single Choice</SelectItem>
              <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
              <SelectItem value="text">Text Answer</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id={`required-${index}`}
            checked={question.is_required}
            onCheckedChange={(checked) =>
              updateQuestion({ is_required: checked === true })
            }
          />
          <Label htmlFor={`required-${index}`} className="cursor-pointer">
            Required question
          </Label>
        </div>

        {showOptions && (
          <div className="space-y-2">
            <Label>Options</Label>
            {(question.options || []).map((option, optionIndex) => (
              <div key={optionIndex} className="flex gap-2">
                <Input
                  value={option.option_text}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateOption(optionIndex, e.target.value)}
                  placeholder={`Option ${optionIndex + 1}`}
                  required
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => deleteOption(optionIndex)}
                  disabled={question.options?.length === 1}
                >
                  Remove
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={addOption}>
              Add Option
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
