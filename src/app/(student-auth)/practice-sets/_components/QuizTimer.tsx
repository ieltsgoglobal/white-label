"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60
  const parts = hours > 0 ? [hours, minutes, remainingSeconds] : [minutes, remainingSeconds]

  return parts.map((part) => String(part).padStart(2, "0")).join(":")
}

function formatStartedAt(date: Date) {
  const hours = date.getHours()
  const minutes = String(date.getMinutes()).padStart(2, "0")

  return `${hours % 12 || 12}:${minutes} ${hours >= 12 ? "PM" : "AM"}`
}

export function QuizTimer({ finished }: { finished: boolean }) {
  const [startedAt] = useState(() => new Date())
  const [timeTaken, setTimeTaken] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || finished) return

    const interval = setInterval(() => setTimeTaken((seconds) => seconds + 1), 1000)
    return () => clearInterval(interval)
  }, [isPaused, finished])

  return (
    <>
      <div className="rounded-md border p-3">
        <Label htmlFor="started-at" className="text-muted-foreground">
          Started At
        </Label>
        <div id="started-at" className="mt-1 font-medium">
          {formatStartedAt(startedAt)}
        </div>
      </div>

      <div className="rounded-md border p-3">
        <Label htmlFor="time-taken" className="text-muted-foreground">
          Time Taken
        </Label>
        <div id="time-taken" className="mt-1 font-medium tabular-nums">
          {formatTime(timeTaken)}
        </div>
      </div>

      {!finished && (
        <div className="flex lg:flex-col items-center justify-between rounded-md border p-3">
          <div className="flex flex-col">
            <Label htmlFor="pause-timer" className="text-muted-foreground">
              Pause Timer
            </Label>
            <span id="pause-timer-desc" className="sr-only">
              Press to {isPaused ? "resume" : "pause"} the timer
            </span>
          </div>
          <Button
            onClick={() => setIsPaused((paused) => !paused)}
            id="pause-timer"
            aria-describedby="pause-timer-desc"
            variant="secondary"
          >
            {isPaused ? "Play" : "Stop"}
          </Button>
        </div>
      )}
    </>
  )
}
