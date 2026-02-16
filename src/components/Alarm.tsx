"use client"

import { useEffect, useState } from "react"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { playAlarmSound } from "@/lib/sound"
import { toast } from "sonner"

export function Alarm() {
  const [alarmTime, setAlarmTime] = useState("09:00")
  const [isSet, setIsSet] = useState(false)
  const [notification, setNotification] = useState<string | null>(null)

  useEffect(() => {
    if (!isSet) return
    const id = setInterval(() => {
      const now = new Date()
      const [h, m] = alarmTime.split(":").map(Number)
      if (now.getHours() === h && now.getMinutes() === m) {
        playAlarmSound()
        setNotification(`Alarm! It's ${alarmTime}`)
        setIsSet(false)
        toast.success("Alarm!", { description: `It's ${alarmTime}!` })
      }
    }, 1000)
    return () => clearInterval(id)
  }, [alarmTime, isSet])

  const handleSet = () => {
    setIsSet(true)
    setNotification(null)
  }

  const handleClear = () => {
    setIsSet(false)
    setNotification(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="size-5" />
          Alarm
        </CardTitle>
        <CardDescription>Set alarm time (HH:MM), plays sound when matched</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="alarm-time" className="text-sm font-medium">Alarm Time</label>
          <Input
            id="alarm-time"
            type="time"
            value={alarmTime}
            onChange={(e) => setAlarmTime(e.target.value)}
            disabled={isSet}
          />
        </div>
        {notification ? (
          <p className="rounded-md bg-primary/10 p-3 text-primary font-medium">
            {notification}
          </p>
        ) : isSet ? (
          <p className="text-muted-foreground text-sm">
            Alarm set for {alarmTime}
          </p>
        ) : null}
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button onClick={handleSet} disabled={isSet}>
          Set Alarm
        </Button>
        <Button variant="outline" onClick={handleClear} disabled={!isSet && !notification}>
          Clear
        </Button>
      </CardFooter>
    </Card>
  )
}
