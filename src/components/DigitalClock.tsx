"use client"

import { useEffect, useState } from "react"
import { Clock } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function format24h(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
}

export function DigitalClock() {
  const [time, setTime] = useState(() => format24h(new Date()))

  useEffect(() => {
    const id = setInterval(() => {
      setTime(format24h(new Date()))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="size-5" />
          Digital Clock
        </CardTitle>
        <CardDescription>24-hour format (HH:MM:SS)</CardDescription>
      </CardHeader>
      <CardContent>
        <p
          className="text-4xl font-mono tabular-nums tracking-wider"
          suppressHydrationWarning
        >
          {time}
        </p>
      </CardContent>
    </Card>
  )
}
