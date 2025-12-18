"use server"

import { createClient } from "@/lib/supabase/server"
import { surveySchema, type SurveyFormData } from "@/lib/validations/survey"
import { revalidatePath } from "next/cache"
import { v4 as uuidv4 } from "uuid"

export async function createSurvey(formData: SurveyFormData) {
  try {
    // Validate input
    const validatedData = surveySchema.parse(formData)
    
    const supabase = await createClient()
    
    // Generate admin key
    const adminKey = uuidv4()
    
    // Create survey
    const { data: survey, error: surveyError } = await supabase
      .from("surveys")
      .insert({
        title: validatedData.title,
        description: validatedData.description || null,
        admin_key: adminKey,
      })
      .select()
      .single()
    
    if (surveyError || !survey) {
      throw new Error(surveyError?.message || "Failed to create survey")
    }
    
    // Create questions and options
    for (const question of validatedData.questions) {
      const { data: createdQuestion, error: questionError } = await supabase
        .from("questions")
        .insert({
          survey_id: survey.id,
          question_text: question.question_text,
          question_type: question.question_type,
          order_index: question.order_index,
          is_required: question.is_required,
        })
        .select()
        .single()
      
      if (questionError || !createdQuestion) {
        throw new Error("Failed to create question")
      }
      
      // Create options for choice questions
      if (
        (question.question_type === "single_choice" || 
         question.question_type === "multiple_choice") &&
        question.options &&
        question.options.length > 0
      ) {
        const optionsToInsert = question.options.map((option) => ({
          question_id: createdQuestion.id,
          option_text: option.option_text,
          order_index: option.order_index,
        }))
        
        const { error: optionsError } = await supabase
          .from("options")
          .insert(optionsToInsert)
        
        if (optionsError) {
          throw new Error("Failed to create options")
        }
      }
    }
    
    revalidatePath("/")
    
    return {
      success: true,
      surveyId: survey.id,
      adminKey,
    }
  } catch (error) {
    console.error("Error creating survey:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create survey",
    }
  }
}

export async function getSurvey(surveyId: string) {
  try {
    const supabase = await createClient()
    
    // Fetch survey
    const { data: survey, error: surveyError } = await supabase
      .from("surveys")
      .select("*")
      .eq("id", surveyId)
      .single()
    
    if (surveyError || !survey) {
      return { success: false, error: "Survey not found" }
    }
    
    // Fetch questions
    const { data: questions, error: questionsError } = await supabase
      .from("questions")
      .select("*")
      .eq("survey_id", surveyId)
      .order("order_index")
    
    if (questionsError) {
      return { success: false, error: "Failed to fetch questions" }
    }
    
    // Fetch options for each question
    const questionsWithOptions = await Promise.all(
      (questions || []).map(async (question) => {
        const { data: options } = await supabase
          .from("options")
          .select("*")
          .eq("question_id", question.id)
          .order("order_index")
        
        return {
          ...question,
          options: options || [],
        }
      })
    )
    
    return {
      success: true,
      survey: {
        ...survey,
        questions: questionsWithOptions,
      },
    }
  } catch (error) {
    console.error("Error fetching survey:", error)
    return {
      success: false,
      error: "Failed to fetch survey",
    }
  }
}

export async function updateSurvey(
  surveyId: string,
  formData: SurveyFormData
) {
  try {
    const supabase = await createClient()
    
    // Validate input
    const validatedData = surveySchema.parse(formData)
    
    // Update survey
    const { error: updateError } = await supabase
      .from("surveys")
      .update({
        title: validatedData.title,
        description: validatedData.description || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", surveyId)
    
    if (updateError) {
      throw new Error("Failed to update survey")
    }
    
    // Delete existing questions and options (cascade will handle options)
    await supabase.from("questions").delete().eq("survey_id", surveyId)
    
    // Recreate questions and options
    for (const question of validatedData.questions) {
      const { data: createdQuestion, error: questionError } = await supabase
        .from("questions")
        .insert({
          survey_id: surveyId,
          question_text: question.question_text,
          question_type: question.question_type,
          order_index: question.order_index,
          is_required: question.is_required,
        })
        .select()
        .single()
      
      if (questionError || !createdQuestion) {
        throw new Error("Failed to create question")
      }
      
      if (
        (question.question_type === "single_choice" || 
         question.question_type === "multiple_choice") &&
        question.options &&
        question.options.length > 0
      ) {
        const optionsToInsert = question.options.map((option) => ({
          question_id: createdQuestion.id,
          option_text: option.option_text,
          order_index: option.order_index,
        }))
        
        await supabase.from("options").insert(optionsToInsert)
      }
    }
    
    revalidatePath(`/surveys/${surveyId}`)
    
    return { success: true }
  } catch (error) {
    console.error("Error updating survey:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update survey",
    }
  }
}

export async function deleteSurvey(surveyId: string) {
  try {
    const supabase = await createClient()
    
    // Delete survey (cascade will handle questions, options, responses, answers)
    const { error } = await supabase
      .from("surveys")
      .delete()
      .eq("id", surveyId)
    
    if (error) {
      throw new Error("Failed to delete survey")
    }
    
    revalidatePath("/")
    
    return { success: true }
  } catch (error) {
    console.error("Error deleting survey:", error)
    return { success: false, error: "Failed to delete survey" }
  }
}

export async function toggleSurveyStatus(surveyId: string, isActive: boolean) {
  try {
    const supabase = await createClient()
    
    const { error } = await supabase
      .from("surveys")
      .update({ is_active: isActive })
      .eq("id", surveyId)
    
    if (error) {
      throw new Error("Failed to update survey status")
    }
    
    revalidatePath(`/surveys/${surveyId}`)
    
    return { success: true }
  } catch (error) {
    return { success: false, error: "Failed to update survey status" }
  }
}

export async function getPublicSurveys() {
  try {
    const supabase = await createClient()
    
    const { data: surveys, error } = await supabase
      .from("surveys")
      .select(`
        id,
        title,
        description,
        is_active,
        created_at,
        questions (
          id
        )
      `)
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(20)
    
    if (error) {
      throw new Error(error.message)
    }
    
    return {
      success: true,
      surveys: surveys?.map(survey => ({
        ...survey,
        questionCount: survey.questions?.length || 0
      })) || []
    }
  } catch (error) {
    console.error("Error fetching surveys:", error)
    return {
      success: false,
      surveys: [],
      error: error instanceof Error ? error.message : "Failed to fetch surveys"
    }
  }
}
