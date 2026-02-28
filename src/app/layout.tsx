import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'MindHaven | Your Space for Mental Well-being',
  description: 'A therapeutic support tool for mindfulness, reflection, and emotional health.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
          <div className="container mx-auto h-16 flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-accent" />
              </div>
              <span className="text-xl font-headline font-bold text-primary tracking-tight">MindHaven</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <a href="/" className="hover:text-primary transition-colors">Dashboard</a>
              <a href="/journal" className="hover:text-primary transition-colors">Journal</a>
              <a href="/breathe" className="hover:text-primary transition-colors">Breathe</a>
              <a href="/companion" className="hover:text-primary transition-colors">Companion</a>
            </nav>
            <div className="text-[10px] md:text-xs text-muted-foreground max-w-[200px] md:max-w-xs text-right leading-tight hidden sm:block">
              This is an AI-supported tool for reflection, not a substitute for professional clinical advice.
            </div>
          </div>
        </header>

        <main className="flex-grow pt-20 pb-24">
          {children}
        </main>

        <footer className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 border-t py-2 px-4">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[10px] text-muted-foreground text-center sm:text-left">
              Medical Disclaimer: MindHaven is for self-reflection and personal growth. In case of emergency, contact local emergency services or a crisis hotline immediately.
            </p>
            <div className="flex gap-4">
              <a href="/safety" className="text-xs font-bold text-destructive hover:underline px-3 py-1 rounded-full border border-destructive/20 bg-destructive/5">
                Safety Hub & Resources
              </a>
            </div>
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}