import { z } from "zod"

export const questionTypeEnum = z.enum(["single_choice", "multiple_choice", "text"])

export type QuestionType = z.infer<typeof questionTypeEnum>

export const optionSchema = z.object({
  option_text: z.string().min(1, "Option text is required"),
  order_index: z.number(),
})

export const questionSchema = z.object({
  question_text: z.string().min(1, "Question text is required"),
  question_type: questionTypeEnum,
  order_index: z.number(),
  is_required: z.boolean().default(true),
  options: z.array(optionSchema).optional(),
})

export const surveySchema = z.object({
  title: z.string().min(1, "Survey title is required").max(200),
  description: z.string().max(1000).optional(),
  questions: z.array(questionSchema).min(1, "At least one question is required"),
})

export type SurveyFormData = z.infer<typeof surveySchema>
export type QuestionFormData = z.infer<typeof questionSchema>
export type OptionFormData = z.infer<typeof optionSchema>
