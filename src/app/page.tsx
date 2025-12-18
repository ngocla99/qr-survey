import Link from "next/link"
import { Button } from "@/components/retroui/Button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/retroui/Card"
import { Header } from "@/components/layout/Header"
import { getPublicSurveys } from "@/actions/surveys"

export default async function HomePage() {
  const { surveys } = await getPublicSurveys()
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-6 text-6xl font-[var(--font-heading)] font-bold text-black">
            Create Surveys with QR Codes
          </h1>
          <p className="mb-8 text-xl text-gray-700">
            Build custom surveys, share via QR codes, and get real-time statistics.
            <br />
            No sign-up required. Simple, fast, and free.
          </p>
          <Button asChild size="lg" className="text-lg">
            <Link href="/surveys/new">
              🚀 Create Your First Survey
            </Link>
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📝</span>
                Easy Survey Builder
              </CardTitle>
              <CardDescription>
                Create surveys with single choice, multiple choice, and text questions in minutes.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📱</span>
                QR Code Sharing
              </CardTitle>
              <CardDescription>
                Generate QR codes instantly. Share your surveys anywhere, anytime.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Live Statistics
              </CardTitle>
              <CardDescription>
                Watch responses come in real-time with beautiful charts and breakdowns.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* How It Works */}
        <div className="mt-16">
          <h2 className="mb-8 text-center text-4xl font-[var(--font-heading)] font-bold">
            How It Works
          </h2>
          <div className="grid gap-6 md:grid-cols-4">
            <div className="text-center">
              <div className="mb-4 text-4xl">1️⃣</div>
              <h3 className="mb-2 text-xl font-bold">Create</h3>
              <p className="text-gray-600">
                Build your survey with custom questions
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl">2️⃣</div>
              <h3 className="mb-2 text-xl font-bold">Share</h3>
              <p className="text-gray-600">
                Download QR code and share anywhere
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl">3️⃣</div>
              <h3 className="mb-2 text-xl font-bold">Collect</h3>
              <p className="text-gray-600">
                People scan and answer your questions
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl">4️⃣</div>
              <h3 className="mb-2 text-xl font-bold">Analyze</h3>
              <p className="text-gray-600">
                View live stats and insights instantly
              </p>
            </div>
          </div>
        </div>

        {/* Public Surveys List */}
        {surveys.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-8 text-center text-4xl font-[var(--font-heading)] font-bold">
              Available Surveys
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {surveys.map((survey) => (
                <Card key={survey.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl">{survey.title}</CardTitle>
                    {survey.description && (
                      <CardDescription className="line-clamp-2">
                        {survey.description}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="font-semibold">📋 Questions:</span>
                        <span>{survey.questionCount}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="font-semibold">📅 Created:</span>
                        <span>{new Date(survey.created_at).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                          ✓ Active
                        </span>
                      </div>
                    </div>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/surveys/${survey.id}/results`}>
                        📊 View Statistics
                      </Link>
                    </Button>
                    <p className="text-xs text-gray-500 italic text-center">
                      📱 Scan QR code to participate
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t-4 border-black bg-white py-8 text-center">
        <p className="text-gray-600">
          Built with Next.js, Supabase, and RetroUI
        </p>
      </footer>
    </div>
  )
}
