"use client"

import { BreathingTool } from "@/components/BreathingTool"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function BreathePage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Button variant="ghost" asChild className="mb-8 rounded-full">
        <Link href="/" className="flex items-center gap-2">
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </Button>
      
      <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 md:p-16 border border-accent/10 shadow-sm">
        <BreathingTool />
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-primary/5">
          <h4 className="font-bold text-primary mb-2">Why Box Breathing?</h4>
          <p className="text-sm text-muted-foreground">
            Box breathing is a technique used to calm the mind and body. It can help reduce cortisol levels, 
            lower blood pressure, and improve focus during stressful moments.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-accent/5">
          <h4 className="font-bold text-accent mb-2">Guided Instructions</h4>
          <p className="text-sm text-muted-foreground">
            1. Inhale for 4 seconds. <br />
            2. Hold your breath for 4 seconds. <br />
            3. Exhale for 4 seconds. <br />
            4. Wait for 4 seconds before the next breath.
          </p>
        </div>
      </div>
    </div>
  )
}