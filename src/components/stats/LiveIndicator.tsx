"use client"

interface LiveIndicatorProps {
  isLive: boolean
}

export function LiveIndicator({ isLive }: LiveIndicatorProps) {
  return (
    <div className="flex items-center gap-2 rounded-full border-2 border-black bg-white px-4 py-2">
      <div
        className={`h-3 w-3 rounded-full ${
          isLive ? "animate-pulse bg-green-500" : "bg-gray-300"
        }`}
      />
      <span className="text-sm font-bold">{isLive ? "Live" : "Offline"}</span>
    </div>
  )
}
