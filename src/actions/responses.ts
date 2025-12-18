"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

interface AnswerData {
  question_id: string
  text_answer?: string
  selected_options?: string[]
}

export async function submitResponse(
  surveyId: string,
  respondentId: string,
  answers: AnswerData[]
) {
  try {
    const supabase = await createClient()

    // Check if survey is active
    const { data: survey } = await supabase
      .from("surveys")
      .select("is_active")
      .eq("id", surveyId)
      .single()

    if (!survey || !survey.is_active) {
      return { success: false, error: "Survey is not active" }
    }

    // Create response
    const { data: response, error: responseError } = await supabase
      .from("responses")
      .insert({
        survey_id: surveyId,
        respondent_id: respondentId,
      })
      .select()
      .single()

    if (responseError || !response) {
      throw new Error("Failed to create response")
    }

    // Create answers
    const answersToInsert = answers.map((answer) => ({
      response_id: response.id,
      question_id: answer.question_id,
      text_answer: answer.text_answer || null,
      selected_options: answer.selected_options || null,
    }))

    const { error: answersError } = await supabase
      .from("answers")
      .insert(answersToInsert)

    if (answersError) {
      throw new Error("Failed to save answers")
    }

    revalidatePath(`/surveys/${surveyId}/stats`)

    return { success: true, responseId: response.id }
  } catch (error) {
    console.error("Error submitting response:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to submit response",
    }
  }
}
