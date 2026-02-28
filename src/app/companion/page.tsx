"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, Send, User, Bot, AlertTriangle, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { aiSocraticReflectionChat, AiSocraticReflectionChatInput } from "@/ai/flows/ai-socratic-reflection-chat"
import { containsCrisisLanguage } from "@/lib/safety"
import { CrisisResources } from "@/components/CrisisResources"
import { cn } from "@/lib/utils"

type Message = {
  role: 'user' | 'model'
  content: string
}

export default function CompanionPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello, I'm MindHaven. I'm here to listen and help you explore your thoughts. What's on your mind today?" }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isCrisis, setIsCrisis] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading || isCrisis) return

    const userMessage = input.trim()
    
    // Safety check
    if (containsCrisisLanguage(userMessage)) {
      setIsCrisis(true)
      return
    }

    const newMessages = [...messages, { role: 'user', content: userMessage }]
    setMessages(newMessages as Message[])
    setInput("")
    setIsLoading(true)

    try {
      const chatInput: AiSocraticReflectionChatInput = {
        history: messages,
        currentMessage: userMessage
      }
      const response = await aiSocraticReflectionChat(chatInput)
      setMessages(prev => [...prev, { role: 'model', content: response.response }])
    } catch (error) {
      console.error("Chat failed:", error)
      setMessages(prev => [...prev, { role: 'model', content: "I'm sorry, I'm having a little trouble connecting right now. Let's try again in a moment." }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl flex flex-col h-[calc(100vh-140px)]">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <Button variant="ghost" asChild className="rounded-full">
          <Link href="/" className="flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" /> Exit Chat
          </Link>
        </Button>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="w-4 h-4 text-accent" />
          Private & Secure
        </div>
      </div>

      <Card className="flex-grow flex flex-col overflow-hidden border-none shadow-lg bg-white/50 backdrop-blur-sm rounded-3xl">
        <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-hide">
          {messages.map((m, i) => (
            <div 
              key={i} 
              className={cn(
                "flex items-start gap-4 animate-fade-in",
                m.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                m.role === 'user' ? "bg-primary text-white" : "bg-accent/20 text-accent"
              )}>
                {m.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={cn(
                "max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                m.role === 'user' 
                  ? "bg-primary text-white rounded-tr-none" 
                  : "bg-white text-foreground rounded-tl-none border border-accent/10"
              )}>
                {m.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4 animate-pulse">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-accent" />
              </div>
              <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-accent/10 text-sm italic text-muted-foreground">
                Reflecting on your thoughts...
              </div>
            </div>
          )}
          {isCrisis && (
            <div className="pt-6">
              <CrisisResources />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white border-t">
          <div className="flex gap-2 max-w-2xl mx-auto">
            <Input 
              placeholder={isCrisis ? "Please use the safety resources above." : "Type your message..."} 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={isLoading || isCrisis}
              className="rounded-full h-12 px-6 border-accent/20 focus-visible:ring-accent"
            />
            <Button 
              onClick={handleSend} 
              disabled={isLoading || !input.trim() || isCrisis}
              className="rounded-full h-12 w-12 p-0"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-[10px] text-center text-muted-foreground mt-4">
            MindHaven uses Socratic Questioning to help you reframe negative thoughts. Not for diagnosis.
          </p>
        </div>
      </Card>
    </div>
  )
}