"use client"

import { useState } from "react"
import { Button } from "@/components/retroui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"

interface AdminKeyDisplayProps {
  adminKey: string
}

export function AdminKeyDisplay({ adminKey }: AdminKeyDisplayProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(adminKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="border-4 border-yellow-400 bg-yellow-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🔑 Important: Save Your Admin Key
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-700">
          This key allows you to manage and view statistics for your survey.
          <strong> Save it now - you won't see it again!</strong>
        </p>
        <div className="flex items-center gap-2">
          <code className="flex-1 rounded border-2 border-gray-300 bg-white p-3 font-mono text-sm">
            {adminKey}
          </code>
          <Button onClick={handleCopy} variant={copied ? "default" : "outline"}>
            {copied ? "Copied!" : "Copy"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
