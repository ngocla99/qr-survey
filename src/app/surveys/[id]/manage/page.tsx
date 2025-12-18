import { notFound } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/layout/Header"
import { Button } from "@/components/retroui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"
import { Badge } from "@/components/retroui/Badge"
import { SurveyBuilder } from "@/components/survey/SurveyBuilder"
import { getSurvey } from "@/actions/surveys"
import { ManageActions } from "@/components/survey/ManageActions"

interface ManagePageProps {
  params: Promise<{ id: string }>
}

export default async function ManagePage({ params }: ManagePageProps) {
  const { id } = await params

  const result = await getSurvey(id)

  if (!result.success || !result.survey) {
    notFound()
  }

  const surveyData = {
    title: result.survey.title,
    description: result.survey.description || undefined,
    questions: result.survey.questions.map((q: any) => ({
      question_text: q.question_text,
      question_type: q.question_type,
      order_index: q.order_index,
      is_required: q.is_required,
      options: q.options?.map((o: any) => ({
        option_text: o.option_text,
        order_index: o.order_index,
      })),
    })),
    surveyId: id,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-4xl font-[var(--font-heading)] font-bold">
              Manage Survey
            </h1>
            <div className="flex items-center gap-4">
              <Badge variant={result.survey.is_active ? "default" : "secondary"}>
                {result.survey.is_active ? "Active" : "Inactive"}
              </Badge>
            </div>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link href={`/surveys/${id}/stats`}>View Stats</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/s/${id}`}>View Public Form</Link>
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <ManageActions
              surveyId={id}
              isActive={result.survey.is_active}
            />
          </CardContent>
        </Card>

        {/* Edit Form */}
        <div className="mx-auto max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Edit Survey</CardTitle>
            </CardHeader>
            <CardContent>
              <SurveyBuilder initialData={surveyData} mode="edit" />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
