import { notFound } from "next/navigation"
import { Header } from "@/components/layout/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"
import { StatCard } from "@/components/stats/StatCard"
import { ResponseChart } from "@/components/stats/ResponseChart"
import { QRCodeDisplay } from "@/components/survey/QRCodeDisplay"
import { getPublicStats } from "@/actions/stats"

interface ResultsPageProps {
  params: Promise<{ id: string }>
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { id } = await params
  const result = await getPublicStats(id)

  if (!result.success || !result.stats) {
    notFound()
  }

  const { stats } = result
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  const surveyUrl = `${baseUrl}/s/${id}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="mb-2 text-4xl font-bold">{stats.surveyTitle}</h1>
            <p className="text-lg text-gray-600">Public Results</p>
          </div>

          {/* QR Code */}
          <QRCodeDisplay url={surveyUrl} title="Scan to Take Survey" />

          {/* Total Responses */}
          <StatCard
            title="Total Responses"
            value={stats.totalResponses}
            icon="📊"
          />

          {/* Questions Stats */}
          <div className="space-y-6">
            {stats.questions.map((question: any, index: number) => (
              <Card key={question.id}>
                <CardHeader>
                  <CardTitle>
                    Question {index + 1}: {question.question_text}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {question.question_type === "text" ? (
                    <div className="space-y-2">
                      <p className="font-semibold text-gray-700">
                        Responses ({question.textAnswers.length}):
                      </p>
                      {question.textAnswers.length > 0 ? (
                        <div className="max-h-96 space-y-2 overflow-y-auto">
                          {question.textAnswers.map((answer: string, idx: number) => (
                            <div
                              key={idx}
                              className="rounded border-2 border-gray-200 bg-white p-3"
                            >
                              {answer}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500">No responses yet</p>
                      )}
                    </div>
                  ) : (
                    <ResponseChart
                      question={question.question_text}
                      options={question.options}
                    />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
