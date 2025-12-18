import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/layout/Header"
import { Button } from "@/components/retroui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"
import { AdminKeyDisplay } from "@/components/survey/AdminKeyDisplay"
import { QRCodeDisplay } from "@/components/survey/QRCodeDisplay"
import { CopyButton } from "@/components/survey/CopyButton"
import { getSurvey } from "@/actions/surveys"

interface SuccessPageProps {
  params: Promise<{ id: string }>
}

export default async function SuccessPage({ params }: SuccessPageProps) {
  const { id } = await params

  const result = await getSurvey(id)

  if (!result.success || !result.survey) {
    notFound()
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  const surveyUrl = `${baseUrl}/s/${id}`
  const statsUrl = `${baseUrl}/surveys/${id}/stats`
  const manageUrl = `${baseUrl}/surveys/${id}/manage`

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl space-y-6">
          {/* Success Message */}
          <Card className="border-4 border-green-500 bg-green-50">
            <CardHeader>
              <CardTitle className="text-2xl">
                🎉 Survey Created Successfully!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg">
                <strong>{result.survey.title}</strong>
              </p>
              {result.survey.description && (
                <p className="mt-2 text-gray-700">{result.survey.description}</p>
              )}
            </CardContent>
          </Card>

          {/* QR Code */}
          <QRCodeDisplay url={surveyUrl} />

          {/* Action Buttons */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>📊 View Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-gray-600">
                  Track responses in real-time with charts and analytics
                </p>
                <Button asChild className="w-full">
                  <Link href={statsUrl}>Go to Stats Dashboard</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>⚙️ Manage Survey</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-gray-600">
                  Edit questions, toggle status, or delete survey
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href={manageUrl}>Manage Survey</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Direct Link */}
          <Card>
            <CardHeader>
              <CardTitle>🔗 Share Your Survey</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-gray-600">Public survey link:</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={surveyUrl}
                  readOnly
                  className="flex-1 rounded border-2 border-gray-300 bg-white p-2 font-mono text-sm"
                />
                <CopyButton text={surveyUrl} />
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button asChild variant="outline">
              <Link href="/">Create Another Survey</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
