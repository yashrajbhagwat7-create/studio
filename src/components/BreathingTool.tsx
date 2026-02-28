"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Play, Pause, RotateCcw, Wind } from 'lucide-react'
import { cn } from '@/lib/utils'

type BreathingPhase = 'Inhale' | 'Hold' | 'Exhale' | 'Pause'

export function BreathingTool() {
  const [isActive, setIsActive] = useState(false)
  const [phase, setPhase] = useState<BreathingPhase>('Inhale')
  const [seconds, setSeconds] = useState(4)
  const [totalSeconds, setTotalSeconds] = useState(0)

  const toggleTimer = () => setIsActive(!isActive)
  const resetTimer = () => {
    setIsActive(false)
    setPhase('Inhale')
    setSeconds(4)
    setTotalSeconds(0)
  }

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            // Cycle through phases: 4-4-4-4 box breathing pattern
            switch (phase) {
              case 'Inhale': setPhase('Hold'); return 4;
              case 'Hold': setPhase('Exhale'); return 4;
              case 'Exhale': setPhase('Pause'); return 4;
              case 'Pause': setPhase('Inhale'); return 4;
              default: return 4;
            }
          }
          return prev - 1
        })
        setTotalSeconds(prev => prev + 1)
      }, 1000)
    } else if (!isActive && seconds !== 0) {
      if (interval) clearInterval(interval)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, seconds, phase])

  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-8">
      <div className="relative flex items-center justify-center">
        {/* Outer Glow */}
        <div 
          className={cn(
            "absolute w-64 h-64 rounded-full bg-accent/20 transition-all duration-1000",
            phase === 'Inhale' ? "scale-125 opacity-40" : "scale-100 opacity-20"
          )}
        />
        
        {/* Breathing Circle */}
        <div 
          className={cn(
            "w-48 h-48 rounded-full bg-gradient-to-br from-primary to-accent flex flex-col items-center justify-center shadow-xl transition-all duration-[4000ms] ease-in-out",
            phase === 'Inhale' ? "scale-150" : "scale-100"
          )}
        >
          <div className="text-white text-center">
            <div className="text-sm font-medium tracking-widest uppercase opacity-80">{phase}</div>
            <div className="text-5xl font-bold mt-1">{seconds}</div>
          </div>
        </div>
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-2xl font-headline font-semibold text-primary">Regulate Your Nervous System</h3>
        <p className="text-muted-foreground text-sm max-w-xs mx-auto">
          Follow the circle. Breathe in deeply through your nose and exhale slowly through your mouth.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Button 
          variant="outline" 
          size="icon" 
          className="rounded-full w-12 h-12"
          onClick={resetTimer}
        >
          <RotateCcw className="w-5 h-5" />
        </Button>
        
        <Button 
          variant="default" 
          size="lg" 
          className="rounded-full h-16 w-16 shadow-lg hover:scale-105 transition-transform"
          onClick={toggleTimer}
        >
          {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
        </Button>

        <div className="w-12 h-12 flex items-center justify-center text-primary/60 font-mono">
          {Math.floor(totalSeconds / 60)}:{String(totalSeconds % 60).padStart(2, '0')}
        </div>
      </div>
    </div>
  )
}