"use client"

import { useState } from "react"
import { Button } from "@/components/retroui/Button"

interface CopyButtonProps {
  text: string
}

export function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <Button onClick={handleCopy} variant="outline">
      {copied ? "Copied!" : "Copy"}
    </Button>
  )
}
