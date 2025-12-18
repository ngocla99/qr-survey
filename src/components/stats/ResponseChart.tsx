"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"

interface Option {
  id: string
  option_text: string
  count: number
  percentage: number
}

interface ResponseChartProps {
  question: {
    question_text: string
    question_type: string
    options: Option[]
    textAnswers: string[]
  }
  index?: number
}

const COLORS = [
  "#4dc9f6",
  "#f67019",
  "#f53794",
  "#537bc4",
  "#acc236",
  "#166a8f",
  "#00a950",
  "#58595b",
  "#8549ba",
  "#ff6384",
  "#36a2eb",
  "#cc65fe",
  "#ffce56",
  "#4bc0c0",
  "#ff9f40",
  "#9966ff",
  "#45b39d",
  "#5499c7",
  "#af7ac5",
  "#eb984e",
  "#52be80",
  "#f4d03f",
  "#5dade2",
  "#a569bd",
  "#ec7063",
  "#58d68d",
]

export function ResponseChart({ question, index }: ResponseChartProps) {
  const title = index !== undefined ? `Question ${index + 1}: ${question.question_text}` : question.question_text

  if (question.question_type === "text") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          {question.textAnswers.length === 0 ? (
            <p className="text-gray-500">No responses yet</p>
          ) : (
            <div className="max-h-96 space-y-2 overflow-y-auto">
              {question.textAnswers.map((answer, index) => (
                <div
                  key={index}
                  className="rounded border-2 border-gray-200 bg-gray-50 p-3 text-sm"
                >
                  {answer}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  if (!question.options || question.options.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{question.question_text}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">No response data available</p>
        </CardContent>
      </Card>
    )
  }

  const chartData = question.options.map((option) => ({
    name: option.option_text.split(":")[0].trim(),
    count: option.count,
    percentage: option.percentage,
  }))

  const totalResponses = question.options.reduce((sum, opt) => sum + opt.count, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {totalResponses === 0 ? (
          <p className="text-gray-500">No responses yet</p>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  style={{ fontSize: "12px" }}
                />
                <YAxis allowDecimals={false} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded border-2 border-black bg-white p-3 shadow-lg">
                          <p className="font-bold">{payload[0].payload.name}</p>
                          <p className="text-sm">
                            Count: {payload[0].value}
                          </p>
                          <p className="text-sm">
                            Percentage: {payload[0].payload.percentage}%
                          </p>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="mt-6 space-y-2">
              {question.options.map((option, index) => (
                <div key={option.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-4 w-4 rounded"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span>{option.option_text.split(":")[0].trim()}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="font-bold">{option.count}</span>
                    <span className="text-gray-600">({option.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
