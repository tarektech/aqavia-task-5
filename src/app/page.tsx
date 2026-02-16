"use client"

import { Alarm } from "@/components/Alarm"
import { CountdownTimer } from "@/components/CountdownTimer"
import { DigitalClock } from "@/components/DigitalClock"

export default function Home() {
  return (
    <main className="min-h-screen p-6 md:p-12">
      <div className="mx-auto max-w-2xl space-y-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Time & Alarm App
        </h1>
        <div className="grid gap-6 md:grid-cols-1">
          <DigitalClock />
          <CountdownTimer />
          <Alarm />
        </div>
      </div>
    </main>
  )
}
