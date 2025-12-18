import Link from "next/link"
import { Button } from "@/components/retroui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"

export default function ThankYouPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <Card className="max-w-md border-4 border-green-500">
        <CardHeader>
          <CardTitle className="text-center text-3xl">
            🎉 Thank You!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-lg text-gray-700">
            Your response has been submitted successfully.
          </p>
          <p className="text-sm text-gray-600">
            We appreciate you taking the time to complete this survey.
          </p>
          <Button asChild className="w-full">
            <Link href="/">Create Your Own Survey</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
