"use client"

import { Checkbox } from "@/components/retroui/Checkbox"
import { Label } from "@/components/retroui/Label"

interface MultipleChoiceProps {
  question: {
    id: string
    question_text: string
    is_required: boolean
    options: Array<{ id: string; option_text: string }>
  }
  value: string[]
  onChange: (value: string[]) => void
}

export function MultipleChoice({ question, value, onChange }: MultipleChoiceProps) {
  const toggleOption = (optionId: string) => {
    if (value.includes(optionId)) {
      onChange(value.filter((id) => id !== optionId))
    } else {
      onChange([...value, optionId])
    }
  }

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
              checked={value.includes(option.id)}
              onCheckedChange={() => toggleOption(option.id)}
            />
            <Label htmlFor={option.id} className="cursor-pointer text-base">
              {option.option_text}
            </Label>
          </div>
        ))}
      </div>
      {question.is_required && value.length === 0 && (
        <input
          type="text"
          required
          className="absolute opacity-0"
          value=""
          onChange={() => {}}
        />
      )}
    </div>
  )
}
