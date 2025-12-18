"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"

export function useRealtimeStats(surveyId: string, onUpdate: () => void) {
  const [isLive, setIsLive] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const channel = supabase
      .channel(`survey-${surveyId}-stats`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "responses",
          filter: `survey_id=eq.${surveyId}`,
        },
        () => {
          console.log("New response received!")
          onUpdate()
        }
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "answers",
        },
        () => {
          console.log("New answer received!")
          onUpdate()
        }
      )
      .subscribe((status) => {
        console.log("Subscription status:", status)
        setIsLive(status === "SUBSCRIBED")
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [surveyId, onUpdate, supabase])

  return { isLive }
}
