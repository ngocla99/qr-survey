"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/retroui/Button"
import { StatCard } from "@/components/stats/StatCard"
import { ResponseChart } from "@/components/stats/ResponseChart"
import { LiveIndicator } from "@/components/stats/LiveIndicator"
import { useRealtimeStats } from "@/hooks/useRealtimeStats"
import { getPublicStats } from "@/actions/stats"

interface StatsData {
  surveyTitle: string
  totalResponses: number
  questions: any[]
}

interface StatsClientProps {
  surveyId: string
  initialStats: StatsData
  adminKey?: string
}

export function StatsClient({ surveyId, initialStats, adminKey }: StatsClientProps) {
  const router = useRouter()
  const [stats, setStats] = useState<StatsData>(initialStats)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const refreshStats = async () => {
    setIsRefreshing(true)
    const result = await getPublicStats(surveyId)
    if (result.success && result.stats) {
      setStats(result.stats)
    }
    setIsRefreshing(false)
  }

  const { isLive } = useRealtimeStats(surveyId, refreshStats)

  return (
    <div className="space-y-6">
      {/* Header with Live Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-[var(--font-heading)] font-bold">
            {stats.surveyTitle}
          </h1>
          <p className="text-gray-600">Real-time Statistics Dashboard</p>
        </div>
        <div className="flex items-center gap-4">
          <LiveIndicator isLive={isLive} />
          <Button
            variant="outline"
            onClick={refreshStats}
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
      </div>

      {/* Total Responses Card */}
      <StatCard
        title="Total Responses"
        value={stats.totalResponses}
        icon="📊"
        description="Number of people who completed this survey"
      />

      {/* Question Statistics */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Question Breakdown</h2>
        {stats.questions.map((question) => (
          <ResponseChart key={question.id} question={question} />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        {adminKey && (
          <Button asChild variant="outline">
            <Link href={`/surveys/${surveyId}/manage?key=${adminKey}`}>
              Manage Survey
            </Link>
          </Button>
        )}
        <Button asChild variant="outline">
          <Link href={`/s/${surveyId}`}>
            View Public Form
          </Link>
        </Button>
        {adminKey && (
          <Button asChild variant="outline">
            <Link href={`/surveys/${surveyId}/success?key=${adminKey}`}>
              View QR Code
            </Link>
          </Button>
        )}
      </div>
    </div>
  )
}
