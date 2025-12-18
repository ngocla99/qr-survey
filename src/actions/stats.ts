"use server"

import { createClient } from "@/lib/supabase/server"

export async function getStats(surveyId: string, adminKey: string) {
  try {
    const supabase = await createClient()

    // Verify admin access
    const { data: survey } = await supabase
      .from("surveys")
      .select("*")
      .eq("id", surveyId)
      .single()

    if (!survey || survey.admin_key !== adminKey) {
      return { success: false, error: "Unauthorized" }
    }

    // Get total responses
    const { count: totalResponses } = await supabase
      .from("responses")
      .select("*", { count: "exact", head: true })
      .eq("survey_id", surveyId)

    // Get questions with options
    const { data: questions } = await supabase
      .from("questions")
      .select("*")
      .eq("survey_id", surveyId)
      .order("order_index")

    if (!questions) {
      return { success: false, error: "Failed to fetch questions" }
    }

    // Get options and answers for each question
    const questionStats = await Promise.all(
      questions.map(async (question) => {
        // Get options for choice questions
        const { data: options } = await supabase
          .from("options")
          .select("*")
          .eq("question_id", question.id)
          .order("order_index")

        // Get all answers for this question
        const { data: answers } = await supabase
          .from("answers")
          .select("*")
          .eq("question_id", question.id)

        // Calculate statistics based on question type
        if (question.question_type === "text") {
          return {
            ...question,
            options: [],
            textAnswers: (answers || []).map((a) => a.text_answer).filter(Boolean),
          }
        } else {
          // For choice questions, count selections for each option
          const optionCounts = new Map<string, number>()
          options?.forEach((option) => {
            optionCounts.set(option.id, 0)
          })

          answers?.forEach((answer) => {
            const selectedOptions = answer.selected_options || []
            selectedOptions.forEach((optionId: string) => {
              const current = optionCounts.get(optionId) || 0
              optionCounts.set(optionId, current + 1)
            })
          })

          const optionsWithCounts = (options || []).map((option) => ({
            ...option,
            count: optionCounts.get(option.id) || 0,
            percentage:
              totalResponses && totalResponses > 0
                ? Math.round((optionCounts.get(option.id) || 0) / totalResponses * 100)
                : 0,
          }))

          return {
            ...question,
            options: optionsWithCounts,
            textAnswers: [],
          }
        }
      })
    )

    return {
      success: true,
      stats: {
        surveyTitle: survey.title,
        totalResponses: totalResponses || 0,
        questions: questionStats,
      },
    }
  } catch (error) {
    console.error("Error fetching stats:", error)
    return { success: false, error: "Failed to fetch statistics" }
  }
}

export async function getPublicStats(surveyId: string) {
  try {
    const supabase = await createClient()

    // Get survey info
    const { data: survey } = await supabase
      .from("surveys")
      .select("*")
      .eq("id", surveyId)
      .eq("is_active", true)
      .single()

    if (!survey) {
      return { success: false, error: "Survey not found" }
    }

    // Get total responses
    const { count: totalResponses } = await supabase
      .from("responses")
      .select("*", { count: "exact", head: true })
      .eq("survey_id", surveyId)

    // Get questions with options
    const { data: questions } = await supabase
      .from("questions")
      .select("*")
      .eq("survey_id", surveyId)
      .order("order_index")

    if (!questions) {
      return { success: false, error: "Failed to fetch questions" }
    }

    // Get options and answers for each question
    const questionStats = await Promise.all(
      questions.map(async (question) => {
        // Get options for choice questions
        const { data: options } = await supabase
          .from("options")
          .select("*")
          .eq("question_id", question.id)
          .order("order_index")

        // Get all answers for this question
        const { data: answers } = await supabase
          .from("answers")
          .select("*")
          .eq("question_id", question.id)

        // Calculate statistics based on question type
        if (question.question_type === "text") {
          return {
            ...question,
            options: [],
            textAnswers: (answers || []).map((a) => a.text_answer).filter(Boolean),
          }
        } else {
          // For choice questions, count selections for each option
          const optionCounts = new Map<string, number>()
          options?.forEach((option) => {
            optionCounts.set(option.id, 0)
          })

          answers?.forEach((answer) => {
            const selectedOptions = answer.selected_options || []
            selectedOptions.forEach((optionId: string) => {
              const current = optionCounts.get(optionId) || 0
              optionCounts.set(optionId, current + 1)
            })
          })

          const optionsWithCounts = (options || []).map((option) => ({
            ...option,
            count: optionCounts.get(option.id) || 0,
            percentage:
              totalResponses && totalResponses > 0
                ? Math.round((optionCounts.get(option.id) || 0) / totalResponses * 100)
                : 0,
          }))

          return {
            ...question,
            options: optionsWithCounts,
            textAnswers: [],
          }
        }
      })
    )

    return {
      success: true,
      stats: {
        surveyTitle: survey.title,
        totalResponses: totalResponses || 0,
        questions: questionStats,
      },
    }
  } catch (error) {
    console.error("Error fetching public stats:", error)
    return { success: false, error: "Failed to fetch statistics" }
  }
}
