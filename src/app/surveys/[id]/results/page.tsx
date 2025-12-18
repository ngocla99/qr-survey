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

          {/* Stats Overview */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-1">
              <QRCodeDisplay url={surveyUrl} title="Scan to Take Survey" />
            </div>
            <div className="md:col-span-2">
              <StatCard
                title="Total Responses"
                value={stats.totalResponses}
                icon="📊"
                description="Total number of people who completed this survey"
              />
            </div>
          </div>

          {/* Questions Stats */}
          <div className="space-y-6">
            {stats.questions.map((question: any, index: number) => (
              <ResponseChart
                key={question.id}
                question={question}
                index={index}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
