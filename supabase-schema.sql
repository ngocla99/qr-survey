-- QR Survey Application Database Schema
-- Run this SQL in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Question type enum
CREATE TYPE question_type AS ENUM ('single_choice', 'multiple_choice', 'text');

-- Surveys table (no user_id - public creation)
CREATE TABLE surveys (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  admin_key TEXT NOT NULL, -- Secret key to manage survey
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Questions table
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  survey_id UUID REFERENCES surveys(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type question_type NOT NULL,
  order_index INTEGER NOT NULL,
  is_required BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Options table (for choice questions)
CREATE TABLE options (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  option_text TEXT NOT NULL,
  order_index INTEGER NOT NULL
);

-- Responses table
CREATE TABLE responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  survey_id UUID REFERENCES surveys(id) ON DELETE CASCADE,
  respondent_id TEXT, -- Anonymous session ID
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- Answers table
CREATE TABLE answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  response_id UUID REFERENCES responses(id) ON DELETE CASCADE,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  text_answer TEXT, -- For text questions
  selected_options UUID[] -- For choice questions
);

-- Enable RLS with public access policies
ALTER TABLE surveys ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE options ENABLE ROW LEVEL SECURITY;
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;

-- Public read/write policies (no auth)
CREATE POLICY "Public read surveys" ON surveys FOR SELECT USING (true);
CREATE POLICY "Public create surveys" ON surveys FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin update surveys" ON surveys FOR UPDATE USING (true);
CREATE POLICY "Admin delete surveys" ON surveys FOR DELETE USING (true);

CREATE POLICY "Public read questions" ON questions FOR SELECT USING (true);
CREATE POLICY "Public manage questions" ON questions FOR ALL USING (true);

CREATE POLICY "Public read options" ON options FOR SELECT USING (true);
CREATE POLICY "Public manage options" ON options FOR ALL USING (true);

CREATE POLICY "Public submit responses" ON responses FOR INSERT WITH CHECK (true);
CREATE POLICY "Public read responses" ON responses FOR SELECT USING (true);

CREATE POLICY "Public submit answers" ON answers FOR INSERT WITH CHECK (true);
CREATE POLICY "Public read answers" ON answers FOR SELECT USING (true);

-- Enable realtime for responses table (for live stats)
ALTER PUBLICATION supabase_realtime ADD TABLE responses;
ALTER PUBLICATION supabase_realtime ADD TABLE answers;

-- Indexes for better performance
CREATE INDEX idx_questions_survey_id ON questions(survey_id);
CREATE INDEX idx_options_question_id ON options(question_id);
CREATE INDEX idx_responses_survey_id ON responses(survey_id);
CREATE INDEX idx_answers_response_id ON answers(response_id);
CREATE INDEX idx_answers_question_id ON answers(question_id);
