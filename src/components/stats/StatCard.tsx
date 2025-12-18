"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"

interface StatCardProps {
  title: string
  value: string | number
  icon?: string
  description?: string
}

export function StatCard({ title, value, icon, description }: StatCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          {icon && <span className="text-2xl">{icon}</span>}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold text-primary">{value}</div>
        {description && (
          <p className="mt-2 text-sm text-gray-600">{description}</p>
        )}
      </CardContent>
    </Card>
  )
}
