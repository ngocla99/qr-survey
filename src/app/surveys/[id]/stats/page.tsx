import { notFound } from "next/navigation"
import { Header } from "@/components/layout/Header"
import { StatsClient } from "@/components/stats/StatsClient"
import { getPublicStats } from "@/actions/stats"

interface StatsPageProps {
  params: Promise<{ id: string }>
}

export default async function StatsPage({ params }: StatsPageProps) {
  const { id } = await params

  const result = await getPublicStats(id)

  if (!result.success || !result.stats) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <StatsClient
          surveyId={id}
          initialStats={result.stats}
        />
      </main>
    </div>
  )
}
