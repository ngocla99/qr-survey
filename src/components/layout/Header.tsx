import Link from "next/link"
import { Button } from "@/components/retroui/Button"

export function Header() {
  return (
    <header className="border-b-4 border-black bg-white">
      <div className="container mx-auto flex items-center justify-between px-4 py-6">
        <Link href="/" className="text-2xl font-[var(--font-heading)] font-bold">
          📊 QR Survey
        </Link>
        <nav>
          <Button asChild>
            <Link href="/surveys/new">Create Survey</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
