"use client"

import { useState } from "react"
import QRCodeSVG from "react-qr-code"
import { Button } from "@/components/retroui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/retroui/Card"

interface QRCodeDisplayProps {
  url: string
  title?: string
}

export function QRCodeDisplay({ url, title = "Scan to Access Survey" }: QRCodeDisplayProps) {
  const [downloaded, setDownloaded] = useState(false)

  const handleDownload = () => {
    const svg = document.getElementById("qr-code-svg")
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx?.drawImage(img, 0, 0)
      const pngFile = canvas.toDataURL("image/png")

      const downloadLink = document.createElement("a")
      downloadLink.download = "survey-qr-code.png"
      downloadLink.href = pngFile
      downloadLink.click()

      setDownloaded(true)
      setTimeout(() => setDownloaded(false), 2000)
    }

    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <div className="rounded-lg border-4 border-black bg-white p-4">
          <QRCodeSVG
            id="qr-code-svg"
            value={url}
            size={256}
            level="H"
          />
        </div>
        <div className="w-full space-y-2">
          <Button onClick={handleDownload} className="w-full">
            {downloaded ? "Downloaded!" : "Download QR Code"}
          </Button>
          <p className="text-center text-sm text-gray-600 break-all">{url}</p>
        </div>
      </CardContent>
    </Card>
  )
}
