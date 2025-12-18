import { Header } from "@/components/layout/Header"
import { SurveyBuilder } from "@/components/survey/SurveyBuilder"

export default function NewSurveyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-[var(--font-heading)] font-bold">
            Create New Survey
          </h1>
          <p className="text-gray-600">
            Add questions and customize your survey. You'll get a QR code when done.
          </p>
        </div>
        <div className="mx-auto max-w-3xl">
          <SurveyBuilder mode="create" />
        </div>
      </main>
    </div>
  )
}
