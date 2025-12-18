"use client"

import { Checkbox } from "@/components/retroui/Checkbox"
import { Label } from "@/components/retroui/Label"

interface SingleChoiceProps {
  question: {
    id: string
    question_text: string
    is_required: boolean
    options: Array<{ id: string; option_text: string }>
  }
  value: string | null
  onChange: (value: string) => void
}

export function SingleChoice({ question, value, onChange }: SingleChoiceProps) {
  return (
    <div className="space-y-3">
      <div className="mb-4">
        <h3 className="text-lg font-bold">
          {question.question_text}
          {question.is_required && <span className="text-red-500"> *</span>}
        </h3>
      </div>
      <div className="space-y-2">
        {question.options.map((option) => (
          <div key={option.id} className="flex items-center space-x-3">
            <Checkbox
              id={option.id}
              checked={value === option.id}
              onCheckedChange={() => onChange(option.id)}
              className="cursor-pointer"
            />
            <Label htmlFor={option.id} className="cursor-pointer text-base">
              {option.option_text}
            </Label>
          </div>
        ))}
      </div>
    </div>
  )
}
