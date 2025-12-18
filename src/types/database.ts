export type QuestionType = 'single_choice' | 'multiple_choice' | 'text'

export interface Database {
  public: {
    Tables: {
      surveys: {
        Row: {
          id: string
          title: string
          description: string | null
          is_active: boolean
          admin_key: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          is_active?: boolean
          admin_key: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          is_active?: boolean
          admin_key?: string
          created_at?: string
          updated_at?: string
        }
      }
      questions: {
        Row: {
          id: string
          survey_id: string
          question_text: string
          question_type: QuestionType
          order_index: number
          is_required: boolean
          created_at: string
        }
        Insert: {
          id?: string
          survey_id: string
          question_text: string
          question_type: QuestionType
          order_index: number
          is_required?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          survey_id?: string
          question_text?: string
          question_type?: QuestionType
          order_index?: number
          is_required?: boolean
          created_at?: string
        }
      }
      options: {
        Row: {
          id: string
          question_id: string
          option_text: string
          order_index: number
        }
        Insert: {
          id?: string
          question_id: string
          option_text: string
          order_index: number
        }
        Update: {
          id?: string
          question_id?: string
          option_text?: string
          order_index?: number
        }
      }
      responses: {
        Row: {
          id: string
          survey_id: string
          respondent_id: string | null
          submitted_at: string
        }
        Insert: {
          id?: string
          survey_id: string
          respondent_id?: string | null
          submitted_at?: string
        }
        Update: {
          id?: string
          survey_id?: string
          respondent_id?: string | null
          submitted_at?: string
        }
      }
      answers: {
        Row: {
          id: string
          response_id: string
          question_id: string
          text_answer: string | null
          selected_options: string[] | null
        }
        Insert: {
          id?: string
          response_id: string
          question_id: string
          text_answer?: string | null
          selected_options?: string[] | null
        }
        Update: {
          id?: string
          response_id?: string
          question_id?: string
          text_answer?: string | null
          selected_options?: string[] | null
        }
      }
    }
  }
}
