import { notFound } from "next/navigation"
import { getSurvey } from "@/actions/surveys"
import { SurveyForm } from "@/components/survey/SurveyForm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"
import { Badge } from "@/components/retroui/Badge"

interface PublicSurveyPageProps {
  params: Promise<{ surveyId: string }>
}

export default async function PublicSurveyPage({ params }: PublicSurveyPageProps) {
  const { surveyId } = await params

  const result = await getSurvey(surveyId)

  if (!result.success || !result.survey) {
    notFound()
  }

  if (!result.survey.is_active) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Survey Inactive</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              This survey is currently inactive and not accepting responses.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
      <main className="container mx-auto max-w-2xl px-4">
        <Card className="mb-6 border-4 border-black">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <CardTitle className="text-3xl font-[var(--font-heading)]">
                  {result.survey.title}
                </CardTitle>
                {result.survey.description && (
                  <p className="mt-2 text-gray-600">{result.survey.description}</p>
                )}
              </div>
              <Badge variant="default">Active</Badge>
            </div>
          </CardHeader>
        </Card>

        <SurveyForm survey={result.survey} />
      </main>
    </div>
  )
}
