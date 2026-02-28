"use client"

import { AlertTriangle, Phone, ExternalLink, ShieldAlert } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CRISIS_RESOURCES } from "@/lib/safety"
import { Button } from "@/components/ui/button"

export function CrisisResources() {
  return (
    <div className="space-y-6 animate-slide-up">
      <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-xl flex flex-col items-center text-center gap-4">
        <ShieldAlert className="w-12 h-12 text-destructive" />
        <div>
          <h2 className="text-2xl font-bold text-destructive">Help is Available</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            You are not alone. There are people who want to support you through this difficult time. 
            Please reach out to one of the resources below.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {CRISIS_RESOURCES.map((resource, i) => (
          <Card key={i} className="border-destructive/20 shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                {resource.name}
              </CardTitle>
              <CardDescription>{resource.description}</CardDescription>
            </CardHeader>
            <CardContent>
              {resource.number ? (
                <div className="text-2xl font-bold text-primary tracking-wider">{resource.number}</div>
              ) : (
                <Button variant="outline" className="w-full" asChild>
                  <a href={resource.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    Visit Website <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center p-4">
        <p className="text-sm text-muted-foreground">
          If you are in immediate danger, please call your local emergency services (e.g., 911 in the USA).
        </p>
      </div>
    </div>
  )
}