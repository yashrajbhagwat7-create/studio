"use client"

import { CrisisResources } from "@/components/CrisisResources"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Info, LifeBuoy } from "lucide-react"
import Link from "next/link"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function SafetyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Button variant="ghost" asChild className="mb-8 rounded-full">
        <Link href="/" className="flex items-center gap-2">
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </Button>

      <div className="space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-bold text-primary flex items-center justify-center gap-3">
            <LifeBuoy className="w-10 h-10 text-destructive" /> Safety Hub
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
            Your safety is our priority. If you are experiencing thoughts of self-harm or a mental health crisis, 
            please reach out for immediate help.
          </p>
        </div>

        <CrisisResources />

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-none bg-primary/5 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Info className="w-5 h-5" /> Our Commitment
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              MindHaven is built with ethical AI principles. We monitor for crisis indicators to ensure users are guided 
              to human help when needed. We do not provide clinical diagnosis or direct medical intervention.
            </CardContent>
          </Card>
          <Card className="border-none bg-accent/5 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <ShieldCheck className="w-5 h-5" /> Data Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              In a safety event, we prioritize your life. Otherwise, your data is yours alone. We use state-of-the-art 
              encryption to ensure that your journal and reflections remain private.
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ShieldCheck({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" viewBox="0 0 24 24" fill="none" 
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}