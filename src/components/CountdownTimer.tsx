'use client';

import { useEffect, useRef, useState } from 'react';
import { Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { playAlarmSound } from '@/lib/sound';
import { toast } from 'sonner';

function toSeconds(min: number, sec: number): number {
  return Math.max(0, Math.floor(min) * 60 + Math.floor(sec));
}

function fromSeconds(total: number): { min: number; sec: number } {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return { min: m, sec: s };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    remaining: 0,
    isRunning: false,
  });

  const [time, setTime] = useState({
    min: 0,
    sec: 0,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const wasRunningRef = useRef(false);

  const display = fromSeconds(timeLeft.remaining);

  function stopTimer() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTimeLeft((prev) => ({ ...prev, isRunning: false }));
  }

  function handleStart() {
    const total =
      timeLeft.remaining > 0
        ? timeLeft.remaining
        : toSeconds(time.min, time.sec);
    if (total <= 0) return;

    setTimeLeft((prev) => ({ ...prev, remaining: total, isRunning: true }));
  }

  function handleReset() {
    stopTimer();
    const total = toSeconds(time.min, time.sec);
    setTimeLeft((prev) => ({ ...prev, remaining: total, isRunning: false }));
  }

  useEffect(() => {
    if (!timeLeft.isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) =>
        prev.remaining <= 1
          ? { ...prev, remaining: 0, isRunning: false }
          : { ...prev, remaining: prev.remaining - 1 },
      );
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [timeLeft.isRunning]);

  useEffect(() => {
    if (
      wasRunningRef.current &&
      !timeLeft.isRunning &&
      timeLeft.remaining === 0
    ) {
      playAlarmSound();
      toast.success("Time's up!");
    }
    wasRunningRef.current = timeLeft.isRunning;
  }, [timeLeft.isRunning, timeLeft.remaining]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Timer className="size-5" />
          Countdown Timer
        </CardTitle>
        <CardDescription>Set minutes and seconds, then start</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Minutes</label>
            <Input
              type="number"
              min={0}
              max={59}
              value={
                timeLeft.isRunning ? String(display.min) : String(time.min)
              }
              onChange={(e) =>
                setTime({ ...time, min: Number(e.target.value) || 0 })
              }
              disabled={timeLeft.isRunning}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Seconds</label>
            <Input
              type="number"
              min={0}
              max={59}
              value={
                timeLeft.isRunning ? String(display.sec) : String(time.sec)
              }
              onChange={(e) =>
                setTime({ ...time, sec: Number(e.target.value) || 0 })
              }
              disabled={timeLeft.isRunning}
            />
          </div>
        </div>
        <p className="text-2xl font-mono tabular-nums">
          {String(display.min).padStart(2, '0')}:
          {String(display.sec).padStart(2, '0')}
        </p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button onClick={handleStart} disabled={timeLeft.isRunning}>
          Start
        </Button>
        <Button
          variant="secondary"
          onClick={stopTimer}
          disabled={!timeLeft.isRunning}
        >
          Pause
        </Button>
        <Button variant="outline" onClick={handleReset}>
          Reset
        </Button>
      </CardFooter>
    </Card>
  );
}
