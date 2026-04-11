
"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { ChevronLeft, Send, Sparkles, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { aiMoodReflectionPrompt } from "@/ai/flows/ai-mood-reflection-prompt"
import { containsCrisisLanguage } from "@/lib/safety"
import { CrisisResources } from "@/components/CrisisResources"

export default function JournalPage() {
  const searchParams = useSearchParams()
  const initialMood = searchParams.get('mood')
  
  const [entry, setEntry] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [reflectionPrompt, setReflectionPrompt] = useState<string | null>(null)
  const [isCrisis, setIsCrisis] = useState(false)

  const handleEntryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value
    setEntry(text)
    
    // Safety check
    if (containsCrisisLanguage(text)) {
      setIsCrisis(true)
    } else {
      setIsCrisis(false)
    }
  }

  const handleReflect = async () => {
    if (!entry.trim() || isCrisis) return

    setIsSubmitting(true)
    try {
      const result = await aiMoodReflectionPrompt({ journalEntry: entry })
      setReflectionPrompt(result.reflectionPrompt)
    } catch (error) {
      console.error("Failed to generate reflection:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button variant="ghost" asChild className="mb-8 rounded-full">
        <Link href="/" className="flex items-center gap-2">
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-headline font-bold text-primary">Daily Mood Journal</h1>
            {initialMood && (
              <div className="bg-accent/10 px-4 py-1 rounded-full text-accent font-medium text-sm border border-accent/20">
                Feeling: {initialMood}
              </div>
            )}
          </div>

          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <CardContent className="p-0">
              <Textarea 
                placeholder="What's on your mind? How are you really feeling today?" 
                className="min-h-[300px] border-none focus-visible:ring-0 text-lg p-8 resize-none"
                value={entry}
                onChange={handleEntryChange}
                disabled={isCrisis}
              />
            </CardContent>
            <div className="bg-muted/30 p-4 border-t flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Your entries are private and securely stored.
              </span>
              <Button 
                onClick={handleReflect} 
                disabled={isSubmitting || !entry.trim() || isCrisis}
                className="rounded-full gap-2 px-6"
              >
                {isSubmitting ? "Reflecting..." : "Deep Reflect"} <Sparkles className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          {isCrisis && (
            <div className="mt-8">
              <CrisisResources />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-accent/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                AI Guidance
              </CardTitle>
            </CardHeader>
            <CardContent>
              {reflectionPrompt ? (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-accent/10 animate-fade-in italic text-primary">
                  "{reflectionPrompt}"
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Start writing your journal entry and tap "Deep Reflect" to get a personalized, 
                  sentiment-aware prompt to help you explore your thoughts further.
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Privacy & Trust</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-4">
              <p>MindHaven uses privacy-by-design. Your reflections are used only to generate support and are never shared or sold.</p>
              <p className="text-xs border-t pt-4 italic">
                Remember: This is a tool for self-exploration, not professional therapy.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
