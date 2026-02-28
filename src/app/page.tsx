"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wind, MessageCircle, BookOpen, AlertCircle, TrendingUp, Sun, Moon, Sparkles } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const [mood, setMood] = useState<string | null>(null)

  const moods = [
    { label: "Peaceful", emoji: "🌿", color: "bg-green-100 text-green-700" },
    { label: "Content", emoji: "😊", color: "bg-blue-100 text-blue-700" },
    { label: "Anxious", emoji: "😰", color: "bg-yellow-100 text-yellow-700" },
    { label: "Low", emoji: "😔", color: "bg-indigo-100 text-indigo-700" },
    { label: "Frustrated", emoji: "😤", color: "bg-orange-100 text-orange-700" },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <section className="mb-12 text-center animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4 tracking-tight">
          Welcome to your Haven.
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A gentle space to reflect, breathe, and navigate your thoughts with empathy.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card className="md:col-span-2 border-none bg-accent/10 shadow-sm overflow-hidden group">
          <CardHeader className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl font-headline text-primary">How are you feeling right now?</CardTitle>
                <CardDescription className="text-primary/70">Check in with yourself to start your daily reflection.</CardDescription>
              </div>
              <Sparkles className="w-6 h-6 text-accent animate-pulse" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10 pt-4">
            <div className="flex flex-wrap gap-3">
              {moods.map((m) => (
                <button
                  key={m.label}
                  onClick={() => setMood(m.label)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300",
                    mood === m.label 
                      ? "ring-2 ring-primary scale-105 shadow-md bg-white" 
                      : "bg-white/50 hover:bg-white/80"
                  )}
                >
                  <span className="text-xl">{m.emoji}</span>
                  <span className="font-medium">{m.label}</span>
                </button>
              ))}
            </div>
            {mood && (
              <div className="mt-8 animate-slide-up">
                <Button asChild size="lg" className="rounded-full px-8">
                  <Link href={`/journal?mood=${mood}`} className="flex items-center gap-2">
                    Open Journal <BookOpen className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
          {/* Subtle background decoration */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000" />
        </Card>

        <Card className="border-none bg-primary/5 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <TrendingUp className="w-5 h-5" /> Quick Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Weekly Check-ins</span>
              <span className="font-bold">12 entries</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Mindful Minutes</span>
              <span className="font-bold">45 mins</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Streaks</span>
              <span className="font-bold">4 days</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/breathe">
          <Card className="h-full hover:shadow-md transition-all border-accent/20 cursor-pointer group">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Wind className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="font-headline">Guided Breathing</CardTitle>
              <CardDescription>Calm your nervous system with box breathing exercises.</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/journal">
          <Card className="h-full hover:shadow-md transition-all border-primary/20 cursor-pointer group">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="font-headline">Mood Journal</CardTitle>
              <CardDescription>Log your daily emotions and get AI-powered reflection prompts.</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/companion">
          <Card className="h-full hover:shadow-md transition-all border-secondary/20 cursor-pointer group">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle className="font-headline">AI Companion</CardTitle>
              <CardDescription>Engage in Socratic questioning to reframe negative thought patterns.</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>

      <div className="mt-16 p-6 rounded-2xl border border-destructive/20 bg-destructive/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-destructive">Feeling overwhelmed?</h3>
            <p className="text-muted-foreground text-sm">Access emergency resources and crisis hotlines instantly.</p>
          </div>
        </div>
        <Button variant="destructive" className="rounded-full shadow-lg hover:shadow-destructive/20" asChild>
          <Link href="/safety">Access Safety Hub</Link>
        </Button>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}